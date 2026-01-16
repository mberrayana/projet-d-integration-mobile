
import React, { createContext, useState, useContext } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await fetch('YOUR_API_URL/items');
      const data = await response.json();
      setItems(data);
      return { success: true };
    } catch (error) {
      console.error('Error fetching items:', error);
      return { success: false, error: 'Failed to fetch items' };
    } finally {
      setLoading(false);
    }
  };

  const getItemById = (id) => {
    return items.find(item => item.id === id);
  };

  const createItem = async (itemData) => {
    try {
      const response = await fetch('YOUR_API_URL/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemData),
      });

      const data = await response.json();

      if (response.ok) {
        setItems([...items, data]);
        return { success: true, data };
      } else {
        return { success: false, error: data.message };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const updateItem = async (id, itemData) => {
    try {
      const response = await fetch(`YOUR_API_URL/items/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemData),
      });

      const data = await response.json();

      if (response.ok) {
        setItems(items.map(item => item.id === id ? data : item));
        return { success: true, data };
      } else {
        return { success: false, error: data.message };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const deleteItem = async (id) => {
    try {
      const response = await fetch(`YOUR_API_URL/items/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setItems(items.filter(item => item.id !== id));
        return { success: true };
      } else {
        return { success: false, error: 'Failed to delete' };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const value = {
    items,
    loading,
    fetchItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};