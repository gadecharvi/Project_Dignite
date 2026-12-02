import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';

export interface AdminUser {
  email: string;
  name: string;
  role: 'admin';
  mode: 'firebase' | 'passcode';
}

interface AuthContextValue {
  adminUser: AdminUser | null;
  loading: boolean;
  passcodeConfigured: boolean;
  usingEnvPasscode: boolean;
  authError: string | null;
  getAuthToken: () => Promise<string | null>;
  signInWithGoogle: () => Promise<void>;
  signInWithPasscode: (passcode: string) => Promise<void>;
  setupFirstPasscode: (passcode: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [passcodeToken, setPasscodeToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [passcodeConfigured, setPasscodeConfigured] = useState(true);
  const [usingEnvPasscode, setUsingEnvPasscode] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth/status');
      if (res.ok) {
        const data = await res.json();
        setPasscodeConfigured(Boolean(data.passcodeConfigured));
        setUsingEnvPasscode(Boolean(data.usingEnvPasscode));
      }
    } catch {
      // ignore transient network check
    }
  }, []);

  useEffect(() => {
    refreshStatus();
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const idToken = await user.getIdToken();
          const res = await fetch('/api/admin/auth/firebase-verify', {
            method: 'POST',
            headers: { Authorization: `Bearer ${idToken}` },
          });
          if (res.ok) {
            const data = await res.json();
            setAdminUser({
              email: data.user.email,
              name: data.user.name,
              role: 'admin',
              mode: 'firebase',
            });
            setAuthError(null);
          } else {
            const errData = await res.json().catch(() => ({}));
            setAuthError(errData.error || 'This Google account does not have admin access.');
            setAdminUser(null);
          }
        } catch {
          setAuthError('Unable to verify Google sign-in right now.');
          setAdminUser(null);
        }
      } else {
        setAdminUser((prev) => (prev?.mode === 'passcode' ? prev : null));
      }
      setLoading(false);
    });
    return () => unsub();
  }, [refreshStatus]);

  const getAuthToken = useCallback(async (): Promise<string | null> => {
    if (passcodeToken) return passcodeToken;
    if (firebaseUser) return firebaseUser.getIdToken();
    return null;
  }, [passcodeToken, firebaseUser]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google sign-in was cancelled.';
      setAuthError(message);
    }
  }, []);

  const signInWithPasscode = useCallback(async (passcode: string) => {
    setAuthError(null);
    const res = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'Incorrect passcode.');
    }
    setPasscodeToken(data.token);
    setAdminUser({
      email: data.user.email,
      name: data.user.name,
      role: 'admin',
      mode: 'passcode',
    });
  }, []);

  const setupFirstPasscode = useCallback(
    async (passcode: string) => {
      setAuthError(null);
      const res = await fetch('/api/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to set up admin passcode.');
      }
      setPasscodeToken(data.token);
      setPasscodeConfigured(true);
      setAdminUser({
        email: data.user.email,
        name: data.user.name,
        role: 'admin',
        mode: 'passcode',
      });
    },
    []
  );

  const logout = useCallback(async () => {
    setPasscodeToken(null);
    setAdminUser(null);
    setAuthError(null);
    if (auth.currentUser) {
      await signOut(auth);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        adminUser,
        loading,
        passcodeConfigured,
        usingEnvPasscode,
        authError,
        getAuthToken,
        signInWithGoogle,
        signInWithPasscode,
        setupFirstPasscode,
        logout,
        refreshStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAdminAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AuthProvider');
  }
  return ctx;
}
