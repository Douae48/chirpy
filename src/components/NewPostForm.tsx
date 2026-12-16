import { useId, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => Promise<void>;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const id = useId();
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass = remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : "";
  const describedBy = error ? `${id}-hint ${id}-error` : `${id}-hint`;

  async function publish() {
    if (pending) return;
    const result = PostSchema.safeParse({ content });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Impossible de publier ce message.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      await onCreate(result.data.content);
      setContent("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Impossible de publier ce message.");
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void publish();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (!event.repeat && content.trim()) void publish();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field id={id} label="Votre message" hint="280 caractères maximum · Ctrl ou Cmd + Entrée pour poster" error={error}>
        <textarea
          id={id}
          rows={3}
          value={content}
          disabled={pending}
          aria-invalid={error !== null}
          aria-describedby={describedBy}
          onChange={(event) => {
            setContent(event.currentTarget.value);
            setError(null);
          }}
          onKeyDown={handleKeyDown}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass}>{remaining} caractères restants</span>
        <button className="btn btn--primary" type="submit" disabled={pending || !content.trim()}>Poster</button>
      </div>
    </form>
  );
}
