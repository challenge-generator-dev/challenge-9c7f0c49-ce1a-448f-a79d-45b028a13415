import { Injectable } from '@nestjs/common';
import { OrderIdGenerator } from '../../domain/orders/ports/order-id-generator.port';
import { randomUUID } from 'crypto';

@Injectable()
export class SystemOrderIdGenerator implements OrderIdGenerator {
  private readonly prefix: string;

  constructor() {
    this.prefix = 'ord_';
  }

  generate(): string {
    return this.prefix + randomUUID();
  }

  validateId(id: string): boolean {
    return id.startsWith(this.prefix) && id.length === this.prefix.length + 36;
  }
}