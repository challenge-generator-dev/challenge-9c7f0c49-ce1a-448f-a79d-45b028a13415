// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { ApiClientError } from '../api/api-error';
import { HttpOrdersApi } from '../api/http-orders-api';
import type { OrdersApi } from '../api/orders-api.port';
import type {
  Order,
  OrderItemInput,
  UpdateOrderRequest,
  KnownOrderStatus,
} from '../model/order';
import { ErrorAlert } from '../../../shared/ui/ErrorAlert';
import { LoadingButton } from '../../../shared/ui/LoadingButton';

interface OrderEditorPanelProps {
  orderId: string;
  onUpdated(order: Order): void;
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface OrderDraft {
  customerId: string;
  description: string;
  status: string;
  items: ItemDraft[];
}

interface ItemFieldErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

interface FormErrors {
  description?: string;
  status?: string;
  items?: string;
  itemErrors: Record<number, ItemFieldErrors>;
}

type ErrorAlertAdapterProps = {
  title: string;
  message: string;
  error?: unknown;
};

type LoadingButtonAdapterProps = {
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  children?: ReactNode;
};

const ErrorAlertView = ErrorAlert as unknown as (props: ErrorAlertAdapterProps) => JSX.Element;
const LoadingButtonView = LoadingButton as unknown as (
  props: LoadingButtonAdapterProps,
) => JSX.Element;

const STATUS_OPTIONS = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
];

const CONFLICT_MESSAGE =
  'Conflicto de versión: la orden fue modificada por otra persona. Recarga la orden antes de reintentar.';

let defaultOrdersApi: OrdersApi | null = null;

function getDefaultOrdersApi(): OrdersApi {
  if (defaultOrdersApi === null) {
    defaultOrdersApi = new HttpOrdersApi();
  }
  return defaultOrdersApi;
}

function emptyItem(): ItemDraft {
  return { productId: '', quantity: '', unitPrice: '' };
}

function itemLabel(base: string, index: number): string {
  return index === 0 ? base : `${base} ${index + 1}`;
}

function toDraft(order: Order): OrderDraft {
  return {
    customerId: order.customerId,
    description: order.description,
    status: order.status,
    items:
      order.items.length > 0
        ? order.items.map((item) => ({
            productId: item.productId,
            quantity: String(item.quantity),
            unitPrice: String(item.unitPrice),
          }))
        : [emptyItem()],
  };
}

function getErrorStatus(error: unknown): number | undefined {
  if (error instanceof ApiClientError) {
    return error.status;
  }
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const status = (error as { status?: unknown }).status;
    return typeof status === 'number' ? status : undefined;
  }
  return undefined;
}

function isConflictError(error: unknown): boolean {
  if (error instanceof ApiClientError && error.isConflict) {
    return true;
  }
  return getErrorStatus(error) === 409;
}

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) {
    const safeMessage = error.safeMessage;
    if (typeof safeMessage === 'string' && safeMessage.trim().length > 0) {
      return safeMessage;
    }
  }
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

function hasErrors(errors: FormErrors): boolean {
  return Boolean(
    errors.description ||
      errors.status ||
      errors.items ||
      Object.keys(errors.itemErrors).length > 0,
  );
}

function validateDraft(
  description: string,
  status: string,
  items: ItemDraft[],
): { errors: FormErrors; normalizedItems: OrderItemInput[] } {
  const errors: FormErrors = { itemErrors: {} };
  const normalizedItems: OrderItemInput[] = [];

  if (description.trim().length < 3) {
    errors.description = 'La descripción debe tener al menos 3 caracteres.';
  }

  if (status.trim().length === 0) {
    errors.status = 'Selecciona un estado para la orden.';
  }

  if (items.length === 0) {
    errors.items = 'Agrega al menos un producto a la orden.';
  }

  items.forEach((item, index) => {
    const fieldErrors: ItemFieldErrors = {};
    const productId = item.productId.trim();
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);

    if (productId.length === 0) {
      fieldErrors.productId = 'Ingresa el producto.';
    }

    if (item.quantity.trim().length === 0 || !Number.isInteger(quantity) || quantity <= 0) {
      fieldErrors.quantity = 'La cantidad debe ser un entero mayor que cero.';
    }

    if (
      item.unitPrice.trim().length === 0 ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0
    ) {
      fieldErrors.unitPrice = 'El precio unitario debe ser un número mayor o igual que cero.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      errors.itemErrors[index] = fieldErrors;
    }

    normalizedItems.push({
      productId,
      quantity: Number.isFinite(quantity) ? quantity : 0,
      unitPrice: Number.isFinite(unitPrice) ? Math.round(unitPrice * 100) / 100 : 0,
    });
  });

  return { errors, normalizedItems };
}

export function OrderEditorPanel({
  orderId,
  onUpdated,
  api,
  ordersApi: ordersApiProp,
}: OrderEditorPanelProps): JSX.Element {
  throw new Error('TODO(reto): OrderEditorPanel');
}