import React from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import API_URL from '../config';

const UserContext = createContext(null);

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const refreshUser = () => {
    fetch(`${API_URL}/api/user`, {
      credentials: 'include',
    })
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          return null;
        }
      })
      .then((data) => {
        setUser(data);
      })
      .catch((err) => {
        console.error('Erreur fetch /api/user :', err.message);
        setUser(null);
      })
  }

  useEffect(() => {
    refreshUser();
  }, []);

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{user, logout, refreshUser}}>
      {children}
    </UserContext.Provider>
  );
};

