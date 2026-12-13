import type { KnownOrderStatus } from '../model/order';

export type OrderStatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface OrderStatusBadgeProps {
  status: string;
  className?: string;
  announce?: boolean;
  showCode?: boolean;
}

export interface OrderStatusPresentation {
  code: string;
  label: string;
  tone: OrderStatusTone;
}

const STATUS_PRESENTATION: Record<string, Omit<OrderStatusPresentation, 'code'>> = {
  DRAFT: { label: 'Borrador', tone: 'neutral' },
  PENDING: { label: 'Pendiente', tone: 'warning' },
  CREATED: { label: 'Creada', tone: 'info' },
  CONFIRMED: { label: 'Confirmada', tone: 'info' },
  PROCESSING: { label: 'En proceso', tone: 'info' },
  IN_PROGRESS: { label: 'En preparación', tone: 'info' },
  PAID: { label: 'Pagada', tone: 'success' },
  SHIPPED: { label: 'Enviada', tone: 'info' },
  DELIVERED: { label: 'Entregada', tone: 'success' },
  COMPLETED: { label: 'Completada', tone: 'success' },
  CANCELLED: { label: 'Cancelada', tone: 'danger' },
  CANCELED: { label: 'Cancelada', tone: 'danger' },
  FAILED: { label: 'Fallida', tone: 'danger' },
  REFUNDED: { label: 'Reembolsada', tone: 'neutral' },
  DELETED: { label: 'Eliminada', tone: 'danger' },
};

export function normalizeOrderStatus(status: string): string {
  const raw = typeof status === 'string' ? status : String(status ?? '');
  return raw.trim().replace(/[\s-]+/g, '_').toUpperCase();
}

function humanizeUnknownStatus(code: string): string {
  if (code.length === 0) {
    return 'Sin estado';
  }
  const words = code.toLowerCase().replace(/_/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function getOrderStatusPresentation(status: string): OrderStatusPresentation {
  const code = normalizeOrderStatus(status);
  const known = STATUS_PRESENTATION[code];
  if (known) {
    return { code, label: known.label, tone: known.tone };
  }
  return { code: code || 'UNKNOWN', label: humanizeUnknownStatus(code), tone: 'neutral' };
}

export function OrderStatusBadge({
  status,
  className,
  announce = false,
  showCode = false,
}: OrderStatusBadgeProps) {
  const presentation = getOrderStatusPresentation(status);
  const classes = [
    'order-status-badge',
    `order-status-badge--${presentation.tone}`,
    className?.trim(),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={classes}
      data-status={presentation.code}
      data-tone={presentation.tone}
      role={announce ? 'status' : undefined}
      aria-live={announce ? 'polite' : undefined}
      aria-label={`Estado de la orden: ${presentation.label}`}
      title={`Estado: ${presentation.label}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        maxWidth: '100%',
        padding: '0.2rem 0.55rem',
        borderRadius: '999px',
        border: '1px solid currentColor',
        fontSize: '0.8125rem',
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '0.5rem',
          height: '0.5rem',
          borderRadius: '50%',
          backgroundColor: 'currentColor',
          flex: '0 0 auto',
        }}
      />
      <span>{presentation.label}</span>
      {showCode && presentation.code !== 'UNKNOWN' ? (
        <span aria-hidden="true" style={{ opacity: 0.75, fontWeight: 500 }}>
          ({presentation.code})
        </span>
      ) : null}
    </span>
  );
}

export default OrderStatusBadge;