"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

const AuthContext = createContext(null);
const STORAGE_KEY = "banana_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false); // localStorage read aagi mudinjucha
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);

  const login = useCallback((u) => {
    setUser(u);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  // Login irundha action() run aagum. Illana login page ku redirect.
  // reason: "cart" | "buy" | "wishlist"
  const requireAuth = useCallback(
    (action, reason = "cart") => {
      if (user) {
        action();
        return;
      }
      const next = encodeURIComponent(pathname || "/");
      router.push(`/login?next=${next}&reason=${reason}`);
    },
    [user, router, pathname]
  );

  return (
    <AuthContext.Provider value={{ user, ready, login, logout, requireAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
