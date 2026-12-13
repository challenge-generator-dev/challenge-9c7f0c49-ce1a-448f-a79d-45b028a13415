import { Test } from '@nestjs/testing';
import { OrderEditor } from '../application/orders/order-editor.service';
import { OrderEditStore } from '../domain/orders/ports/order-edit-store.port';
import { Order, UpdateOrderRequest } from '../domain/orders/order.model';
import { OrderNotFoundError, OrderConflictError, OrderVersionMismatchError } from '../domain/orders/order-errors';

class MockOrderEditStore implements OrderEditStore {
  private orders: Record<string, Order> = {};
  private shouldFail: boolean = false;
  private failWith: Error | null = null;

  setOrder(order: Order): void {
    this.orders[order.id] = order;
  }

  setFail(failWith: Error): void {
    this.shouldFail = true;
    this.failWith = failWith;
  }

  async getById(orderId: string): Promise<Order | null> {
    if (this.shouldFail) throw this.failWith;
    return this.orders[orderId] || null;
  }

  async update(order: Order, expectedVersion: number): Promise<void> {
    if (this.shouldFail) throw this.failWith;
    const existing = this.orders[order.id];
    if (!existing) throw new Error('Order not found');
    if (existing.version !== expectedVersion) {
      throw new Error('ConditionalCheckFailedException');
    }
    this.orders[order.id] = order;
  }
}

describe('OrderEditor (fase f2)', () => {
  let editor: OrderEditor;
  let mockStore: MockOrderEditStore;

  beforeEach(async () => {
    mockStore = new MockOrderEditStore();

    const module = await Test.createTestingModule({
      providers: [
        OrderEditor,
        { provide: 'OrderEditStore', useValue: mockStore },
      ],
    }).compile();

    editor = module.get<OrderEditor>(OrderEditor);
  });

  it('Obtiene una orden existente', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const result = await editor.get('order-1');
    expect(result).toEqual(order);
  });

  it('Informa una orden inexistente', async () => {
    await expect(editor.get('non-existent')).rejects.toThrow(OrderNotFoundError);
  });

  it('Actualiza campos permitidos con la versión esperada', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 3,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: 'Updated description',
      status: 'pending',
      items: [],
      version: 3,
    });

    const result = await editor.update('order-1', changes, 3);
    expect(result.description).toBe('Updated description');
    expect(result.version).toBe(4);
  });

  it('Rechaza cambios de una orden enviada', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'shipped',
      items: [],
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: 'Updated description',
      status: 'shipped',
      items: [],
      version: 1,
    });

    await expect(editor.update('order-1', changes, 1)).rejects.toThrow('Order in shipped state cannot be modified');
  });

  it('Rechaza una versión obsoleta', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 4,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: 'Updated description',
      status: 'pending',
      items: [],
      version: 3,
    });

    await expect(editor.update('order-1', changes, 3)).rejects.toThrow(OrderConflictError);
  });

  it('Rechaza una actualización vacía', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: '',
      status: 'pending',
      items: [],
      version: 1,
    });

    await expect(editor.update('order-1', changes, 1)).rejects.toThrow('Update request contains no valid changes');
  });
});