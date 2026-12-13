// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { Order, CreateOrderRequest, OrderItem } from '../../domain/orders/order.model';
import { OrderWriter } from '../../domain/orders/ports/order-writer.port';
import { OrderIdGenerator } from '../../domain/orders/ports/order-id-generator.port';
import { OrderError as OrderValidationError, OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class CreateOrderService {
  constructor(
    @Inject('OrderWriter') private readonly orderWriter: OrderWriter,
    @Inject('OrderIdGenerator') private readonly orderIdGenerator: OrderIdGenerator,
  ) {}

  async execute(command: CreateOrderRequest): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private validateCommand(command: CreateOrderRequest): void {
    throw new Error('TODO(reto): validateCommand');
  }
}