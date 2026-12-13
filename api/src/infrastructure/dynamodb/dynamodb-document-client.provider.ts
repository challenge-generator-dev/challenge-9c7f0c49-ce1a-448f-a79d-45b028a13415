import { Injectable, Logger } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, TranslateConfig } from '@aws-sdk/lib-dynamodb';
import { OrdersRuntimeConfig } from '../../config/orders-runtime.config';

@Injectable()
export class DynamoDBDocumentClientProvider {
  private readonly logger = new Logger(DynamoDBDocumentClientProvider.name);
  private client: DynamoDBDocumentClient;

  constructor(private readonly config: OrdersRuntimeConfig) {}

  getClient(): DynamoDBDocumentClient {
    if (!this.client) {
      this.initializeClient();
    }
    return this.client;
  }

  private initializeClient(): void {
    try {
      const dynamoDBClient = new DynamoDBClient({
        region: this.config.getRegion(),
        endpoint: this.config.getEndpoint() || undefined,
      });

      const translateConfig: TranslateConfig = { marshallOptions: { removeUndefinedValues: true } };
      this.client = DynamoDBDocumentClient.from(dynamoDBClient, translateConfig);

      this.logger.log('DynamoDBDocumentClient initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize DynamoDBDocumentClient', error);
      throw new Error('Could not initialize DynamoDB client');
    }
  }
}