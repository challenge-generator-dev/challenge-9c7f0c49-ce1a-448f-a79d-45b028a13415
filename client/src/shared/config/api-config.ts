/**
 * Configuracion publica del cliente HTTP.
 *
 * Solo se lee una URL publica. Las credenciales, claves de AWS y cualquier
 * secreto deben permanecer en el servidor y nunca llegan al bundle del navegador.
 */

export const DEFAULT_API_BASE_URL = 'http://localhost:3000';
export const DEFAULT_API_TIMEOUT_MS = 10_000;

function normalizeBaseUrl(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return DEFAULT_API_BASE_URL;
  }

  const withoutTrailingSlash = trimmed.replace(/\/+$/, '');

  try {
    const parsed = new URL(withoutTrailingSlash);
    const isHttp = parsed.protocol === 'http:' || parsed.protocol === 'https:';

    if (!isHttp || parsed.username.length > 0 || parsed.password.length > 0) {
      return null;
    }

    return withoutTrailingSlash;
  } catch {
    return null;
  }
}

/**
 * Resuelve la URL base desde un argumento explicito o VITE_API_BASE_URL.
 * Un valor ausente o invalido vuelve al endpoint local del contrato.
 */
export function resolveApiBaseUrl(explicitBaseUrl?: string): string {
  const environmentBaseUrl =
    typeof import.meta.env.VITE_API_BASE_URL === 'string'
      ? import.meta.env.VITE_API_BASE_URL
      : undefined;

  const candidate = explicitBaseUrl ?? environmentBaseUrl ?? DEFAULT_API_BASE_URL;
  const normalized = normalizeBaseUrl(candidate);

  if (normalized === null) {
    console.warn(
      'La URL publica de la API no es valida; se usara el endpoint local por defecto.',
    );
    return DEFAULT_API_BASE_URL;
  }

  return normalized;
}

export const API_BASE_URL = resolveApiBaseUrl();

export const apiConfig = {
  baseUrl: API_BASE_URL,
  timeoutMs: DEFAULT_API_TIMEOUT_MS,
} as const;