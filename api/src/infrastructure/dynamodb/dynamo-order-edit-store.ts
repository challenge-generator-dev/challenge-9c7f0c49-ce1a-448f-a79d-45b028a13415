// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/orders/order.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderNotFoundError, OrderConflictError, OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class DynamoOrderEditStore implements OrderEditStore {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableConfig: OrderTableConfig,
  ) {}

  async getById(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): getById');
  }

  async update(order: Order, expectedVersion: number): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private mapItemToOrder(item: any): Order {
    throw new Error('TODO(reto): mapItemToOrder');
  }
}