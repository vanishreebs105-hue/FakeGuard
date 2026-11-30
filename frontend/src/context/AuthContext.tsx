import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
import {
  getToken,
  getUser,
  clearAuth,
} from "../lib/auth";
import type {AuthUser} from "../lib/auth";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => void;
  refresh: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const syncFromStorage = () => {
    const token = getToken();
    const cachedUser = getUser();
    if (token && cachedUser) {
      setUser(cachedUser);
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    syncFromStorage();
    setIsLoading(false);

    // Listen for storage changes (in case another tab logs in/out)
    const onStorage = () => syncFromStorage();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  const refresh = () => syncFromStorage();

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        logout,
        refresh,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}