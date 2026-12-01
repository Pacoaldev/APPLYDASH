import type { HistoryRun } from "@/lib/matching-history";

const DB_NAME = "applydash-matching-db";
const STORE_NAME = "matching-history";
const DB_VERSION = 1;

export function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("IndexedDB is only available in browser environments."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = (event: Event) => resolve((event.target as IDBOpenDBRequest).result);
    request.onerror = (event: Event) => reject((event.target as IDBOpenDBRequest).error);
  });
}

export async function saveMatchingHistory(items: HistoryRun[]): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    store.clear();

    items.forEach((item) => {
      const row = { ...item };
      if (!row.id) {
        row.id = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 11);
      }
      store.put(row);
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = (event: Event) => reject((event.target as IDBTransaction).error);
  });
}

export async function getAllMatchingHistory(): Promise<HistoryRun[]> {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = (event: Event) => reject((event.target as IDBRequest).error);
    });
  } catch (error) {
    console.warn("IndexedDB not initialized yet or not supported:", error);
    return [];
  }
}
