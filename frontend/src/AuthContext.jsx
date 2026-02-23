import React, { createContext, useContext, useEffect, useState } from "react";
import apiClient from "./apiClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setLoading(false);
      return;
    }
    apiClient
      .get("auth/users/me/")
      .then((res) => setUser(res.data))
      .finally(() => setLoading(false));
  }, []);

  const login = async (username, password) => {
    const res = await apiClient.post("auth/token/", { username, password });
    localStorage.setItem("accessToken", res.data.access);
    localStorage.setItem("refreshToken", res.data.refresh);
    const meRes = await apiClient.get("auth/users/me/");
    setUser(meRes.data);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
  };

  const value = { user, login, logout, loading };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

