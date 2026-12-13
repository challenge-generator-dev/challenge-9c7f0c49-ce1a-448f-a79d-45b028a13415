export class OrderReadConsistencyContext {
  consistencyLevel: 'strong' | 'eventual';
  reason: string;

  constructor(consistencyLevel: 'strong' | 'eventual', reason: string) {
    this.consistencyLevel = consistencyLevel;
    this.reason = reason;
  }
}

export class ReadConsistencyContext {
  consistencyLevel: 'strong' | 'eventual';
  reason: string;

  constructor(consistencyLevel: 'strong' | 'eventual', reason: string) {
    this.consistencyLevel = consistencyLevel;
    this.reason = reason;
  }
}

export class OrderReadConsistencyResult {
  order: Order;
  consistencyLevel: 'strong' | 'eventual';

  constructor(order: Order, consistencyLevel: 'strong' | 'eventual') {
    this.order = order;
    this.consistencyLevel = consistencyLevel;
  }
}

export class ReadConsistencyDecision {
  consistencyLevel: 'strong' | 'eventual';
  reason: string;

  constructor(consistencyLevel: 'strong' | 'eventual', reason: string) {
    this.consistencyLevel = consistencyLevel;
    this.reason = reason;
  }
}