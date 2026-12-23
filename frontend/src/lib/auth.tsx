"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type User = { username: string; email?: string; role?: string };
type Auth = { user: User | null; token: string | null; login: (user: User, token: string) => void; logout: () => void };

const AuthContext = createContext<Auth | null>(null);
const CHANGE = "bharat-sanskriti:auth";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}
const read = (key: string) => () => localStorage.getItem(key);
const nothing = () => null;

/** The API signs the user's role into the token. It is read here to choose what to show; the API still checks it. */
function claims(token: string | null): { role?: string; exp?: number } {
  try {
    return JSON.parse(atob(token!.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return {};
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Same two localStorage keys as before, so people who are signed in stay signed in.
  const token = useSyncExternalStore(subscribe, read("token"), nothing);
  const saved = useSyncExternalStore(subscribe, read("user"), nothing);

  const login = useCallback((user: User, newToken: string) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(user));
    window.dispatchEvent(new Event(CHANGE));
  }, []);
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event(CHANGE));
  }, []);

  const value = useMemo<Auth>(() => {
    let user: User | null = null;
    try {
      user = saved ? (JSON.parse(saved) as User) : null;
    } catch {
      user = null;
    }
    if (user) user = { ...user, role: user.role ?? claims(token).role };
    return { user, token, login, logout };
  }, [saved, token, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth needs an AuthProvider above it");
  return auth;
}
