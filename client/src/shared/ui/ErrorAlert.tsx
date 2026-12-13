// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useId, type CSSProperties, type ReactNode } from 'react';

export type ErrorAlertTone = 'error' | 'warning' | 'info';
export type ErrorAlertKind = 'validation' | 'conflict' | 'unavailable' | 'unknown';

export interface ErrorAlertProps {
  id?: string;
  title?: string;
  message?: string;
  error?: unknown;
  tone?: ErrorAlertTone;
  variant?: ErrorAlertTone;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const toneStyles: Record<ErrorAlertTone, CSSProperties> = {
  error: {
    backgroundColor: '#fef2f2',
    borderColor: '#fca5a5',
    color: '#7f1d1d',
  },
  warning: {
    backgroundColor: '#fffbeb',
    borderColor: '#fcd34d',
    color: '#78350f',
  },
  info: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
    color: '#1e3a8a',
  },
};

function readStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const status = (error as { status?: unknown }).status;
  return typeof status === 'number' ? status : undefined;
}

function readErrorMessage(error: unknown): string | undefined {
  if (typeof error === 'string' && error.trim().length > 0) {
    return error.trim();
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message.trim();
  }

  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const candidate = error as {
    safeMessage?: unknown;
    detail?: unknown;
    message?: unknown;
    title?: unknown;
  };

  const values = [candidate.safeMessage, candidate.detail, candidate.message, candidate.title];
  const readableValue = values.find(
    (value): value is string => typeof value === 'string' && value.trim().length > 0,
  );

  return readableValue?.trim();
}

function resolveKind(error: unknown, title: string, message: string): ErrorAlertKind {
  const status = readStatus(error);
  const searchableText = `${title} ${message}`.toLowerCase();

  if (status === 409 || searchableText.includes('conflicto')) {
    return 'conflict';
  }

  if (
    status === 503 ||
    status === 502 ||
    status === 504 ||
    searchableText.includes('no disponible') ||
    searchableText.includes('unavailable')
  ) {
    return 'unavailable';
  }

  if (
    status === 400 ||
    status === 422 ||
    searchableText.includes('validación') ||
    searchableText.includes('validacion') ||
    searchableText.includes('revisa')
  ) {
    return 'validation';
  }

  return 'unknown';
}

function resolveTitle(kind: ErrorAlertKind): string {
  switch (kind) {
    case 'validation':
      return 'Revisa los datos de la orden';
    case 'conflict':
      return 'La orden cambió en el servidor';
    case 'unavailable':
      return 'El servicio no está disponible';
    default:
      return 'No se pudo completar la operación';
  }
}

function resolveTone(kind: ErrorAlertKind): ErrorAlertTone {
  return kind === 'validation' || kind === 'conflict' ? 'warning' : 'error';
}

export function ErrorAlert({
  id,
  title,
  message,
  error,
  tone,
  variant,
  className,
  style,
  children,
  onDismiss,
  dismissLabel = 'Cerrar mensaje',
}: ErrorAlertProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): ErrorAlert');
}

export default ErrorAlert;