import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/orders/order.model';
import { OrderReader } from '../../domain/orders/ports/order-reader.port';
import { OrderError as OrderStorageError } from '../../domain/orders/order-errors';
import { ReadConsistencyContext } from '../../domain/orders/order-read-consistency.model';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderReadConsistencyResult } from '../../domain/orders/order-read-consistency.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';
import { Inject } from '@nestjs/common';

@Injectable()
export class DynamoOrderReader implements OrderReader {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    @Inject('OrderTableConfig') private readonly tableConfig: OrderTableConfig,
    @Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore,
  ) {}

  async listOrders(
    context: ReadConsistencyContext | undefined,
    limit: number,
    lastEvaluatedKey?: Record<string, any>
  ): Promise<Order[]> {
    const params = {
      TableName: this.tableConfig.getTableName(),
      IndexName: 'entityType-createdAt-index',
      KeyConditionExpression: '#entityType = :entityType',
      ExpressionAttributeNames: { '#entityType': 'entityType' },
      ExpressionAttributeValues: { ':entityType': 'Order' },
      Limit: limit || 10,
      ExclusiveStartKey: lastEvaluatedKey,
    };

    try {
      const result = await this.client.send(new QueryCommand(params));
      return result.Items?.map(item => this.mapItemToOrder(item, context?.consistencyLevel === 'strong').order) || [];
    } catch (error) {
      throw new OrderStorageError(`Failed to list orders: ${error.message}`);
    }
  }

  async getOrder(orderId: string, context: ReadConsistencyContext | undefined): Promise<Order | null> {
    return this.orderEditStore.getById(orderId);
  }

  private mapItemToOrder(item: any, consistentRead: boolean): OrderReadConsistencyResult {
    const order = new Order({
      id: item.id,
      customerId: item.customerId,
      description: item.description,
      status: item.status,
      items: item.items.map((i: any) => ({
        productId: i.productId,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        lineTotal: i.lineTotal,
      })),
      total: item.total,
      version: item.version,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
    return new OrderReadConsistencyResult(order, consistentRead ? 'strong' : 'eventual');
  }
}