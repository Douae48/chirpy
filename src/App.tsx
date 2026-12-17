import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiJson, TOKEN_KEY } from "./api/client";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { Suggestions } from "./components/Suggestions";
import { useCreatePost } from "./hooks/usePostMutations";
import { usePosts } from "./hooks/usePosts";
import type { SortMode, User } from "./types";

function App() {
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const { data: users = [], error: usersError } = useQuery({
    queryKey: ["users"],
    queryFn: ({ signal }) => apiJson<User[]>("/users", { signal }),
  });
  const hasSession = Boolean(localStorage.getItem(TOKEN_KEY));
  const { data: currentUser, error: sessionError } = useQuery({
    queryKey: ["currentUser"],
    queryFn: ({ signal }) => apiJson<User>("/auth/me", { signal }),
    enabled: hasSession,
    retry: false,
  });
  const createPost = useCreatePost();
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const search = query.trim();
  const visiblePosts = posts
    .filter((post) => post.content.toLowerCase().includes(search.toLowerCase())
      && (sortMode !== "favorites" || post.favoritedByMe))
    .toSorted((a, b) => {
      const recent = Date.parse(b.createdAt) - Date.parse(a.createdAt);
      return sortMode === "popular" ? b.likes - a.likes || recent : recent;
    });

  function toggleFollow(id: string) {
    setFollowedIds((previous) => previous.includes(id)
      ? previous.filter((followedId) => followedId !== id)
      : [...previous, id]);
  }

  return (
    <Layout
      header={<Header followedCount={followedIds.length} />}
      sidebar={
        usersError ? <p role="alert">{usersError.message}</p> : (
          <Suggestions
            users={users.filter((user) => user.id !== currentUser?.id)}
            followedIds={followedIds}
            onToggleFollow={toggleFollow}
          />
        )
      }
    >
      {!hasSession && <p>La connexion sera disponible à la prochaine étape.</p>}
      {sessionError && <p role="alert">Session : {sessionError.message}</p>}
      {currentUser && <NewPostForm onCreate={async (content) => { await createPost.mutateAsync(content); }} />}
      <FeedToolbar query={query} onQueryChange={setQuery} sortMode={sortMode} onSortChange={setSortMode} />
      {isPending && <p role="status">Chargement…</p>}
      {error && (
        <div role="alert">
          <p>{error.message}</p>
          <button className="btn btn--outline" type="button" onClick={() => void refetch()}>Réessayer</button>
        </div>
      )}
      {!isPending && (!error || posts.length > 0) && (
        <Feed posts={visiblePosts} search={search} currentUserId={currentUser?.id} favoritesOnly={sortMode === "favorites"} />
      )}
    </Layout>
  );
}

export default App;
