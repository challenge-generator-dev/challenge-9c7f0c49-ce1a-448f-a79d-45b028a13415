// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { Order } from '../../domain/orders/order.model';
import { OrderReader } from '../../domain/orders/ports/order-reader.port';
import { OrderReadConsistencyPolicy } from './order-read-consistency.policy';
import { ReadConsistencyContext } from '../../domain/orders/order-read-consistency.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';

@Injectable()
export class ListOrdersService {
  private readonly DEFAULT_LIMIT = 20;

  constructor(
    @Inject('OrderReader') private readonly orderReader: OrderReader,
    @Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore,
    private readonly consistencyPolicy: OrderReadConsistencyPolicy
  ) {}

  async execute(limit?: number, reason?: string): Promise<Order[]> {
    throw new Error('TODO(reto): execute');
  }

  async executeWithConsistencyControl(limit: number, reason: string): Promise<Order[]> {
    if (!reason) {
      throw new Error('Reason for consistency level must be provided');
    }

    const context = new ReadConsistencyContext(
      this.consistencyPolicy.shouldUseStrongConsistency(reason) ? 'strong' : 'eventual',
      reason
    );

    return this.orderReader.listOrders(context, limit);
  }
}