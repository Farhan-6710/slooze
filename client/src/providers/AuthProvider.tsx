"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useLazyQuery } from "@apollo/client";
import { apolloClient } from "@/lib/apollo-client";
import { ME_QUERY } from "@/graphql/queries/dashboard";
import type { User } from "@/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  refetchUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [fetchMe] = useLazyQuery(ME_QUERY, {
    fetchPolicy: "network-only",
    onCompleted: (data) => {
      setUser(data.me);
      setLoading(false);
    },
    onError: () => {
      localStorage.removeItem("slooze_token");
      setUser(null);
      setLoading(false);
    },
  });

  useEffect(() => {
    const token = localStorage.getItem("slooze_token");
    if (token) {
      fetchMe();
    } else {
      // Use queueMicrotask to avoid synchronous setState in effect
      queueMicrotask(() => setLoading(false));
    }
  }, [fetchMe]);

  const login = useCallback((token: string, userData: User) => {
    localStorage.setItem("slooze_token", token);
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("slooze_token");
    setUser(null);
    apolloClient.clearStore();
  }, []);

  const refetchUser = useCallback(() => {
    fetchMe();
  }, [fetchMe]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refetchUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
