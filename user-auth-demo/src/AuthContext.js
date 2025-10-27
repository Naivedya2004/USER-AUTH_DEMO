// src/AuthContext.js
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();
export function useAuth() { return useContext(AuthContext); }

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);

  const login = async (username, password) => {
    const res = await fetch('http://localhost:5000/auth/login', {
      method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({username, password})
    });
    const data = await res.json();
    setAccessToken(data.access_token);
  };

  const logout = async () => {
    await fetch('http://localhost:5000/auth/logout', {
      method: 'POST', credentials: 'include'
    });
    setAccessToken(null);
  };

  const refresh = async () => {
    const res = await fetch('http://localhost:5000/auth/refresh', {
      method: 'POST', credentials: 'include'
    });
    if (res.ok) {
      const {access_token} = await res.json();
      setAccessToken(access_token);
    }
  };

  return (
    <AuthContext.Provider value={{accessToken, login, logout, refresh}}>
      {children}
    </AuthContext.Provider>
  );
}
