import { Module } from '@nestjs/common';
import { OrdersController } from '../infrastructure/http/orders/orders.controller';
import { OrdersService } from './orders.service';
import { OrdersRuntimeConfig } from '../config/orders-runtime.config';
import { DynamoDBModule } from '../dynamodb/dynamodb.module';
import { CreateOrderService } from '../application/orders/create-order.service';
import { ListOrdersService } from '../application/orders/list-orders.service';
import { OrderEditor } from '../application/orders/order-editor.service';
import { DeleteOrderService } from '../application/orders/delete-order.service';
import { OrderHttpMapper } from '../infrastructure/http/orders/order-http.mapper';
import { OrderReadConsistencyPolicy } from '../application/orders/order-read-consistency.policy';

@Module({
  imports: [DynamoDBModule],
  controllers: [OrdersController],
  providers: [
    OrdersService,
    OrdersRuntimeConfig,
    CreateOrderService,
    ListOrdersService,
    OrderEditor,
    DeleteOrderService,
    OrderHttpMapper,
    OrderReadConsistencyPolicy,
    {
      provide: 'OrderWriter',
      useClass: require('../infrastructure/dynamodb/dynamo-order-writer').DynamoOrderWriter,
    },
    {
      provide: 'OrderReader',
      useClass: require('../infrastructure/dynamodb/dynamo-order-reader').DynamoOrderReader,
    },
    {
      provide: 'OrderEditStore',
      useClass: require('../infrastructure/dynamodb/dynamo-order-edit-store').DynamoOrderEditStore,
    },
    {
      provide: 'OrderDeletionStore',
      useClass: require('../infrastructure/dynamodb/dynamo-order-deleter').DynamoOrderDeleter,
    },
    {
      provide: 'OrderIdGenerator',
      useClass: require('../infrastructure/dynamodb/system-order-id-generator').SystemOrderIdGenerator,
    },
  ],
})
export class OrdersModule {}