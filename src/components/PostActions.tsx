import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
  onDelete: (() => void) | undefined;
}

export function PostActions({ likes, comments, liked, onToggleLike, onDelete }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" className="post-actions__btn" aria-pressed={liked} onClick={onToggleLike}>
        <span aria-hidden="true">{liked ? "♥" : "♡"}</span> J’aime ({likes})
      </button>
      <span className="post-actions__btn">Commentaires ({comments})</span>
      {onDelete && <button type="button" className="btn btn--ghost btn--sm" onClick={onDelete}>Supprimer</button>}
    </footer>
  );
}
