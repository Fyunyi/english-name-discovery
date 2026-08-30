const CACHE_PREFIX = 'name_search_';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 小时

function cacheKey(chineseName, preferences) {
  const prefStr = JSON.stringify(preferences || {});
  return CACHE_PREFIX + chineseName + '_' + hashString(prefStr);
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

export function getCachedResult(chineseName, preferences) {
  try {
    const key = cacheKey(chineseName, preferences);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) {
      localStorage.removeItem(key);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function setCachedResult(chineseName, preferences, data) {
  try {
    const key = cacheKey(chineseName, preferences);
    const entry = { data, timestamp: Date.now() };
    localStorage.setItem(key, JSON.stringify(entry));
  } catch {
    // localStorage 满了或不支持，静默失败
  }
}