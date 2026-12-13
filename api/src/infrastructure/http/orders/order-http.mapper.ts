import { Injectable } from '@nestjs/common';
import { Order, OrderItem, CreateOrderCommand, UpdateOrderInput } from '../../../domain/orders/order.model';
import { CreateOrderRequestDto as CreateOrderRequest, UpdateOrderRequestDto as UpdateOrderRequest, OrderResponse, OrderListResponse, OrderItemResponse } from './orders.dto';

@Injectable()
export class OrderHttpMapper {
  toCreateOrderCommand(request: CreateOrderRequest): CreateOrderCommand {
    return {
      customerId: request.customerId,
      description: request.description,
      items: request.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
    };
  }

  toUpdateOrderInput(request: UpdateOrderRequest): UpdateOrderInput {
    return {
      description: request.description,
      status: request.status,
      items: request.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
      version: request.version,
    };
  }

  toOrderResponse(order: Order): OrderResponse {
    return {
      id: order.id,
      customerId: order.customerId,
      description: order.description,
      status: order.status,
      items: order.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
      })),
      total: order.total,
      version: order.version,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  toOrderListResponse(orders: Order[]): OrderListResponse {
    return orders.map(order => this.toOrderResponse(order));
  }

  toOrderItemResponse(item: OrderItem): OrderItemResponse {
    return {
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal: item.lineTotal,
    };
  }

  toDeleteOrderResponse(id: string, deleted: boolean): { id: string; deleted: boolean } {
    return { id, deleted };
  }
}