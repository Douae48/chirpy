import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  search: string;
  currentUserId: string;
  onToggleLike: (id: string) => void;
  onDelete: (id: string) => void;
}

export function Feed({ posts, search, currentUserId, onToggleLike, onDelete }: FeedProps) {
  return (
    <section className="feed" aria-label="Fil d’actualité">
      {posts.length === 0 && (
        <p className="feed-empty">
          {search ? `Aucun post ne contient « ${search} ».` : "Aucun post pour l’instant."}
        </p>
      )}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={post.author.id === currentUserId ? () => onDelete(post.id) : undefined}
        />
      ))}
    </section>
  );
}
