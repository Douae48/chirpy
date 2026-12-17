import { useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiJson, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthState } from "./AuthContext";

type Action = { type: "login"; user: User } | { type: "logout" };

function reducer(_state: AuthState, action: Action): AuthState {
  return action.type === "login"
    ? { status: "authed", user: action.user }
    : { status: "anon", user: null };
}

function initialState(): AuthState {
  return { status: localStorage.getItem(TOKEN_KEY) ? "loading" : "anon", user: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const cache = useQueryClient();

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;

    void apiJson<User>("/auth/me", { signal: controller.signal })
      .then((user) => {
        if (!controller.signal.aborted && localStorage.getItem(TOKEN_KEY) === token) {
          dispatch({ type: "login", user });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted && localStorage.getItem(TOKEN_KEY) === token) {
          localStorage.removeItem(TOKEN_KEY);
          cache.clear();
          dispatch({ type: "logout" });
        }
      });

    return () => controller.abort();
  }, [cache]);

  async function authenticate(path: string, body: object) {
    const session = await apiJson<{ token: string; user: User }>(path, {
      method: "POST",
      body: JSON.stringify(body),
    });
    localStorage.setItem(TOKEN_KEY, session.token);
    cache.clear();
    dispatch({ type: "login", user: session.user });
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    cache.clear();
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider value={{
      state,
      login: (username, password) => authenticate("/auth/login", { username, password }),
      register: (username, password, displayName) =>
        authenticate("/auth/register", { username, password, displayName }),
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
