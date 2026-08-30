import { useState, useCallback } from 'react';
import { searchNames } from '../services/claude';
import { getCachedResult, setCachedResult } from '../utils/cache';

export function useNameSearch() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (chineseName, preferences) => {
    if (!chineseName.trim()) {
      setError('请输入中文名');
      return;
    }

    // 先查缓存
    const cached = getCachedResult(chineseName, preferences);
    if (cached) {
      setResults(cached);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const names = await searchNames(chineseName.trim(), preferences);
      setResults(names);
      setCachedResult(chineseName, preferences, names);
    } catch (e) {
      setError(e.message || '请求失败，请重试');
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults(null);
    setError(null);
  }, []);

  return { results, loading, error, search, setResults, clearResults };
}