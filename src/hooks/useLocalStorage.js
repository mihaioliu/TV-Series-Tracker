import { useEffect, useState } from 'react';

function readStoredValue(key, initialValue) {
  try {
    const stored = window.localStorage.getItem(key);
    const value = stored === null ? initialValue : JSON.parse(stored);
    if (!Array.isArray(value)) throw new Error('Stored watchlist must be an array.');
    return { value, error: '' };
  } catch {
    return { value: initialValue, error: 'Your saved tracker data could not be read from this browser.' };
  }
}

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => readStoredValue(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(stored.value));
    } catch {
      setStored((current) => ({
        ...current,
        error: 'Changes could not be saved. Check your browser storage settings.',
      }));
    }
  }, [key, stored.value]);

  const setValue = (value) => {
    setStored((current) => ({
      ...current,
      value: typeof value === 'function' ? value(current.value) : value,
      error: '',
    }));
  };

  return [stored.value, setValue, stored.error];
}
