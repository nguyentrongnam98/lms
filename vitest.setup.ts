import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';

class MemoryStorage implements Storage {
  private store = new Map<string, string>();
  get length() { return this.store.size; }
  clear() { this.store.clear(); }
  getItem(key: string) { return this.store.get(key) ?? null; }
  setItem(key: string, value: string) { this.store.set(key, String(value)); }
  removeItem(key: string) { this.store.delete(key); }
  key(index: number) { return Array.from(this.store.keys())[index] ?? null; }
}

// Node 25's experimental localStorage stub lacks Web Storage methods.
// Override with an in-memory implementation that satisfies the Storage API.
const memoryLocal = new MemoryStorage();
const memorySession = new MemoryStorage();

Object.defineProperty(globalThis, 'localStorage', { value: memoryLocal, configurable: true, writable: true });
Object.defineProperty(globalThis, 'sessionStorage', { value: memorySession, configurable: true, writable: true });
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'localStorage', { value: memoryLocal, configurable: true, writable: true });
  Object.defineProperty(window, 'sessionStorage', { value: memorySession, configurable: true, writable: true });
}

beforeEach(() => {
  memoryLocal.clear();
  memorySession.clear();
});

afterEach(() => {
  cleanup();
});
