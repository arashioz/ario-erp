'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type MarketerSession = {
  _id: string;
  name: string;
  phone: string;
  isActive?: boolean;
};

type MarketerAuthContextType = {
  marketer: MarketerSession | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (phone: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const MarketerAuthContext = createContext<MarketerAuthContextType | undefined>(undefined);
const STORAGE_KEY = 'marketer_auth';

export function MarketerAuthProvider({ children }: { children: ReactNode }) {
  const [marketer, setMarketer] = useState<MarketerSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMarketer(JSON.parse(raw));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setLoading(false);
  }, []);

  const login = async (phone: string, password: string) => {
    try {
      const res = await fetch('/api/marketers/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.error || 'شماره یا رمز عبور نادرست است');
      }
      const session: MarketerSession = {
        _id: data._id,
        name: data.name,
        phone: data.phone,
        isActive: data.isActive,
      };
      setMarketer(session);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      return true;
    } catch (e) {
      throw e instanceof Error ? e : new Error('خطا در ورود');
    }
  };

  const logout = () => {
    setMarketer(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <MarketerAuthContext.Provider
      value={{
        marketer,
        isAuthenticated: !!marketer,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </MarketerAuthContext.Provider>
  );
}

export function useMarketerAuth() {
  const ctx = useContext(MarketerAuthContext);
  if (!ctx) {
    return {
      marketer: null,
      isAuthenticated: false,
      loading: false,
      login: async () => {
        throw new Error('Provider بازاریاب در دسترس نیست');
      },
      logout: () => {},
    } satisfies MarketerAuthContextType;
  }
  return ctx;
}
