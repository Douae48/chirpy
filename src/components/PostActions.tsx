interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button">J’aime ({likes})</button>
      <button type="button">Commentaires ({comments})</button>
    </footer>
  );
}