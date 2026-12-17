import { createContext, useContext } from "react";
import type { User } from "../types";

export type AuthState =
  | { status: "loading" | "anon"; user: null }
  | { status: "authed"; user: User };

interface AuthValue {
  state: AuthState;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, displayName: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthValue | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthProvider manquant");
  return auth;
}
