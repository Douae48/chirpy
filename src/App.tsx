import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { Suggestions } from "./components/Suggestions";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post, SortMode } from "./types";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const search = query.trim();
  const visiblePosts = posts
    .filter((post) => post.content.toLowerCase().includes(search.toLowerCase()))
    .toSorted((a, b) => {
      const recent = Date.parse(b.createdAt) - Date.parse(a.createdAt);
      return sortMode === "popular" ? b.likes - a.likes || recent : recent;
    });

  function toggleLike(id: string) {
    setPosts((previous) => previous.map((post) => post.id === id
      ? { ...post, likedByMe: !post.likedByMe, likes: post.likes + (post.likedByMe ? -1 : 1) }
      : post));
  }

  function createPost(content: string) {
    const post: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };
    setPosts((previous) => [post, ...previous]);
  }

  function deletePost(id: string) {
    setPosts((previous) => previous.filter(
      (post) => post.id !== id || post.author.id !== currentUser.id,
    ));
  }

  function toggleFollow(id: string) {
    setFollowedIds((previous) => previous.includes(id)
      ? previous.filter((followedId) => followedId !== id)
      : [...previous, id]);
  }

  return (
    <Layout
      header={<Header followedCount={followedIds.length} />}
      sidebar={
        <Suggestions
          users={users.filter((user) => user.id !== currentUser.id)}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm onCreate={createPost} />
      <FeedToolbar query={query} onQueryChange={setQuery} sortMode={sortMode} onSortChange={setSortMode} />
      <Feed
        posts={visiblePosts}
        search={search}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDelete={deletePost}
      />
    </Layout>
  );
}

export default App;
