"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { clearStoredAuth, getStoredAuth, storeAuth } from "@/lib/auth/token-storage";
import { AuthSession, LoginPayload, loginManager } from "@/lib/services/auth-service";

type AuthContextValue = {
  session: AuthSession | null;
  isReady: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<AuthSession>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedSession = getStoredAuth();

    if (storedSession) {
      setSession(storedSession);
    }

    setIsReady(true);
  }, []);

  const login = async (payload: LoginPayload) => {
    const nextSession = await loginManager(payload);
    storeAuth(nextSession);
    setSession(nextSession);
    return nextSession;
  };

  const logout = () => {
    clearStoredAuth();
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        isReady,
        isAuthenticated: Boolean(session?.token),
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
