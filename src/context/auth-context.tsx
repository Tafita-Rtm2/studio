'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { mockUser } from '@/lib/data';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => void;
  logout: () => void;
  register: (email: string, pass: string) => void;
  updateUser: (data: Partial<User>) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a session
    try {
      const storedUser = localStorage.getItem('user-session');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user session from localStorage', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, pass: string) => {
    // Simulate a login, any non-empty credentials will work
    if (email && pass) {
      const loggedInUser = { ...mockUser, email };
      localStorage.setItem('user-session', JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      router.push('/dashboard');
    }
  };
  
  const register = (email: string, pass: string) => {
    // Simulate a registration
     if (email && pass) {
      const newUser = { ...mockUser, email };
      localStorage.setItem('user-session', JSON.stringify(newUser));
      setUser(newUser);
      router.push('/dashboard');
    }
  };

  const logout = () => {
    localStorage.removeItem('user-session');
    setUser(null);
    router.push('/login');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('user-session', JSON.stringify(updatedUser));
    }
  };

  const value = { user, login, logout, register, loading, updateUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
