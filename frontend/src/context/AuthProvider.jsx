import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";
import * as authService from "../services/authService";
import { BACKEND_ENABLED } from "../constants/features";

const TOKEN_KEY = "dch_token";

function readToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function writeToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage unavailable (private mode). The session lasts until reload.
  }
}

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(readToken);
  const [user, setUser] = useState(null);
  // "loading" while a saved token is being checked, then "ready".
  // With the backend off there is nothing to check the token against.
  const [status, setStatus] = useState(() => (BACKEND_ENABLED && readToken() ? "loading" : "ready"));

  useEffect(() => {
    if (!BACKEND_ENABLED || !token || user) return;
    let cancelled = false;
    authService
      .getMe(token)
      .then((data) => !cancelled && setUser(data.user))
      .catch((err) => {
        if (cancelled) return;
        // Forget the token only when the server rejects it (expired, invalid,
        // user gone). If the server is just unreachable, keep it so the
        // session comes back on the next load.
        if (err.status === 401 || err.status === 404) {
          writeToken(null);
          setToken(null);
        }
      })
      .finally(() => !cancelled && setStatus("ready"));
    return () => {
      cancelled = true;
    };
  }, [token, user]);

  const startSession = useCallback((data) => {
    writeToken(data.token);
    setToken(data.token);
    setUser(data.user);
    setStatus("ready");
    return data.user;
  }, []);

  const login = useCallback(
    async (email, password) => startSession(await authService.login(email, password)),
    [startSession]
  );

  const register = useCallback(
    async (name, email, password) => startSession(await authService.register(name, email, password)),
    [startSession]
  );

  const logout = useCallback(() => {
    writeToken(null);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, token, status, isAuthenticated: Boolean(user), login, register, logout }),
    [user, token, status, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
