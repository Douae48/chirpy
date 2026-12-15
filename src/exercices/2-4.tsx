import { useState } from "react";
import type { Post } from "../types";

export function SearchablePosts({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const results = posts.filter((post) => post.content.toLowerCase().includes(search));

  return (
    <>
      <label>Rechercher <input value={query} onChange={(event) => setQuery(event.currentTarget.value)} /></label>
      <ul>{results.map((post) => <li key={post.id}>{post.content}</li>)}</ul>
    </>
  );
}
