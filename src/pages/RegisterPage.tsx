import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate } from "react-router";
import { z } from "zod";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";

const schema = z.object({
  username: z.string().trim().min(3, "Au moins 3 caractères").max(20, "Au plus 20 caractères")
    .regex(/^[a-z0-9_]+$/i, "Lettres, chiffres et _ uniquement"),
  displayName: z.string().trim().min(1, "Nom obligatoire").max(40, "Au plus 40 caractères"),
  password: z.string().min(6, "Au moins 6 caractères"),
});

export function RegisterPage() {
  const { state, register } = useAuth();
  const [values, setValues] = useState({ username: "", displayName: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string[]>>>({});
  const [serverError, setServerError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setServerError("");
    const result = schema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const { username, password, displayName } = result.data;
      await register(username, password, displayName);
    } catch (cause) {
      setServerError(cause instanceof Error ? cause.message : "Inscription impossible");
    } finally {
      setPending(false);
    }
  }

  if (state.status === "loading") return <p role="status">Vérification de la session…</p>;
  if (state.status === "authed") return <Navigate replace to="/feed" />;

  const fields = [
    { key: "username", label: "Identifiant", autoComplete: "username" },
    { key: "displayName", label: "Nom affiché", autoComplete: "nickname" },
    { key: "password", label: "Mot de passe", autoComplete: "new-password" },
  ] as const;

  return (
    <Layout header={<Header />}>
      <h2>Créer un compte</h2>
      <form className="post-form" onSubmit={submit} noValidate>
        {fields.map(({ key, label, autoComplete }) => {
          const id = `register-${key}`;
          const error = errors[key]?.[0] ?? null;
          return (
            <Field key={key} id={id} label={label} error={error}>
              <input id={id} type={key === "password" ? "password" : "text"}
                autoComplete={autoComplete} value={values[key]} aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  setValues((previous) => ({ ...previous, [key]: value }));
                  setErrors((previous) => ({ ...previous, [key]: [] }));
                  setServerError("");
                }} />
            </Field>
          );
        })}
        {serverError && <p role="alert">{serverError}</p>}
        <button className="btn btn--primary" disabled={pending}>S’inscrire</button>
      </form>
      <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
    </Layout>
  );
}
