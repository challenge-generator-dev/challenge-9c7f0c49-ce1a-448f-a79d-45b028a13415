import { useMemo } from 'react';
import type { Order } from '../model/order';
import type { OrdersApi } from '../api/orders-api.port';
import OrderStatusBadge from './OrderStatusBadge';
import { DeleteOrderButton } from './DeleteOrderButton';

export interface OrderListProps {
  orders: Order[];
  selectedOrderId?: string | null;
  statusFilter?: string | null;
  isLoading?: boolean;
  errorMessage?: string | null;
  emptyMessage?: string;
  title?: string;
  api?: OrdersApi;
  ordersApi?: OrdersApi;
  onSelectOrder?: (order: Order) => void;
  onEditOrder?: (order: Order) => void;
  onDeleted?: (orderId: string) => void;
  onOrderDeleted?: (orderId: string) => void;
  locale?: string;
  currency?: string;
}

export function summarizeOrderItems(items: Order['items']): string {
  if (items.length === 0) {
    return 'Sin items';
  }
  const units = items.reduce(
    (total, item) => total + (Number.isFinite(item.quantity)? item.quantity : 0),
    0,
  );
  return `${items.length} ${items.length === 1? 'línea' : 'líneas'} · ${units} ${
    units === 1? 'unidad' : 'unidades'
  }`;
}

export function OrderList({
  orders,
  selectedOrderId = null,
  statusFilter = null,
  isLoading = false,
  errorMessage = null,
  emptyMessage = 'No hay órdenes registradas. Crea la primera orden para comenzar.',
  title = 'Órdenes',
  api,
  ordersApi,
  onSelectOrder,
  onEditOrder,
  onDeleted,
  onOrderDeleted,
  locale = 'es-CO',
  currency = 'COP',
}: OrderListProps) {
  const visibleOrders = useMemo(() => {
    return orders.filter((order) => {
      if (confirmedDeletedIds.has(order.id)) {
        return false;
      }
      if (statusFilter!= null && String(order.status)!== String(statusFilter)) {
        return false;
      }
      return true;
    });
  }, [orders, confirmedDeletedIds, statusFilter]);

  function formatCurrency(value: number): string {
    const safeValue = Number.isFinite(value)? value : 0;
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 2,
      }).format(safeValue);
    } catch {
      return `${currency} ${safeValue.toFixed(2)}`;
    }
  }

  function formatDate(value: string): string {
    if (!value) {
      return 'Sin fecha';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  }

  function handleEdit(order: Order): void {
    if (onEditOrder) {
      onEditOrder(order);
      return;
    }
    onSelectOrder?.(order);
  }

  function handleDeleted(orderId: string): void {
    setConfirmedDeletedIds((current) => {
      const next = new Set(current);
      next.add(orderId);
      return next;
    });
    onDeleted?.(orderId);
    onOrderDeleted?.(orderId);
  }

  const hasActiveFilter = statusFilter!= null;
  const canEdit = Boolean(onEditOrder || onSelectOrder);

  return (
    <section
      className="order-list"
      aria-labelledby="order-list-title"
      aria-busy={isLoading || undefined}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          alignItems: 'baseline',
          justifyContent: 'space-between',
        }}
      >
        <h2 id="order-list-title" style={{ margin: 0 }}>
          {title}
        </h2>
        <span aria-live="polite">
          {isLoading
           ? 'Actualizando órdenes…'
            : `${visibleOrders.length} ${visibleOrders.length === 1? 'orden' : 'órdenes'}`}
        </span>
      </header>

      {errorMessage? (
        <p role="alert" className="order-list__error" style={{ color: '#9c1c1c' }}>
          {errorMessage}
        </p>
      ) : null}

      {visibleOrders.length === 0? (
        <div
          className="order-list__empty"
          style={{
            marginTop: '0.75rem',
            padding: '1rem',
            border: '1px dashed #aab4c0',
            borderRadius: '0.5rem',
          }}
        >
          <p style={{ margin: 0 }}>
            {hasActiveFilter
             ? 'No hay órdenes que coincidan con el estado seleccionado.'
              : emptyMessage}
          </p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', marginTop: '0.75rem' }}>
          <table className="order-list__table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <caption style={{ textAlign: 'start', marginBottom: '0.5rem' }}>
              Selecciona una orden para revisarla o editarla. El borrado requiere confirmación.
            </caption>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Orden</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Cliente</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Descripción</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Estado</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Items</th>
                <th scope="col" style={{ textAlign: 'end', padding: '0.5rem' }}>Total</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Actualizada</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => {
                const isSelected = order.id === selectedOrderId;
                return (
                  <tr
                    key={order.id}
                    className={isSelected? 'order-list__row order-list__row--selected' : 'order-list__row'}
                    aria-current={isSelected? 'true' : undefined}
                    style={{
                      borderTop: '1px solid #e2e6eb',
                      backgroundColor: isSelected? '#eef5ff' : undefined,
                    }}
                  >
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <code title={order.id}>{order.id.slice(0, 8)}</code>
                      {isSelected? <span> · Editando</span> : null}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>{order.customerId}</td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      {order.description || 'Sin descripción'}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      {summarizeOrderItems(order.items)}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top', textAlign: 'end' }}>
                      {formatCurrency(order.total)}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <time dateTime={order.updatedAt}>{formatDate(order.updatedAt)}</time>
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          alignItems: 'center',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleEdit(order)}
                          disabled={!canEdit}
                          aria-label={`Editar orden ${order.id}`}
                        >
                          {isSelected? 'Continuar edición' : 'Editar'}
                        </button>
                        <DeleteOrderButton
                          orderId={order.id}
                          onDeleted={handleDeleted}
                          api={api}
                          ordersApi={ordersApi}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default OrderList;