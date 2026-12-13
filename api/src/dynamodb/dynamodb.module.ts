import { Module } from '@nestjs/common';
import { DynamoDBDocumentClientProvider } from '../infrastructure/dynamodb/dynamodb-document-client.provider';
import { DynamoOrderWriter } from '../infrastructure/dynamodb/dynamo-order-writer';
import { DynamoOrderReader } from '../infrastructure/dynamodb/dynamo-order-reader';
import { DynamoOrderDeleter } from '../infrastructure/dynamodb/dynamo-order-deleter';
import { DynamoOrderEditStore } from '../infrastructure/dynamodb/dynamo-order-edit-store';
import { SystemOrderIdGenerator } from '../infrastructure/dynamodb/system-order-id-generator';

@Module({
  providers: [
    DynamoDBDocumentClientProvider,
    DynamoOrderWriter,
    DynamoOrderReader,
    DynamoOrderDeleter,
    DynamoOrderEditStore,
    SystemOrderIdGenerator,
  ],
  exports: [
    DynamoDBDocumentClientProvider,
    DynamoOrderWriter,
    DynamoOrderReader,
    DynamoOrderDeleter,
    DynamoOrderEditStore,
    SystemOrderIdGenerator,
  ],
})
export class DynamoDBModule {}