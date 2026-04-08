import { openDB, IDBPDatabase } from 'idb';
import { BabyEvent, AppSettings } from '../types';

const DB_NAME = 'baby-care-db';
const STORE_EVENTS = 'events';
const STORE_SETTINGS = 'settings';

export async function initDB(): Promise<IDBPDatabase> {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_EVENTS)) {
        db.createObjectStore(STORE_EVENTS, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
        db.createObjectStore(STORE_SETTINGS);
      }
    },
  });
}

export async function saveEvent(event: BabyEvent) {
  const db = await initDB();
  return db.put(STORE_EVENTS, event);
}

export async function getAllEvents(): Promise<BabyEvent[]> {
  const db = await initDB();
  return db.getAll(STORE_EVENTS);
}

export async function deleteEvent(id: number) {
  const db = await initDB();
  return db.delete(STORE_EVENTS, id);
}

export async function getSettings(): Promise<AppSettings | undefined> {
  const db = await initDB();
  return db.get(STORE_SETTINGS, 'config');
}

export async function saveSettings(settings: AppSettings) {
  const db = await initDB();
  return db.put(STORE_SETTINGS, settings, 'config');
}
