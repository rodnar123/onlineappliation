import { useEffect, useCallback } from 'react';
import { debounce } from 'lodash';

export function useAutoSave(key: string, data: any, delay: number = 1000) {
  const saveToLocalStorage = useCallback(
    debounce((value: any) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(value));
      }
    }, delay),
    [key, delay]
  );

  useEffect(() => {
    saveToLocalStorage(data);
  }, [data, saveToLocalStorage]);

  const loadFromLocalStorage = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  };

  const clearLocalStorage = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  };

  return { loadFromLocalStorage, clearLocalStorage };
}