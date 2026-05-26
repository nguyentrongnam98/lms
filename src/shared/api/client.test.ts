import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { apiClient } from './client';
import { ApiError } from './error';

const server = setupServer();
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('apiClient', () => {
  it('GET returns parsed JSON on 200', async () => {
    server.use(http.get('http://localhost/api/x', () => HttpResponse.json({ ok: true })));
    const data = await apiClient.get<{ ok: boolean }>('http://localhost/api/x');
    expect(data).toEqual({ ok: true });
  });

  it('throws ApiError with code on 4xx body', async () => {
    server.use(
      http.get('http://localhost/api/x', () =>
        HttpResponse.json({ code: 'NOT_FOUND', message: 'gone' }, { status: 404 })
      )
    );
    await expect(apiClient.get('http://localhost/api/x')).rejects.toBeInstanceOf(ApiError);
    try {
      await apiClient.get('http://localhost/api/x');
    } catch (e) {
      if (ApiError.isApiError(e)) {
        expect(e.code).toBe('NOT_FOUND');
        expect(e.status).toBe(404);
      }
    }
  });

  it('POST sends JSON body', async () => {
    server.use(
      http.post('http://localhost/api/x', async ({ request }) => {
        const body = await request.json();
        return HttpResponse.json({ echo: body });
      })
    );
    const data = await apiClient.post<{ echo: { a: number } }>('http://localhost/api/x', { a: 1 });
    expect(data.echo).toEqual({ a: 1 });
  });

  it('throws ApiError with default code on non-JSON error', async () => {
    server.use(http.get('http://localhost/api/x', () => new HttpResponse('boom', { status: 500 })));
    await expect(apiClient.get('http://localhost/api/x')).rejects.toBeInstanceOf(ApiError);
  });
});
