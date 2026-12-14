import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-header">
      <Avatar user={author} />
      <div>
        <strong>{author.displayName}</strong>
        <span> @{author.username}</span>
      </div>
      <time dateTime={createdAt}>{formatRelativeTime(createdAt)}</time>
    </header>
  );
}