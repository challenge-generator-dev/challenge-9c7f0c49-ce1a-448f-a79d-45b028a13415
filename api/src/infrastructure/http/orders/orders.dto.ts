import { IsString, IsNotEmpty, IsNumber, IsArray, ValidateNested, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderItemInput, OrderItem, Order } from '../../../domain/orders/order.model';

export class OrderItemInputDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  @IsNumber()
  @IsNotEmpty()
  unitPrice: number;
}

export class CreateOrderRequestDto {
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];
}

export class OrderItemResponse {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;

  constructor(item: OrderItem) {
    this.productId = item.productId;
    this.quantity = item.quantity;
    this.unitPrice = item.unitPrice;
    this.lineTotal = item.lineTotal;
  }
}

export class OrderResponse {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItemResponse[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;

  constructor(order: Order) {
    this.id = order.id;
    this.customerId = order.customerId;
    this.description = order.description;
    this.status = order.status;
    this.items = order.items.map(item => new OrderItemResponse(item));
    this.total = order.total;
    this.version = order.version;
    this.createdAt = order.createdAt;
    this.updatedAt = order.updatedAt;
  }
}

export class OrderListResponse {
  orders: OrderResponse[];

  constructor(orders: Order[]) {
    this.orders = orders.map(order => new OrderResponse(order));
  }
}

export class OrderItemDto {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export class OrderDto {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItemDto[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export class UpdateOrderRequestDto {
  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @IsEnum(['pending', 'completed', 'cancelled'])
  status?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  @IsOptional()
  items?: OrderItemInputDto[];

  @IsNumber()
  @IsNotEmpty()
  version: number;
}

export class DeleteOrderResultDto {
  id: string;
  deleted: boolean;
}