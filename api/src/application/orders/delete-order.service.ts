// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { OrderDeletionStore } from '../../domain/orders/ports/order-deletion-store.port';
import { OrderStatus } from '../../domain/orders/order.model';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderError as OrderNotDeletableError, OrderConflictError, OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class DeleteOrderService {
  constructor(@Inject('OrderDeletionStore') private readonly deletionStore: OrderDeletionStore) {}

  async execute(orderId: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }
}