import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OrdersRuntimeConfig {
  private readonly region: string;
  private readonly tableName: string;
  private readonly endpoint: string;

  constructor(private readonly configService: ConfigService) {
    this.region = this.configService.get<string>('DYNAMODB_REGION') || 'us-east-1';
    this.tableName = this.configService.get<string>('DYNAMODB_TABLE_NAME') || 'orders';
    this.endpoint = this.configService.get<string>('DYNAMODB_ENDPOINT') || 'http://localhost:8000';
  }

  getRegion(): string {
    return this.region;
  }

  getTableName(): string {
    return this.tableName;
  }

  getEndpoint(): string {
    return this.endpoint;
  }
}