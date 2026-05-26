const KEY = 'lms.mock.db';

export function loadDb<T>(): T | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function saveDb<T>(db: T): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    // ignore quota errors
  }
}

export function clearDb(): void {
  localStorage.removeItem(KEY);
}
