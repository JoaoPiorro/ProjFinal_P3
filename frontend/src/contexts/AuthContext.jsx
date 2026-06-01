import { createContext, useContext, useState, useEffect, useCallback } from "react";
import authService from "../services/auth.service";
import axios from "axios";

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const parseJwt = (token) => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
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
  const fetchUserData = useCallback(async (accessToken) => {
    const payload = parseJwt(accessToken);
    if (!payload?.id) return null;
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await axios.get(`${API_URL}/utilizadores/${payload.id}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      return res.data?.data ?? null;
    } catch {
      return null;
    }
  }, []);
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedToken = localStorage.getItem("token");
        if (!storedToken || isTokenExpired(storedToken)) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          return;
        }
        const storedUser = localStorage.getItem("user");
        setToken(storedToken);
        setUser(storedUser ? JSON.parse(storedUser) : await fetchUserData(storedToken));
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setIsLoading(false);
      }
    };
    restoreSession();
  }, [fetchUserData]);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    const accessToken = data.accessToken;
    const userData = await fetchUserData(accessToken);
    setToken(accessToken);
    setUser(userData);
    localStorage.setItem("token", accessToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };
  return (
    <AuthContext.Provider value={{ token, user, setUser, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
