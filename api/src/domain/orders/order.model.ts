import { OrderItemInput, OrderItem, CreateOrderRequest, Order, UpdateOrderRequest, DeleteOrderResult } from './order.model';

export class OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export class OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;

  constructor(data: OrderItemInput) {
    this.productId = data.productId;
    this.quantity = data.quantity;
    this.unitPrice = data.unitPrice;
    this.lineTotal = this.calculateLineTotal();
  }

  private calculateLineTotal(): number {
    return this.quantity * this.unitPrice;
  }
}

export class CreateOrderCommand {
  customerId: string;
  description: string;
  items: OrderItemInput[];

  constructor(data: { customerId: string; description: string; items: OrderItemInput[] }) {
    this.customerId = data.customerId;
    this.description = data.description;
    this.items = data.items;
  }
}

export class UpdateOrderInput {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;

  constructor(data: { description: string; status: string; items: OrderItemInput[]; version: number }) {
    this.description = data.description;
    this.status = data.status;
    this.items = data.items;
    this.version = data.version;
  }
}

export enum OrderStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export class CreateOrderRequest {
  customerId: string;
  description: string;
  items: OrderItemInput[];

  constructor(data: { customerId: string; description: string; items: OrderItemInput[] }) {
    this.customerId = data.customerId;
    this.description = data.description;
    this.items = data.items;
  }
}

export class Order {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItem[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;

  constructor(data: {
    id: string;
    customerId: string;
    description: string;
    status: string;
    items: OrderItemInput[];
    total: number;
    version: number;
    createdAt: string;
    updatedAt: string;
  }) {
    this.id = data.id;
    this.customerId = data.customerId;
    this.description = data.description;
    this.status = data.status;
    this.items = data.items.map((item) => new OrderItem(item));
    this.total = this.calculateTotal();
    this.version = data.version;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  private calculateTotal(): number {
    return this.items.reduce((total, item) => total + item.lineTotal, 0);
  }
}

export class UpdateOrderRequest {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;

  constructor(data: { description: string; status: string; items: OrderItemInput[]; version: number }) {
    this.description = data.description;
    this.status = data.status;
    this.items = data.items;
    this.version = data.version;
  }
}

export class DeleteOrderResult {
  id: string;
  deleted: boolean;

  constructor(data: { id: string; deleted: boolean }) {
    this.id = data.id;
    this.deleted = data.deleted;
  }
}