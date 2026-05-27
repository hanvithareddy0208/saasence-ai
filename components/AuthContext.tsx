"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type User = {
  name: string;
  email: string;
};

type AuthContextValue = {
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("saasense-user");
      if (raw) {
        window.setTimeout(() => setUser(JSON.parse(raw)), 0);
      }
    } catch {
      // Ignore invalid local auth state.
    }
  }, []);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem("saasense-user", JSON.stringify(user));
    } else {
      window.localStorage.removeItem("saasense-user");
    }
  }, [user]);

  function login(u: User) {
    setUser(u);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export default AuthContext;
