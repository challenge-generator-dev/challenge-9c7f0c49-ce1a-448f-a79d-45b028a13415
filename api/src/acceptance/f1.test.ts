import { Test } from '@nestjs/testing';
import { CreateOrderService } from '../application/orders/create-order.service';
import { DynamoOrderWriter } from '../infrastructure/dynamodb/dynamo-order-writer';
import { Order, CreateOrderCommand } from '../domain/orders/order.model';
import { OrderWriter } from '../domain/orders/ports/order-writer.port';
import { OrderIdGenerator } from '../domain/orders/ports/order-id-generator.port';
import { OrderError as OrderValidationError, OrderError as OrderStorageError, OrderConflictError } from '../domain/orders/order-errors';

class MockOrderWriter implements OrderWriter {
  saveMock: jest.Mock;

  constructor() {
    this.saveMock = jest.fn();
  }

  async save(order: Order): Promise<void> {
    return this.saveMock(order);
  }
}

class MockOrderIdGenerator implements OrderIdGenerator {
  generateMock: jest.Mock;

  constructor() {
    this.generateMock = jest.fn().mockReturnValue('fixed-id');
  }

  generate(): string {
    return this.generateMock();
  }
}

describe('CreateOrderService', () => {
  let service: CreateOrderService;
  let mockWriter: MockOrderWriter;
  let mockIdGenerator: MockOrderIdGenerator;

  beforeEach(async () => {
    mockWriter = new MockOrderWriter();
    mockIdGenerator = new MockOrderIdGenerator();

    const module = await Test.createTestingModule({
      providers: [
        CreateOrderService,
        { provide: 'OrderWriter', useValue: mockWriter },
        { provide: 'OrderIdGenerator', useValue: mockIdGenerator },
      ],
    }).compile();

    service = module.get<CreateOrderService>(CreateOrderService);
  });

  it('Crea una orden pendiente con identidad y total calculados', async () => {
    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Test order',
      items: [
        { productId: 'product-1', quantity: 2, unitPrice: 10 },
        { productId: 'product-2', quantity: 1, unitPrice: 20 },
      ],
    };

    const result = await service.execute(command);

    expect(mockIdGenerator.generateMock).toHaveBeenCalled();
    expect(mockWriter.saveMock).toHaveBeenCalledWith(expect.objectContaining({
      id: 'fixed-id',
      customerId: 'customer-1',
      status: 'pending',
      total: 40,
      version: 1,
    }));
    expect(result.total).toBe(40);
  });

  it('Rechaza una orden sin ítems', async () => {
    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Empty order',
      items: [],
    };

    await expect(service.execute(command)).rejects.toThrow(OrderValidationError);
    expect(mockWriter.saveMock).not.toHaveBeenCalled();
  });

  it('Rechaza cantidades o precios inválidos', async () => {
    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Invalid order',
      items: [
        { productId: 'product-1', quantity: 0, unitPrice: 10 },
      ],
    };

    await expect(service.execute(command)).rejects.toThrow(OrderValidationError);
    expect(mockWriter.saveMock).not.toHaveBeenCalled();
  });

  it('No oculta un fallo de persistencia', async () => {
    mockWriter.saveMock.mockRejectedValue(new Error('Storage failure'));

    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Failing order',
      items: [
        { productId: 'product-1', quantity: 1, unitPrice: 10 },
      ],
    };

    await expect(service.execute(command)).rejects.toThrow(OrderStorageError);
  });
});

describe('DynamoOrderWriter', () => {
  let writer: DynamoOrderWriter;
  let mockClient: any;
  let mockTableConfig: any;

  beforeEach(() => {
    mockClient = {
      send: jest.fn(),
    };
    mockTableConfig = {
      getTableName: jest.fn().mockReturnValue('OrdersTable'),
    };

    writer = new DynamoOrderWriter(mockClient, mockTableConfig);
  });

  it('Persiste una orden nueva con escritura condicional', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [{ productId: 'product-1', quantity: 1, unitPrice: 10 }],
      total: 10,
      version: 1,
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    });
    order.total = 10;

    await writer.save(order);

    expect(mockClient.send).toHaveBeenCalledWith(expect.objectContaining({
      input: {
        TableName: 'OrdersTable',
        Item: expect.objectContaining({
          id: 'order-1',
          status: 'pending',
          version: 1,
        }),
        ConditionExpression: 'attribute_not_exists(id)',
      },
    }));
  });

  it('Traduce una colisión de identidad', async () => {
    mockClient.send.mockRejectedValue({ name: 'ConditionalCheckFailedException' });

    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [{ productId: 'product-1', quantity: 1, unitPrice: 10 }],
      total: 10,
      version: 1,
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    });
    order.total = 10;

    await expect(writer.save(order)).rejects.toThrow(OrderConflictError);
  });

  it('Traduce una indisponibilidad de DynamoDB', async () => {
    mockClient.send.mockRejectedValue(new Error('Timeout'));

    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [{ productId: 'product-1', quantity: 1, unitPrice: 10 }],
      total: 10,
      version: 1,
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    });
    order.total = 10;

    await expect(writer.save(order)).rejects.toThrow(OrderStorageError);
  });
});