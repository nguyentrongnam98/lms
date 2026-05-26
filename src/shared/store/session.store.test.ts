import { describe, it, expect, beforeEach } from 'vitest';
import { useSessionStore } from './session.store';

describe('sessionStore', () => {
  beforeEach(() => {
    useSessionStore.getState().clear();
    localStorage.clear();
  });

  it('starts unauthenticated', () => {
    expect(useSessionStore.getState().status).toBe('unauthenticated');
    expect(useSessionStore.getState().user).toBeNull();
    expect(useSessionStore.getState().token).toBeNull();
  });

  it('authenticates after login() and persists to localStorage', () => {
    const user = { id: '1', email: 'a@b.com', name: 'A', createdAt: '2026-01-01' };
    useSessionStore.getState().login({ user, token: 't1' });
    expect(useSessionStore.getState().status).toBe('authenticated');
    expect(useSessionStore.getState().user).toEqual(user);
    expect(useSessionStore.getState().token).toBe('t1');
    const persisted = JSON.parse(localStorage.getItem('lms.session') ?? '{}');
    expect(persisted.state.token).toBe('t1');
  });

  it('clears on logout', () => {
    const user = { id: '1', email: 'a@b.com', name: 'A', createdAt: '2026-01-01' };
    useSessionStore.getState().login({ user, token: 't1' });
    useSessionStore.getState().logout();
    expect(useSessionStore.getState().status).toBe('unauthenticated');
    expect(useSessionStore.getState().user).toBeNull();
    expect(useSessionStore.getState().token).toBeNull();
  });
});
