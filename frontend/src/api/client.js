import { env } from '@/config/env';

export class ApiError extends Error {
  constructor(message, status, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

let unauthorizedHandler = null;
export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
  return () => {
    if (unauthorizedHandler === handler) unauthorizedHandler = null;
  };
}

const isAbort = (error) => error?.name === 'AbortError';
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const readCsrfCookie = () => {
  if (typeof document === 'undefined') return null;
  const entry = document.cookie.split(';').map((value) => value.trim())
    .find((value) => value.startsWith('pft_csrf='));
  if (!entry) return null;
  try { return decodeURIComponent(entry.slice('pft_csrf='.length)); } catch { return null; }
};

export async function apiRequest(path, { auth = true, headers: extraHeaders, signal, ...options } = {}) {
  const headers = new Headers(extraHeaders || {});
  headers.set('Accept', 'application/json');

  const isFormData = options.body instanceof FormData;
  if (options.body !== undefined && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const method = String(options.method || 'GET').toUpperCase();
  if (!SAFE_METHODS.has(method)) {
    const csrfToken = readCsrfCookie();
    if (csrfToken) headers.set('X-CSRF-Token', csrfToken);
  }

  const timeoutSignal = AbortSignal.timeout(env.requestTimeoutMs);
  const combinedSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;

  let response;
  try {
    response = await fetch(`${env.apiBaseUrl}${path}`, {
      ...options,
      method,
      headers,
      signal: combinedSignal,
      credentials: 'same-origin',
      cache: 'no-store',
    });
  } catch (error) {
    if (isAbort(error) && signal?.aborted) throw error;
    if (error?.name === 'TimeoutError' || isAbort(error)) {
      throw new ApiError('The server took too long to respond. Please try again.', 0);
    }
    throw new ApiError('Unable to reach the server. Check your connection and try again.', 0);
  }

  const contentType = response.headers.get('content-type') || '';
  let payload;
  try {
    payload = contentType.includes('application/json') ? await response.json() : await response.text();
  } catch (error) {
    if (isAbort(error)) throw error;
    payload = contentType.includes('application/json') ? {} : '';
  }

  if (!response.ok) {
    const message = typeof payload === 'object' && payload?.message
      ? payload.message
      : `Request failed (${response.status}).`;
    const error = new ApiError(message, response.status, payload?.details || null);
    if (response.status === 401 && auth) unauthorizedHandler?.({ error, path });
    throw error;
  }

  return payload;
}

export const jsonBody = (value) => JSON.stringify(value);
