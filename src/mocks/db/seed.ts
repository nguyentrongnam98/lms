import { loadDb, saveDb } from '../persist';

type Db = {
  users: Array<unknown>;
};

const empty: Db = {
  users: [],
};

export function initDb(): Db {
  const existing = loadDb<Db>();
  if (existing) return existing;
  saveDb(empty);
  return empty;
}

export function getDb(): Db {
  return loadDb<Db>() ?? initDb();
}

export function setDb(db: Db): void {
  saveDb(db);
}
