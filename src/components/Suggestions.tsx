import type { User } from "../types";
import { SuggestionRow } from "./SuggestionRow";

interface SuggestionsProps {
  users: User[];
}

export function Suggestions({ users }: SuggestionsProps) {
  return (
    <div className="suggestions">
      <h2>Qui suivre</h2>
      <ul>
        {users.map((user) => (
          <SuggestionRow key={user.id} user={user} />
        ))}
      </ul>
    </div>
  );
}