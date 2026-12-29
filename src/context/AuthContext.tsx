"use client";

import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { readLocal } from "../api/helpers";
import { safeStorage } from "../lib/safeStorage";

const AuthContext = createContext(null);

function decode(token) {
  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: any) {
  const [token, setToken] = useState(() => {
    const saved = safeStorage.getItem("userToken");
    const data = saved ? decode(saved) : null;
    if (!data || (data.exp && data.exp * 1000 < Date.now())) {
      safeStorage.removeItem("userToken");
      return null;
    }
    return saved;
  });
  const [user, setUser] = useState(() => readLocal("userData", null));

  const decoded = token ? decode(token) : null;

  function login(newToken, newUser) {
    safeStorage.setItem("userToken", newToken);
    setToken(newToken);
    if (newUser) {
      safeStorage.setItem("userData", JSON.stringify(newUser));
      setUser(newUser);
    }
  }

  function updateUser(data) {
    const next = { ...user, ...data };
    safeStorage.setItem("userData", JSON.stringify(next));
    setUser(next);
  }

  function logout() {
    safeStorage.removeItem("userToken");
    safeStorage.removeItem("userData");
    setToken(null);
    setUser(null);
  }

  const value = {
    token,
    user,
    userId: (decoded as any)?.id,
    userName: user?.name || (decoded as any)?.name || "",
    isLoggedIn: Boolean(token),
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
