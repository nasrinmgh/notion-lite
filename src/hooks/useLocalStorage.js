import { useState, useEffect } from "react";

const resolveInitialValue = (initialValue) =>
  typeof initialValue === "function" ? initialValue() : initialValue;

export const useLocalStorage = (key, initialValue, sanitize) => {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved == null) return resolveInitialValue(initialValue);

      const parsed = JSON.parse(saved);
      return sanitize ? sanitize(parsed) : parsed;
    } catch {
      return resolveInitialValue(initialValue);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Could not save "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
};
