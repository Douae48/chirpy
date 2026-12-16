import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useDeletePost, useEditPost, useToggleFavorite, useToggleLike } from "../hooks/usePostMutations";
import { PostSchema } from "../schemas/post";
import type { Post } from "../types";
import { Field } from "./Field";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  currentUserId: string | undefined;
}

export function PostCard({ post, currentUserId }: PostCardProps) {
  const editId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const like = useToggleLike();
  const favorite = useToggleFavorite();
  const remove = useDeletePost();
  const edit = useEditPost();
  const isOwner = post.author.id === currentUserId;
  const editError = validationError ?? edit.error?.message;
  const actionError = like.error ?? favorite.error ?? remove.error;

  function startEditing() {
    edit.reset();
    setValidationError(null);
    setDraft(post.content);
  }

  function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft === null || edit.isPending) return;
    const parsed = PostSchema.safeParse({ content: draft });
    if (!parsed.success) {
      setValidationError(parsed.error.issues[0]?.message ?? "Message invalide");
      return;
    }
    edit.mutate({ id: post.id, content: parsed.data.content }, {
      onSuccess: () => setDraft(null),
    });
  }

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {draft === null ? <PostBody content={post.content} /> : (
        <form className="post-edit" onSubmit={saveEdit} noValidate>
          <Field id={editId} label="Modifier le message" error={editError ?? null}>
            <textarea
              id={editId}
              value={draft}
              disabled={edit.isPending}
              aria-invalid={Boolean(editError)}
              aria-describedby={editError ? `${editId}-error` : undefined}
              onChange={(event) => {
                setDraft(event.currentTarget.value);
                setValidationError(null);
                edit.reset();
              }}
              autoFocus
            />
          </Field>
          <button type="submit" className="btn btn--primary" disabled={edit.isPending}>Enregistrer</button>
          <button type="button" className="btn btn--ghost" disabled={edit.isPending}
            onClick={() => setDraft(null)}>Annuler</button>
        </form>
      )}
      <PostActions
        post={post}
        canReact={Boolean(currentUserId)}
        likePending={like.isPending}
        favoritePending={favorite.isPending}
        onToggleLike={() => like.mutate(post.id)}
        onToggleFavorite={() => favorite.mutate(post.id)}
      />
      {isOwner && draft === null && (
        <div className="post-actions">
          <button className="btn btn--ghost btn--sm" type="button" onClick={startEditing}
            disabled={remove.isPending}>Modifier</button>
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => remove.mutate(post.id)}
            disabled={remove.isPending}>Supprimer</button>
        </div>
      )}
      {actionError && <p role="alert">{actionError.message}</p>}
    </article>
  );
}
