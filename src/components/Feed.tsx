import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  search: string;
  currentUserId: string | undefined;
  favoritesOnly: boolean;
}

export function Feed({ posts, search, currentUserId, favoritesOnly }: FeedProps) {
  const emptyMessage = search
    ? `Aucun post ne contient « ${search} ».`
    : favoritesOnly ? "Aucun favori pour l’instant." : "Aucun post pour l’instant.";

  return (
    <section className="feed" aria-label="Fil d’actualité">
      {posts.length === 0 && <p className="feed-empty">{emptyMessage}</p>}
      {posts.map((post) => <PostCard key={post.id} post={post} currentUserId={currentUserId} />)}
    </section>
  );
}
