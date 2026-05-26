import { ApiError } from './error';

type RequestOptions = {
  headers?: Record<string, string>;
  signal?: AbortSignal;
};

async function request<T>(method: string, url: string, body?: unknown, opts: RequestOptions = {}): Promise<T> {
  const init: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...opts.headers,
    },
  };
  if (body !== undefined) init.body = JSON.stringify(body);
  if (opts.signal) init.signal = opts.signal;

  const res = await fetch(url, init);

  if (!res.ok) {
    let payload: { code: string; message: string; details?: Record<string, unknown> };
    try {
      const parsed = (await res.json()) as { code?: string; message?: string; details?: Record<string, unknown> };
      payload = {
        code: parsed.code ?? 'UNKNOWN',
        message: parsed.message ?? res.statusText,
        ...(parsed.details ? { details: parsed.details } : {}),
      };
    } catch {
      payload = { code: 'UNKNOWN', message: res.statusText };
    }
    throw new ApiError(res.status, payload);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const apiClient = {
  get: <T>(url: string, opts?: RequestOptions) => request<T>('GET', url, undefined, opts),
  post: <T>(url: string, body?: unknown, opts?: RequestOptions) => request<T>('POST', url, body, opts),
  put: <T>(url: string, body?: unknown, opts?: RequestOptions) => request<T>('PUT', url, body, opts),
  patch: <T>(url: string, body?: unknown, opts?: RequestOptions) => request<T>('PATCH', url, body, opts),
  delete: <T>(url: string, opts?: RequestOptions) => request<T>('DELETE', url, undefined, opts),
};
