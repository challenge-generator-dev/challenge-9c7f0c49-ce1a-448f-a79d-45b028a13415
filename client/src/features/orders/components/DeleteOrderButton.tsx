// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useEffect, useId, useRef, useState } from 'react';
import { ApiClientError } from '../api/api-error';
import { HttpOrdersApi } from '../api/http-orders-api';
import type { OrdersApi } from '../api/orders-api.port';

export interface DeleteOrderButtonProps {
  orderId: string;
  onDeleted(orderId: string): void;
  api?: OrdersApi;
  ordersApi?: OrdersApi;
}

export function DeleteOrderButton({
  orderId,
  onDeleted,
  api,
  ordersApi,
}: DeleteOrderButtonProps): JSX.Element {
  throw new Error('TODO(reto): DeleteOrderButton');
}