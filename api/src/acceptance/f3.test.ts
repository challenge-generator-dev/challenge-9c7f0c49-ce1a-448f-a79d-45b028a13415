import { Test } from '@nestjs/testing';
import { DeleteOrderService } from '../application/orders/delete-order.service';
import { OrderDeletionStore } from '../domain/orders/ports/order-deletion-store.port';
import { OrderStatus } from '../domain/orders/order.model';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderError as OrderNotDeletableError, OrderConflictError, OrderError as OrderStorageError } from '../domain/orders/order-errors';

class MockOrderDeletionStore implements OrderDeletionStore {
  private statusMap: Record<string, OrderStatus> = {};
  private shouldFail: boolean = false;
  private failWith: Error | null = null;

  setStatus(orderId: string, status: OrderStatus): void {
    this.statusMap[orderId] = status;
  }

  setFail(failWith: Error): void {
    this.shouldFail = true;
    this.failWith = failWith;
  }

  async findStatus(orderId: string): Promise<OrderStatus | null> {
    if (this.shouldFail) throw this.failWith;
    return this.statusMap[orderId] || null;
  }

  async deleteIfStatus(orderId: string, status: OrderStatus): Promise<boolean> {
    if (this.shouldFail) throw this.failWith;
    const currentStatus = this.statusMap[orderId];
    if (currentStatus === undefined) return false;
    if (currentStatus !== status) return false;
    delete this.statusMap[orderId];
    return true;
  }
}

describe('DeleteOrderService (fase f3)', () => {
  let service: DeleteOrderService;
  let mockStore: MockOrderDeletionStore;

  beforeEach(async () => {
    mockStore = new MockOrderDeletionStore();

    const module = await Test.createTestingModule({
      providers: [
        DeleteOrderService,
        { provide: 'OrderDeletionStore', useValue: mockStore },
      ],
    }).compile();

    service = module.get<DeleteOrderService>(DeleteOrderService);
  });

  it('Elimina una orden pendiente', async () => {
    mockStore.setStatus('order-1', OrderStatus.PENDING);
    await expect(service.execute('order-1')).resolves.not.toThrow();
  });

  it('Rechaza una identidad vacía', async () => {
    await expect(service.execute('')).rejects.toThrow(OrderValidationError);
  });

  it('Informa que la orden no existe', async () => {
    await expect(service.execute('non-existent')).rejects.toThrow(OrderNotFoundError);
  });

  it('Impide eliminar una orden completada', async () => {
    mockStore.setStatus('order-1', OrderStatus.COMPLETED);
    await expect(service.execute('order-1')).rejects.toThrow(OrderNotDeletableError);
  });

  it('Detecta un cambio concurrente antes del borrado', async () => {
    mockStore.setStatus('order-1', OrderStatus.PENDING);
    jest.spyOn(mockStore, 'deleteIfStatus').mockResolvedValueOnce(false);
    await expect(service.execute('order-1')).rejects.toThrow(OrderConflictError);
  });

  it('Propaga una indisponibilidad del almacén', async () => {
    mockStore.setFail(new Error('DynamoDB timeout'));
    await expect(service.execute('order-1')).rejects.toThrow(OrderStorageError);
  });
});