import type { User } from "../types";
import { SuggestionRow } from "./SuggestionRow";
import "./SuggestionList.css";

interface SuggestionsProps {
  users: User[];
  followedIds: string[];
  onToggleFollow: (id: string) => void;
}

export function Suggestions({ users, followedIds, onToggleFollow }: SuggestionsProps) {
  return (
    <div className="suggestions">
      <h2 className="suggestions__title">Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionRow key={user.id} user={user} followed={followedIds.includes(user.id)}
            onToggleFollow={() => onToggleFollow(user.id)} />
        ))}
      </ul>
    </div>
  );
}
