// client/src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("slmms_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(
    () => localStorage.getItem("slmms_token") || null
  );

  const login = async (username, password, role) => {
    const res = await axios.post(`/api/v1/${role}/login`, {
      username,
      password,
    });
    const { token, user } = res.data;

    setToken(token);
    setUser({ ...user, role });
    localStorage.setItem("slmms_token", token);
    localStorage.setItem("slmms_user", JSON.stringify({ ...user, role }));
    return user;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("slmms_token");
    localStorage.removeItem("slmms_user");
  };

  const value = { user, token, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
