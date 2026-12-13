import { Injectable, Inject } from '@nestjs/common';
import { OrderWriter } from '../domain/orders/ports/order-writer.port';
import { OrderReader } from '../domain/orders/ports/order-reader.port';
import { OrderEditStore } from '../domain/orders/ports/order-edit-store.port';
import { OrderDeletionStore } from '../domain/orders/ports/order-deletion-store.port';
import { Order } from '../domain/orders/order.model';
import { OrderReadConsistencyContext } from '../domain/orders/order-read-consistency.model';
import { OrderReadConsistencyResult } from '../domain/orders/order-read-consistency.model';
import { UpdateOrderRequest } from '../domain/orders/order.model';
import { DeleteOrderResult } from '../domain/orders/order.model';
import { OrderItem } from '../domain/orders/order.model';

@Injectable()
export class OrdersService {
  constructor(
    @Inject('OrderWriter') private readonly orderWriter: OrderWriter,
    @Inject('OrderReader') private readonly orderReader: OrderReader,
    @Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore,
    @Inject('OrderDeletionStore') private readonly orderDeletionStore: OrderDeletionStore,
  ) {}

  async createOrder(order: Order): Promise<Order> {
    await this.orderWriter.save(order);
    return order;
  }

  async listOrders(consistencyContext?: OrderReadConsistencyContext, limit: number = 10): Promise<Order[]> {
    const context = consistencyContext || new OrderReadConsistencyContext('eventual', 'listOrders');
    const result = await this.orderReader.listOrders(context, limit);
    return result.orders;
  }

  async getOrder(orderId: string, consistencyContext?: OrderReadConsistencyContext): Promise<Order | null> {
    const context = consistencyContext || new OrderReadConsistencyContext('eventual', 'getOrder');
    const result = await this.orderReader.getOrder(orderId, context);
    return result;
  }

  async updateOrder(orderId: string, updateRequest: UpdateOrderRequest, expectedVersion: number): Promise<Order> {
    const existingOrder = await this.orderEditStore.getById(orderId);
    if (!existingOrder) {
      throw new Error('Order not found');
    }

    const updatedOrder = new Order({
      ...existingOrder,
      description: updateRequest.description,
      status: updateRequest.status,
      items: updateRequest.items.map(item => new OrderItem(item)),
      version: expectedVersion + 1,
      updatedAt: new Date().toISOString(),
    });

    await this.orderEditStore.update(updatedOrder, expectedVersion);
    return updatedOrder;
  }

  async deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    const deleted = await this.orderDeletionStore.deleteIfStatus(orderId, OrderStatus.PENDING);
    return new DeleteOrderResult({ id: orderId, deleted });
  }
}