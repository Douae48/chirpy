import type { Post } from "../types";
import "./PostActions.css";

interface PostActionsProps {
  post: Post;
  canReact: boolean;
  likePending: boolean;
  favoritePending: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
}

export function PostActions({
  post, canReact, likePending, favoritePending, onToggleLike, onToggleFavorite,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" className="post-actions__btn" aria-pressed={post.likedByMe}
        disabled={!canReact || likePending} onClick={onToggleLike}>
        <span aria-hidden="true">{post.likedByMe ? "♥" : "♡"}</span> J’aime ({post.likes})
      </button>
      <button type="button" className="post-actions__btn" aria-pressed={post.favoritedByMe}
        disabled={!canReact || favoritePending} onClick={onToggleFavorite}>
        <span aria-hidden="true">{post.favoritedByMe ? "★" : "☆"}</span> Favori
      </button>
    </footer>
  );
}
