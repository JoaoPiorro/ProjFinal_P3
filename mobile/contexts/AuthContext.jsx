import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI, userAPI, setAuthToken } from '../services/api';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

const parseJwt = (token) => {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
};

const isTokenExpired = (token) => {
  const payload = parseJwt(token);
  if (!payload?.exp) return true;
  return Date.now() >= payload.exp * 1000;
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('token');
        if (!storedToken || isTokenExpired(storedToken)) {
          await AsyncStorage.multiRemove(['token', 'user']);
          return;
        }
        const storedUser = await AsyncStorage.getItem('user');
        setAuthToken(storedToken);
        setToken(storedToken);
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        await AsyncStorage.multiRemove(['token', 'user']);
      } finally {
        setIsLoading(false);
      }
    };
    loadSession();
  }, []);

  const login = async (email, password) => {
    const res = await authAPI.login(email, password);
    const accessToken = res.data.accessToken;

    setAuthToken(accessToken);
    const payload = parseJwt(accessToken);
    const userRes = await userAPI.getById(payload.id);
    const userData = userRes.data.data;

    await AsyncStorage.setItem('token', accessToken);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
    setToken(accessToken);
    setUser(userData);
  };

  const logout = async () => {
    setAuthToken(null);
    await AsyncStorage.multiRemove(['token', 'user']);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, setUser, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
