// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ApiClientError } from '../api/api-error';
import { HttpOrdersApi } from '../api/http-orders-api';
import type { OrdersApi } from '../api/orders-api.port';
import type {
  CreateOrderRequest,
  Order,
  OrderItemInput,
} from '../model/order';
import { ErrorAlert } from '../../../shared/ui/ErrorAlert';
import { LoadingButton } from '../../../shared/ui/LoadingButton';

interface CreateOrderFormProps {
  onCreated(order: Order): void;
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface ItemFieldErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

interface FormErrors {
  customerId?: string;
  description?: string;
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

function formatMoney(value: number): string {
  return Number.isFinite(value) ? value.toFixed(2) : '0.00';
}

function hasErrors(errors: FormErrors): boolean {
  return Boolean(
    errors.customerId ||
      errors.description ||
      errors.items ||
      Object.keys(errors.itemErrors).length > 0,
  );
}

function validateDraft(
  customerId: string,
  description: string,
  items: ItemDraft[],
): { errors: FormErrors; normalizedItems: OrderItemInput[] } {
  const errors: FormErrors = { itemErrors: {} };
  const normalizedItems: OrderItemInput[] = [];

  if (customerId.trim().length === 0) {
    errors.customerId = 'Ingresa el ID del cliente.';
  }

  if (description.trim().length < 3) {
    errors.description = 'La descripción debe tener al menos 3 caracteres.';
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

export function CreateOrderForm({
  onCreated,
  api,
  ordersApi: ordersApiProp,
}: CreateOrderFormProps): JSX.Element {
  throw new Error('TODO(reto): CreateOrderForm');
}