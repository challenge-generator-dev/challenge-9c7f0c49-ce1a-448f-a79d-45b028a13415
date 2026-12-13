// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { Order } from '../../domain/orders/order.model';
import { UpdateOrderInput } from '../../domain/orders/order.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';
import { OrderNotFoundError, OrderConflictError, OrderError as OrderValidationError } from '../../domain/orders/order-errors';

@Injectable()
export class OrderEditor {
  constructor(@Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore) {}

  async get(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): get');
  }

  async update(orderId: string, changes: UpdateOrderInput, expectedVersion: number): Promise<Order> {
    throw new Error('TODO(reto): update');
  }
}