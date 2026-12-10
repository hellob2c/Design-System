"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AUTH_STORAGE_KEY = "barcode-app-auth-v1";

export interface AuthUser {
  userId: string;
  name: string;
  method: "password" | "google";
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  loginWithPassword: (userId: string, password: string) => { ok: boolean; error?: string };
  loginWithGoogle: () => { ok: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Demo credential store for the prototype — replace with a real auth backend later.
const DEMO_USERS: Record<string, { password: string; name: string }> = {
  admin: { password: "admin123", name: "Admin User" },
  "deepak.goyal": { password: "jindal@2026", name: "Deepak Kumar Goyal" },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  function persist(u: AuthUser | null) {
    setUser(u);
    try {
      if (u) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(u));
      else localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      loginWithPassword: (userId, password) => {
        const record = DEMO_USERS[userId.trim().toLowerCase()];
        if (!record || record.password !== password) {
          return { ok: false, error: "Invalid user ID or password." };
        }
        persist({ userId: userId.trim().toLowerCase(), name: record.name, method: "password" });
        return { ok: true };
      },
      loginWithGoogle: () => {
        return {
          ok: false,
          error:
            "Google Sign-In requires a Google OAuth Client ID to be configured. Contact IT Application team to enable this.",
        };
      },
      logout: () => persist(null),
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
