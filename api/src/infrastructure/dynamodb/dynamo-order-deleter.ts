// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, GetCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { OrderDeletionStore } from '../../domain/orders/ports/order-deletion-store.port';
import { OrderStatus } from '../../domain/orders/order.model';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class DynamoOrderDeleter implements OrderDeletionStore {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableConfig: OrderTableConfig,
  ) {}

  async findStatus(orderId: string): Promise<OrderStatus | null> {
    throw new Error('TODO(reto): findStatus');
  }

  async deleteIfStatus(orderId: string, status: OrderStatus): Promise<boolean> {
    throw new Error('TODO(reto): deleteIfStatus');
  }
}