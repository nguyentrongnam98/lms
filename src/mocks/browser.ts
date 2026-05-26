import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';
import { initDb } from './db/seed';

initDb();
export const worker = setupWorker(...handlers);
