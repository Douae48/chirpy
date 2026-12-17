import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface SuggestionRowProps {
  user: User;
  followed: boolean;
  onToggleFollow: () => void;
}

export function SuggestionRow({ user, followed, onToggleFollow }: SuggestionRowProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={32} />
      <div className="user-row__meta">
        <Link className="user-row__name" to={`/profile/${encodeURIComponent(user.username)}`}>{user.displayName}</Link>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button type="button" className="btn btn--outline btn--sm" aria-pressed={followed}
        onClick={onToggleFollow}>{followed ? "Suivi" : "Suivre"}</button>
    </li>
  );
}
