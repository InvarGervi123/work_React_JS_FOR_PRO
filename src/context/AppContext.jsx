import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('favorite_employees');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error parsing stored favorites:', e);
    }
  }, []);

  // Save favorites to local storage whenever state changes
  const saveToStorage = (updatedFavs) => {
    localStorage.setItem('favorite_employees', JSON.stringify(updatedFavs));
  };

  const toggleFavorite = (employee) => {
    if (!employee || !employee.email) return;

    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.email === employee.email);
      let updated;
      if (exists) {
        updated = prev.filter((fav) => fav.email !== employee.email);
      } else {
        updated = [...prev, employee];
      }
      saveToStorage(updated);
      return updated;
    });
  };

  const isFavorite = (email) => {
    return favorites.some((fav) => fav.email === email);
  };

  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </AppContext.Provider>
  );
};
