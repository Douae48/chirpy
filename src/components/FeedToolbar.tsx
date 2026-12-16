import type { SortMode } from "../types";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  sortMode: SortMode;
  onQueryChange: (query: string) => void;
  onSortChange: (mode: SortMode) => void;
}

export function FeedToolbar({ query, sortMode, onQueryChange, onSortChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label className="sr-only" htmlFor="feed-search">Rechercher des posts</label>
      <input id="feed-search" type="search" placeholder="Rechercher des posts" value={query}
        onChange={(event) => onQueryChange(event.currentTarget.value)} />
      <div className="segmented" role="group" aria-label="Trier le fil">
        <button type="button" className="segmented__btn" aria-pressed={sortMode === "recent"}
          onClick={() => onSortChange("recent")}>Récents</button>
        <button type="button" className="segmented__btn" aria-pressed={sortMode === "popular"}
          onClick={() => onSortChange("popular")}>Populaires</button>
        <button type="button" className="segmented__btn" aria-pressed={sortMode === "favorites"}
          onClick={() => onSortChange("favorites")}>Favoris</button>
      </div>
    </div>
  );
}
