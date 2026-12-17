import { Link } from "react-router";
import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-card__header">
      <Avatar user={author} />
      <div className="post-card__meta">
        <Link className="post-card__name" to={`/profile/${encodeURIComponent(author.username)}`}>{author.displayName}</Link>
        <span className="post-card__sub"> @{author.username}</span>
      </div>
      <time className="post-card__sub" dateTime={createdAt}>{formatRelativeTime(createdAt)}</time>
    </header>
  );
}
