import { ApiClientError, isApiClientError, type ApiProblem } from './api-error';
import type { OrdersApi, OrdersApiRequestOptions } from './orders-api.port';
import type {
  CreateOrderRequest,
  DeleteOrderResult,
  Order,
  UpdateOrderRequest,
} from '../model/order';
import { DEFAULT_API_TIMEOUT_MS, resolveApiBaseUrl } from '../../../shared/config/api-config';

export interface HttpOrdersApiOptions {
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

/**
 * Adaptador HTTP del puerto OrdersApi.
 *
 * Centraliza serializacion, timeout, cancelacion, parseo de errores y
 * conversion de fallos de red para que los componentes no repitan esa logica.
 */
export class HttpOrdersApi implements OrdersApi {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(
    baseUrlOrOptions: string | HttpOrdersApiOptions = resolveApiBaseUrl(),
    options: HttpOrdersApiOptions = {},
  ) {
    const resolvedOptions: HttpOrdersApiOptions =
      typeof baseUrlOrOptions === 'string'
        ? { ...options, baseUrl: baseUrlOrOptions }
        : baseUrlOrOptions;

    this.baseUrl = resolveApiBaseUrl(resolvedOptions.baseUrl);
    this.timeoutMs =
      resolvedOptions.timeoutMs !== undefined &&
      Number.isFinite(resolvedOptions.timeoutMs) &&
      resolvedOptions.timeoutMs > 0
        ? resolvedOptions.timeoutMs
        : DEFAULT_API_TIMEOUT_MS;
    this.fetchImpl =
      resolvedOptions.fetchImpl ?? ((input, init) => fetch(input, init));
  }

  createOrder(
    request: CreateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order> {
    return this.request<Order>(
      '/orders',
      {
        method: 'POST',
        body: JSON.stringify(request),
      },
      options,
    );
  }

  listOrders(options?: OrdersApiRequestOptions): Promise<Order[]> {
    return this.request<Order[]>('/orders', { method: 'GET' }, options);
  }

  getOrder(id: string, options?: OrdersApiRequestOptions): Promise<Order> {
    return this.request<Order>(
      `/orders/${encodeURIComponent(id)}`,
      { method: 'GET' },
      options,
    );
  }

  updateOrder(
    id: string,
    request: UpdateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order> {
    return this.request<Order>(
      `/orders/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(request),
      },
      options,
    );
  }

  deleteOrder(
    id: string,
    options?: OrdersApiRequestOptions,
  ): Promise<DeleteOrderResult> {
    return this.request<DeleteOrderResult>(
      `/orders/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      options,
    );
  }

  private buildUrl(path: string): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl}${normalizedPath}`;
  }

  private async request<T>(
    path: string,
    init: RequestInit,
    options: OrdersApiRequestOptions = {},
  ): Promise<T> {
    const controller = new AbortController();
    const externalSignal = options.signal ?? init.signal ?? undefined;
    let didTimeout = false;

    const timeoutId = setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, this.timeoutMs);

    const abortFromCaller = () => controller.abort();

    if (externalSignal) {
      if (externalSignal.aborted) {
        controller.abort();
      } else {
        externalSignal.addEventListener('abort', abortFromCaller, { once: true });
      }
    }

    try {
      const headers = new Headers(init.headers);
      if (!headers.has('Accept')) {
        headers.set('Accept', 'application/json');
      }
      if (init.body !== undefined && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }

      const response = await this.fetchImpl(this.buildUrl(path), {
        ...init,
        headers,
        signal: controller.signal,
      });

      const payload = await readResponsePayload(response);

      if (!response.ok) {
        throw createHttpError(response.status, payload);
      }

      return payload as T;
    } catch (error) {
      if (isApiClientError(error)) {
        throw error;
      }

      if (isAbortError(error) || controller.signal.aborted) {
        if (didTimeout) {
          throw new ApiClientError({
            kind: 'timeout',
            code: 'REQUEST_TIMEOUT',
            status: 0,
            message:
              'La API tardo demasiado en responder. Conserva tus datos y vuelve a intentarlo.',
            retryable: true,
            cause: error,
          });
        }

        throw new ApiClientError({
          kind: 'cancelled',
          code: 'REQUEST_CANCELLED',
          status: 0,
          message: 'La solicitud fue cancelada antes de completarse.',
          retryable: true,
          cause: error,
        });
      }

      throw new ApiClientError({
        kind: 'network',
        code: 'NETWORK_ERROR',
        status: 0,
        message:
          'No fue posible comunicarse con la API. Verifica la conexion y vuelve a intentarlo.',
        retryable: true,
        cause: error,
      });
    } finally {
      clearTimeout(timeoutId);
      externalSignal?.removeEventListener('abort', abortFromCaller);
    }
  }
}

async function readResponsePayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();
  if (text.length === 0) {
    return undefined;
  }

  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
  const looksLikeJson = text.startsWith('{') || text.startsWith('[');

  if (contentType.includes('json') || looksLikeJson) {
    try {
      return JSON.parse(text) as unknown;
    } catch (error) {
      if (response.ok) {
        throw new ApiClientError({
          kind: 'invalid-response',
          code: 'INVALID_JSON',
          status: response.status,
          message: 'La API devolvio una respuesta que no se pudo interpretar.',
          retryable: false,
          cause: error,
        });
      }

      return text;
    }
  }

  return text;
}

function createHttpError(status: number, payload: unknown): ApiClientError {
  const problem = isRecord(payload) ? (payload as ApiProblem) : undefined;
  const problemCode =
    problem && typeof problem.code === 'string' && problem.code.trim().length > 0
      ? problem.code
      : undefined;

  const problemDetail =
    problem && typeof problem.detail === 'string' && problem.detail.trim().length > 0
      ? problem.detail
      : undefined;

  const problemTitle =
    problem && typeof problem.title === 'string' && problem.title.trim().length > 0
      ? problem.title
      : undefined;

  return new ApiClientError({
    kind: 'http',
    status,
    code: problemCode ?? `HTTP_${status}`,
    problem,
    message: problemDetail ?? problemTitle ?? fallbackMessageForStatus(status),
    retryable:
      status === 408 || status === 429 || status === 503 || status >= 500,
  });
}

function fallbackMessageForStatus(status: number): string {
  switch (status) {
    case 400:
      return 'Revisa los datos de la orden: la API no acepto la solicitud.';
    case 401:
      return 'La sesion no es valida. Vuelve a autenticarte para continuar.';
    case 403:
      return 'No tienes permisos para realizar esta operacion.';
    case 404:
      return 'La orden solicitada no existe o ya fue eliminada.';
    case 409:
      return 'La orden cambio en el servidor. Recargala antes de volver a guardar.';
    case 408:
      return 'La solicitud agoto el tiempo de espera. Puedes intentarlo otra vez.';
    case 429:
      return 'Hay demasiadas solicitudes en curso. Espera un momento y reintenta.';
    case 503:
      return 'El servicio no esta disponible temporalmente. Conserva tus datos y reintenta.';
    default:
      return status >= 500
        ? 'La API encontro un error interno. Intenta nuevamente en unos momentos.'
        : 'No fue posible completar la operacion con la respuesta de la API.';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isAbortError(error: unknown): boolean {
  return (
    (error instanceof Error && error.name === 'AbortError') ||
    (isRecord(error) && error.name === 'AbortError')
  );
}