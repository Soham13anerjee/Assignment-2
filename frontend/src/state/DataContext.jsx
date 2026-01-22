import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch('http://localhost:4001/api/items?limit=500');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const json = await res.json();
      setItems(Array.isArray(json) ? json : []);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch items:', err);
      setError(err.message);
      setItems([]);
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems, error }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);