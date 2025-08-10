// Quick little in memory cache for the app
// If need for more complex caching, consider using redis
type CacheEntry<T> = { data: T; timestamp: number };
const cacheStore = new Map<string, CacheEntry<any>>();
const CACHE_TTL = 1000 * 60 * 5; // 5 minutes

export function getCache<T>(key: string): T | null {
  const entry = cacheStore.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) {
    return entry.data;
  }
  return null;
}

export function setCache<T>(key: string, data: T) {
  cacheStore.set(key, { data, timestamp: Date.now() });
}
