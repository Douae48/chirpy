import type { User } from "../types";
import { Avatar } from "./Avatar";

interface SuggestionRowProps {
  user: User;
}

export function SuggestionRow({ user }: SuggestionRowProps) {
  return (
    <li className="suggestion-row">
      <Avatar user={user} size={32} />
      <div>
        <strong>{user.displayName}</strong>
        <span> @{user.username}</span>
      </div>
      <button type="button">Suivre</button>
    </li>
  );
}