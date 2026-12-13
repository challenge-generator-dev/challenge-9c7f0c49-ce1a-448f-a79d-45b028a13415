// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';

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

export interface OrderItem extends OrderItemInput {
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

export interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

export interface OrdersApi {
  createOrder(request: CreateOrderRequest): Promise<Order>;
  listOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order>;
  updateOrder(id: string, request: UpdateOrderRequest): Promise<Order>;
  deleteOrder(id: string): Promise<DeleteOrderResult>;
}

export interface OrdersPageProps {
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
  [key: string]: unknown;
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
  version: number;
}

interface OrderItemsFieldsProps {
  items: ItemDraft[];
  onChange: (items: ItemDraft[]) => void;
  idPrefix: string;
  disabled?: boolean;
}

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'http://localhost:3000';

const ORDER_STATUSES: readonly string[] = [
  'PENDING',
  'CONFIRMED',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
];

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  IN_PROGRESS: 'En preparación',
  COMPLETED: 'Completada',
  CANCELLED: 'Cancelada',
};

const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

class HttpOrdersError extends Error {
  readonly status: number;
  readonly payload: unknown;

  constructor(status: number, message: string, payload?: unknown) {
    super(message);
    this.name = 'HttpOrdersError';
    this.status = status;
    this.payload = payload;
  }
}

function createEmptyItem(): ItemDraft {
  return { productId: '', quantity: '1', unitPrice: '' };
}

function createEmptyDraft(): OrderDraft {
  return {
    customerId: '',
    description: '',
    status: 'PENDING',
    items: [createEmptyItem()],
    version: 0,
  };
}

function draftFromOrder(order: Order): OrderDraft {
  return {
    customerId: order.customerId,
    description: order.description,
    status: order.status,
    version: order.version,
    items:
      order.items.length > 0
        ? order.items.map((item) => ({
            productId: item.productId,
            quantity: String(item.quantity),
            unitPrice: String(item.unitPrice),
          }))
        : [createEmptyItem()],
  };
}

function statusLabel(status: string): string {
  if (!status) {
    return 'Sin estado';
  }
  return STATUS_LABELS[status] ?? status.replace(/_/g, ' ').toLowerCase();
}

function formatCurrency(value: number): string {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

function formatDate(value: string): string {
  if (!value) {
    return 'Fecha no disponible';
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }
  return fallback;
}

function describeRequestError(error: unknown, fallback: string): string {
  if (error instanceof HttpOrdersError) {
    if (error.status === 0) {
      return 'No fue posible conectar con el servicio de órdenes. Revisa la conexión y vuelve a intentarlo.';
    }
    if (error.status === 503) {
      return 'El servicio no está disponible temporalmente. Los datos del formulario se conservaron para que puedas reintentar.';
    }
  }
  return toErrorMessage(error, fallback);
}

function calculateDraftTotal(items: ItemDraft[]): number {
  return items.reduce((total, item) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);
    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(unitPrice) ||
      quantity <= 0 ||
      unitPrice < 0
    ) {
      return total;
    }
    return total + quantity * unitPrice;
  }, 0);
}

function toItemInputs(items: ItemDraft[]): OrderItemInput[] {
  if (items.length === 0) {
    throw new Error('Agrega al menos un ítem a la orden.');
  }

  return items.map((item, index) => {
    const position = index + 1;
    const productId = item.productId.trim();
    if (!productId) {
      throw new Error(`Indica el producto del ítem ${position}.`);
    }
    if (item.quantity.trim() === '') {
      throw new Error(`Indica la cantidad del ítem ${position}.`);
    }
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error(`La cantidad del ítem ${position} debe ser un entero mayor que cero.`);
    }
    if (item.unitPrice.trim() === '') {
      throw new Error(`Indica el precio unitario del ítem ${position}.`);
    }
    const unitPrice = Number(item.unitPrice);
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      throw new Error(`El precio unitario del ítem ${position} no es válido.`);
    }
    return { productId, quantity, unitPrice };
  });
}

function buildCreatePayload(draft: OrderDraft): CreateOrderRequest {
  const customerId = draft.customerId.trim();
  const description = draft.description.trim();
  if (!customerId) {
    throw new Error('Indica el identificador del cliente.');
  }
  if (description.length < 3) {
    throw new Error('Escribe una descripción de al menos tres caracteres.');
  }
  return {
    customerId,
    description,
    items: toItemInputs(draft.items),
  };
}

function buildUpdatePayload(draft: OrderDraft): UpdateOrderRequest {
  const description = draft.description.trim();
  if (description.length < 3) {
    throw new Error('Escribe una descripción de al menos tres caracteres.');
  }
  if (!draft.status.trim()) {
    throw new Error('Selecciona un estado para la orden.');
  }
  return {
    description,
    status: draft.status,
    items: toItemInputs(draft.items),
    version: draft.version,
  };
}

function messageFromPayload(payload: unknown, fallback: string): string {
  if (typeof payload === 'string' && payload.trim()) {
    return payload;
  }
  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    for (const key of ['message', 'detail', 'error']) {
      const value = record[key];
      if (typeof value === 'string' && value.trim()) {
        return value;
      }
      if (Array.isArray(value)) {
        const messages = value.filter((entry): entry is string => typeof entry === 'string');
        if (messages.length > 0) {
          return messages.join(', ');
        }
      }
    }
  }
  return fallback;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  if (init.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  } catch (error) {
    throw new HttpOrdersError(
      0,
      'No fue posible establecer comunicación con el servicio de órdenes.',
      error,
    );
  }

  const payload = await parseResponseBody(response);
  if (!response.ok) {
    throw new HttpOrdersError(
      response.status,
      messageFromPayload(payload, `La solicitud falló con estado ${response.status}.`),
      payload,
    );
  }
  return payload as T;
}

const httpOrdersApi: OrdersApi = {
  createOrder(requestBody) {
    return request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });
  },
  listOrders() {
    return request<Order[]>('/orders', { method: 'GET' });
  },
  getOrder(id) {
    return request<Order>(`/orders/${encodeURIComponent(id)}`, { method: 'GET' });
  },
  updateOrder(id, requestBody) {
    return request<Order>(`/orders/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(requestBody),
    });
  },
  deleteOrder(id) {
    return request<DeleteOrderResult>(`/orders/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};

function StatusBadge({ status }: { status: string }) {
  const normalized = status.trim().toUpperCase();
  const tones: Record<string, string> = {
    PENDING: 'warning',
    CONFIRMED: 'info',
    IN_PROGRESS: 'info',
    COMPLETED: 'success',
    CANCELLED: 'danger',
  };
  const tone = tones[normalized] ?? 'neutral';
  return <span className={`status-badge status-badge--${tone}`}>{statusLabel(status)}</span>;
}

function InlineError({
  message,
  onRetry,
  retryLabel = 'Reintentar',
}: {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}) {
  return (
    <div className="inline-error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="button button--small button--secondary" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </div>
  );
}

function OrderItemsFields({
  items,
  onChange,
  idPrefix,
  disabled = false,
}: OrderItemsFieldsProps) {
  const updateItem = (index: number, patch: Partial<ItemDraft>) => {
    onChange(items.map((item, current) => (current === index ? { ...item, ...patch } : item)));
  };

  return (
    <fieldset className="items-editor" disabled={disabled}>
      <legend>Ítems de la orden</legend>
      <div className="items-editor__list">
        {items.map((item, index) => {
          const quantity = Number(item.quantity);
          const unitPrice = Number(item.unitPrice);
          const lineTotal =
            Number.isFinite(quantity) && Number.isFinite(unitPrice) && quantity > 0 && unitPrice >= 0
              ? quantity * unitPrice
              : 0;
          const productId = `${idPrefix}-product-${index}`;
          const quantityId = `${idPrefix}-quantity-${index}`;
          const priceId = `${idPrefix}-price-${index}`;

          return (
            <div className="item-card" key={`${idPrefix}-${index}`}>
              <div className="item-card__header">
                <span>Ítem {index + 1}</span>
                <button
                  type="button"
                  className="button button--small button--quiet"
                  onClick={() => onChange(items.filter((_, current) => current !== index))}
                  disabled={disabled || items.length === 1}
                  aria-label={`Quitar ítem ${index + 1}`}
                >
                  Quitar
                </button>
              </div>
              <div className="item-grid">
                <div className="field field--product">
                  <label htmlFor={productId}>Producto</label>
                  <input
                    id={productId}
                    type="text"
                    value={item.productId}
                    onChange={(event) => updateItem(index, { productId: event.target.value })}
                    placeholder="Ej. producto-001"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor={quantityId}>Cantidad</label>
                  <input
                    id={quantityId}
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    value={item.quantity}
                    onChange={(event) => updateItem(index, { quantity: event.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor={priceId}>Precio unitario</label>
                  <input
                    id={priceId}
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={item.unitPrice}
                    onChange={(event) => updateItem(index, { unitPrice: event.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="line-total">
                  <span>Subtotal</span>
                  <output aria-label={`Subtotal del ítem ${index + 1}`}>
                    {formatCurrency(lineTotal)}
                  </output>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="button button--secondary button--small"
        onClick={() => onChange([...items, createEmptyItem()])}
        disabled={disabled}
      >
        Agregar ítem
      </button>
    </fieldset>
  );
}

export function OrdersPage({ api, ordersApi }: OrdersPageProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrdersPage');
}

const pageStyles = `
.orders-page {
  --ink: #172033;
  --muted: #5d687b;
  --line: #d9dfeb;
  --surface: #ffffff;
  --canvas: #f3f6fb;
  --primary: #3157d5;
  --primary-dark: #2443aa;
  --danger: #b42318;
  min-height: 100vh;
  padding: clamp(1rem, 3vw, 2.5rem);
  color: var(--ink);
  background: var(--canvas);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.5;
}
.orders-page *, .orders-page *::before, .orders-page *::after { box-sizing: border-box; }
.orders-page button, .orders-page input, .orders-page textarea, .orders-page select { font: inherit; }
.orders-page button { touch-action: manipulation; }
.orders-page h1, .orders-page h2, .orders-page h3, .orders-page p { margin-top: 0; }
.orders-page h1 { margin-bottom: .4rem; font-size: clamp(1.8rem, 4vw, 2.7rem); line-height: 1.1; }
.orders-page h2 { margin-bottom: 0; font-size: 1.25rem; }
.orders-page h2:focus { outline: none; }
.orders-page h2:focus-visible { outline: 3px solid #8aa5ff; outline-offset: 4px; border-radius: .25rem; }
.hero, .workspace, .notice { width: min(100%, 1440px); margin-inline: auto; }
.hero { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; margin-bottom: 1.5rem; }
.hero__description { max-width: 65ch; margin-bottom: 0; color: var(--muted); }
.eyebrow, .section-kicker { margin-bottom: .3rem; color: var(--primary); font-size: .74rem; font-weight: 800; letter-spacing: .11em; text-transform: uppercase; }
.hero__metric { display: grid; flex: 0 0 auto; min-width: 9rem; padding: 1rem 1.25rem; border: 1px solid var(--line); border-radius: 1rem; background: var(--surface); text-align: center; }
.hero__metric strong { font-size: 2rem; line-height: 1.1; }
.hero__metric span { color: var(--muted); font-size: .82rem; }
.workspace { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; align-items: start; }
.panel { min-width: 0; padding: clamp(1rem, 2.2vw, 1.5rem); border: 1px solid var(--line); border-radius: 1rem; background: var(--surface); box-shadow: 0 8px 28px rgba(23, 32, 51, .05); }
.panel--editor { grid-column: 1 / -1; }
.panel__header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.2rem; }
.panel__header .section-kicker { margin-bottom: .15rem; }
.field { display: grid; gap: .38rem; margin-bottom: 1rem; }
.field label, .items-editor legend { font-size: .86rem; font-weight: 700; }
.field input, .field textarea, .field select { width: 100%; min-height: 2.75rem; padding: .68rem .75rem; border: 1px solid #b9c3d4; border-radius: .55rem; color: var(--ink); background: #fff; }
.field textarea { resize: vertical; }
.field input:focus, .field textarea:focus, .field select:focus { border-color: var(--primary); outline: 3px solid rgba(49, 87, 213, .16); }
.field input:disabled, .field textarea:disabled, .field select:disabled { color: #6b7280; background: #eef1f6; cursor: not-allowed; }
.items-editor { min-width: 0; margin: 0 0 1rem; padding: 0; border: 0; }
.items-editor legend { margin-bottom: .65rem; padding: 0; }
.items-editor__list { display: grid; gap: .75rem; margin-bottom: .75rem; }
.item-card { padding: .85rem; border: 1px solid var(--line); border-radius: .75rem; background: #f8faff; }
.item-card__header { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: .65rem; font-size: .82rem; font-weight: 800; }
.item-grid { display: grid; grid-template-columns: minmax(150px, 1.5fr) minmax(90px, .55fr) minmax(125px, .75fr) minmax(110px, .65fr); gap: .7rem; align-items: end; }
.item-grid .field { margin-bottom: 0; }
.line-total { display: grid; gap: .35rem; min-height: 2.75rem; align-content: center; color: var(--muted); font-size: .76rem; }
.line-total output { color: var(--ink); font-size: .9rem; font-weight: 800; }
.button { display: inline-flex; min-height: 2.7rem; align-items: center; justify-content: center; gap: .4rem; padding: .65rem 1rem; border: 1px solid transparent; border-radius: .55rem; font-weight: 750; line-height: 1.2; cursor: pointer; transition: background .15s ease, border-color .15s ease, transform .15s ease; }
.button:hover:not(:disabled) { transform: translateY(-1px); }
.button:focus-visible, .notice__close:focus-visible, .order-card:focus-visible { outline: 3px solid #8aa5ff; outline-offset: 3px; }
.button:disabled { opacity: .58; cursor: not-allowed; }
.button--primary { color: #fff; background: var(--primary); }
.button--primary:hover:not(:disabled) { background: var(--primary-dark); }
.button--secondary { border-color: #b9c3d4; color: var(--ink); background: #fff; }
.button--secondary:hover:not(:disabled) { background: #f1f4fa; }
.button--quiet { min-height: auto; padding: .25rem .4rem; color: var(--primary); background: transparent; }
.button--danger { color: #fff; background: var(--danger); }
.button--danger-quiet { border-color: #e7b4ae; color: var(--danger); background: #fff; }
.button--small { min-height: 2.25rem; padding: .45rem .7rem; font-size: .82rem; }
.form-footer { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1rem; border-top: 1px solid var(--line); }
.total-preview { display: grid; gap: .1rem; margin-bottom: 0; color: var(--muted); font-size: .8rem; }
.total-preview strong { color: var(--ink); font-size: 1.1rem; }
.order-list { display: grid; gap: .65rem; max-height: 42rem; margin: 0; padding: 0; overflow-y: auto; list-style: none; }
.order-card { display: grid; width: 100%; gap: .48rem; padding: .9rem; border: 1px solid var(--line); border-radius: .7rem; color: inherit; background: #fff; text-align: left; cursor: pointer; }
.order-card:hover { border-color: #91a7e8; background: #f8faff; }
.order-card--selected { border-color: var(--primary); box-shadow: inset 3px 0 0 var(--primary); background: #f2f5ff; }
.order-card__top, .order-card__meta { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
.order-card__id { overflow: hidden; font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: .82rem; font-weight: 800; text-overflow: ellipsis; white-space: nowrap; }
.order-card__description { overflow: hidden; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }
.order-card__meta, .order-card__date { color: var(--muted); font-size: .78rem; }
.order-card__meta strong { color: var(--ink); }
.status-badge { display: inline-flex; flex: 0 0 auto; align-items: center; padding: .22rem .5rem; border-radius: 999px; font-size: .7rem; font-weight: 800; line-height: 1.2; text-transform: capitalize; }
.status-badge--warning { color: #854a0e; background: #fef0c7; }
.status-badge--info { color: #1849a9; background: #dbeafe; }
.status-badge--success { color: #05603a; background: #d1fadf; }
.status-badge--danger { color: #912018; background: #fee4e2; }
.status-badge--neutral { color: #3e4756; background: #eaecf0; }
.order-identity { display: grid; grid-template-columns: 1.4fr 1fr .45fr 1fr; gap: .75rem; margin: 0 0 1.2rem; padding: .9rem; border-radius: .7rem; background: #f6f8fc; }
.order-identity div { min-width: 0; }
.order-identity dt { color: var(--muted); font-size: .72rem; font-weight: 700; text-transform: uppercase; }
.order-identity dd { margin: .2rem 0 0; overflow-wrap: anywhere; font-size: .87rem; }
.editor-fields { display: grid; grid-template-columns: minmax(0, 1fr) minmax(180px, .32fr); gap: 1rem; }
.editor-actions, .delete-confirmation__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .6rem; }
.form-footer--editor { align-items: flex-end; }
.inline-error { display: flex; align-items: center; justify-content: space-between; gap: .8rem; margin-bottom: 1rem; padding: .75rem .85rem; border: 1px solid #f2b8b2; border-radius: .6rem; color: #8f1d14; background: #fff1f0; }
.inline-error p { margin-bottom: 0; font-size: .86rem; }
.inline-error .button { flex: 0 0 auto; }
.notice { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; padding: .85rem 1rem; border: 1px solid #a6e3c4; border-radius: .7rem; color: #05603a; background: #ecfdf3; }
.notice__close { padding: 0 .35rem; border: 0; color: inherit; background: transparent; font-size: 1.4rem; line-height: 1; cursor: pointer; }
.empty-state, .loading-message { padding: 2rem 1rem; color: var(--muted); text-align: center; }
.empty-state h3 { margin-bottom: .35rem; color: var(--ink); font-size: 1rem; }
.empty-state p { margin-bottom: 0; }
.delete-confirmation { margin-top: 1.25rem; padding: 1rem; border: 1px solid #f0b4ad; border-radius: .75rem; background: #fff5f4; }
.delete-confirmation h3 { margin-bottom: .4rem; color: var(--danger); font-size: 1rem; }
.delete-confirmation p { margin-bottom: .9rem; font-size: .9rem; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@media (max-width: 1050px) {
  .item-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .order-identity { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  .hero { align-items: flex-start; }
  .hero__metric { min-width: 7rem; padding: .75rem; }
  .workspace { grid-template-columns: minmax(0, 1fr); }
  .panel--editor { grid-column: auto; }
  .editor-fields { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .form-footer { align-items: stretch; flex-direction: column; }
  .form-footer > .button { width: 100%; }
  .editor-actions { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; }
  .order-list { max-height: none; }
}
@media (max-width: 480px) {
  .orders-page { padding: .8rem; }
  .hero { flex-direction: column; gap: .8rem; }
  .hero__metric { width: 100%; grid-template-columns: auto 1fr; align-items: center; gap: .6rem; text-align: left; }
  .item-grid { grid-template-columns: minmax(0, 1fr); }
  .order-identity { grid-template-columns: minmax(0, 1fr); }
  .panel__header { align-items: flex-start; }
  .inline-error { align-items: stretch; flex-direction: column; }
  .delete-confirmation__actions { display: grid; grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .orders-page .button { transition: none; }
  .orders-page .button:hover:not(:disabled) { transform: none; }
}
`;

export default OrdersPage;