import { useEffect, useState } from "react";
import { apiJson } from "../api/client";
import { PostBody } from "../components/PostBody";
import { PostHeader } from "../components/PostHeader";
import "../components/PostCard.css";
import type { Post } from "../types";

function usePostsV1() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    apiJson<Post[]>("/posts", { signal })
      .then((data) => { if (!signal.aborted) setPosts(data); })
      .catch((cause: unknown) => {
        if (!signal.aborted) setError(cause instanceof Error ? cause : new Error("Chargement impossible"));
      })
      .finally(() => { if (!signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  return { posts, loading, error };
}

export function PostsV1() {
  const { posts, loading, error } = usePostsV1();
  return (
    <main className="layout__main">
      <h1>Chirpy · useEffect</h1>
      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error.message}</p>}
      {posts.map((post) => (
        <article className="post-card" key={post.id}>
          <PostHeader author={post.author} createdAt={post.createdAt} />
          <PostBody content={post.content} />
        </article>
      ))}
    </main>
  );
}
