/** Representacion del cuerpo problem+json que puede devolver la API. */
export interface ApiProblem {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  code?: string;
  [extension: string]: unknown;
}

export type ApiClientErrorKind =
  | 'http'
  | 'network'
  | 'timeout'
  | 'cancelled'
  | 'invalid-response';

export interface ApiClientErrorInit {
  message: string;
  code?: string;
  status?: number;
  kind?: ApiClientErrorKind;
  problem?: ApiProblem;
  retryable?: boolean;
  cause?: unknown;
}

/**
 * Error uniforme de la capa HTTP.
 *
 * Conserva el estado y el codigo para que la UI decida si debe recargar,
 * reintentar o mostrar un mensaje. El mensaje ya es seguro para presentar.
 */
export class ApiClientError extends Error {
  readonly code: string;
  readonly status: number;
  readonly kind: ApiClientErrorKind;
  readonly problem?: ApiProblem;
  readonly retryable: boolean;
  readonly cause?: unknown;

  constructor(init: ApiClientErrorInit) {
    super(init.message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = 'ApiClientError';
    this.code = init.code ?? 'API_CLIENT_ERROR';
    this.status = init.status ?? 0;
    this.kind = init.kind ?? 'http';
    this.problem = init.problem;
    this.cause = init.cause;
    this.retryable =
      init.retryable ??
      (this.status === 0 ||
        this.status === 408 ||
        this.status === 429 ||
        this.status >= 500);
  }

  get safeMessage(): string {
    return this.message;
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isUnavailable(): boolean {
    return this.status === 503;
  }
}

export function isApiClientError(error: unknown): error is ApiClientError {
  return error instanceof ApiClientError;
}

export function toUserMessage(
  error: unknown,
  fallback = 'No fue posible completar la operacion. Intenta nuevamente.',
): string {
  if (isApiClientError(error) && error.safeMessage.trim().length > 0) {
    return error.safeMessage;
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}

/** Alias cortos para consumidores que prefieren nombrar el error por su capa. */
export { ApiClientError as ApiError, ApiClientError as OrdersApiError };