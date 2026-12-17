import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { state, login } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from;
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await login(username, password);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Connexion impossible");
    } finally {
      setPending(false);
    }
  }

  if (state.status === "loading") return <p role="status">Vérification de la session…</p>;
  if (state.status === "authed") return <Navigate replace to={from ?? "/feed"} />;

  return (
    <Layout header={<Header />}>
      <h2>Connexion</h2>
      <form className="post-form" onSubmit={submit}>
        <Field id="login-name" label="Identifiant">
          <input id="login-name" autoComplete="username" required value={username}
            onChange={(event) => setUsername(event.currentTarget.value)} />
        </Field>
        <Field id="login-password" label="Mot de passe">
          <input id="login-password" type="password" autoComplete="current-password" required value={password}
            onChange={(event) => setPassword(event.currentTarget.value)} />
        </Field>
        {error && <p role="alert">{error}</p>}
        <button className="btn btn--primary" disabled={pending}>Se connecter</button>
      </form>
      <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
    </Layout>
  );
}
