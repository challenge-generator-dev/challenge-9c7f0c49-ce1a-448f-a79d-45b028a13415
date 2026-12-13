// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/orders/order.model';
import { OrderWriter } from '../../domain/orders/ports/order-writer.port';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderError as OrderStorageError, OrderConflictError } from '../../domain/orders/order-errors';

@Injectable()
export class DynamoOrderWriter implements OrderWriter {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableConfig: OrderTableConfig,
  ) {}

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}