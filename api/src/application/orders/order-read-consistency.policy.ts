import { Injectable } from '@nestjs/common';
import { ReadConsistencyContext, ReadConsistencyDecision } from '../../domain/orders/order-read-consistency.model';
import { OrdersRuntimeConfig } from '../../config/orders-runtime.config';

@Injectable()
export class OrderReadConsistencyPolicy {
  private readonly STRONG_CONSISTENCY_REASONS = [
    'user-requested',
    'system-critical',
    'post-write-read'
  ];

  constructor(private readonly config: OrdersRuntimeConfig) {}

  decide(context: ReadConsistencyContext): ReadConsistencyDecision {
    if (this.STRONG_CONSISTENCY_REASONS.includes(context.reason)) {
      return new ReadConsistencyDecision('strong', 'Consistencia fuerte requerida por: ' + context.reason);
    }

    const isLocalEnvironment = this.config.getEndpoint().includes('localhost');
    if (isLocalEnvironment) {
      return new ReadConsistencyDecision('strong', 'Entorno local - forzando consistencia fuerte');
    }

    return new ReadConsistencyDecision('eventual', 'Consistencia eventual suficiente para: ' + context.reason);
  }

  shouldUseStrongConsistency(reason: string): boolean {
    return this.STRONG_CONSISTENCY_REASONS.includes(reason) ||
           this.config.getEndpoint().includes('localhost');
  }
}