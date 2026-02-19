import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEYS = {
  user: "nf_user",
  token: "nf_token"
};

function safeJsonParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function createFakeToken(email) {
  // Frontend-only auth: this is just a stand-in token for route protection.
  // It is NOT secure and should be replaced with real backend auth in production.
  const payload = {
    sub: email,
    iat: Date.now()
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedUser = safeJsonParse(localStorage.getItem(STORAGE_KEYS.user));
    const storedToken = localStorage.getItem(STORAGE_KEYS.token);
    if (storedUser && storedToken) {
      setUser(storedUser);
      setToken(storedToken);
    }
  }, []);

  const signup = useCallback(async ({ email, password }) => {
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const normalizedPassword = String(password ?? "").trim();

    if (!normalizedEmail || !normalizedPassword) {
      throw new Error("Email and password are required.");
    }
    if (normalizedPassword.length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }

    const existing = safeJsonParse(localStorage.getItem(STORAGE_KEYS.user));
    if (existing?.email === normalizedEmail) {
      throw new Error("An account with this email already exists.");
    }

    const newUser = { email: normalizedEmail, password: normalizedPassword };
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(newUser));
    return true;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const normalizedPassword = String(password ?? "").trim();

    const storedUser = safeJsonParse(localStorage.getItem(STORAGE_KEYS.user));
    if (!storedUser) throw new Error("No account found. Please sign up.");

    if (
      storedUser.email !== normalizedEmail ||
      storedUser.password !== normalizedPassword
    ) {
      throw new Error("Invalid email or password.");
    }

    const nextToken = createFakeToken(normalizedEmail);
    localStorage.setItem(STORAGE_KEYS.token, nextToken);
    setUser({ email: normalizedEmail });
    setToken(nextToken);
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.token);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      signup,
      login,
      logout
    }),
    [user, token, signup, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

