/**
 * Modelos del contrato HTTP de ordenes.
 *
 * Estos tipos son la frontera entre la interfaz y la API: no contienen
 * referencias a DynamoDB, SDK de AWS ni detalles de infraestructura.
 */

export interface OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  customerId: string;
  description: string;
  items: OrderItemInput[];
}

export type CreateOrderInput = CreateOrderRequest;

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItem[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOrderRequest {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;
}

export type UpdateOrderInput = UpdateOrderRequest;

export interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

/** Estados conocidos por la interfaz; el contrato mantiene `status` abierto. */
export const ORDER_STATUS_OPTIONS = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
] as const;

export type KnownOrderStatus = (typeof ORDER_STATUS_OPTIONS)[number];
export type OrderStatus = KnownOrderStatus;

/** Calcula un subtotal local solo para previsualizacion; el total oficial lo calcula la API. */
export function calculateItemsPreviewTotal(items: readonly OrderItemInput[]): number {
  return items.reduce((total, item) => {
    const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
    const unitPrice = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;
    return total + quantity * unitPrice;
  }, 0);
}

export function isOrderItemInput(value: unknown): value is OrderItemInput {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.quantity === 'number' &&
    typeof candidate.unitPrice === 'number'
  );
}