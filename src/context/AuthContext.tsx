import React, { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api";
import type { AuthUser, Role } from "../types";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("trackhub_access_token");
    const userId = localStorage.getItem("trackhub_user_id");
    const fullName = localStorage.getItem("trackhub_full_name");
    const role = localStorage.getItem("trackhub_role") as Role | null;

    if (token && userId && role) {
      setUser({ accessToken: token, userId: Number(userId), fullName: fullName || "", role });
    }
    setLoading(false);
  }, []);

  async function login(email: string, password: string) {
    const { data } = await api.post("/api/auth/login", { email, password });
    localStorage.setItem("trackhub_access_token", data.accessToken);
    localStorage.setItem("trackhub_user_id", String(data.userId));
    localStorage.setItem("trackhub_full_name", data.fullName);
    localStorage.setItem("trackhub_role", data.role);
    setUser({ accessToken: data.accessToken, userId: data.userId, fullName: data.fullName, role: data.role });
  }

  async function register(fullName: string, email: string, password: string) {
    const { data } = await api.post("/api/auth/register", { fullName, email, password });
    localStorage.setItem("trackhub_access_token", data.accessToken);
    localStorage.setItem("trackhub_user_id", String(data.userId));
    localStorage.setItem("trackhub_full_name", data.fullName);
    localStorage.setItem("trackhub_role", data.role);
    setUser({ accessToken: data.accessToken, userId: data.userId, fullName: data.fullName, role: data.role });
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
