import { Link, useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";

export function ProfilePage() {
  const { username = "" } = useParams();
  const { state } = useAuth();
  const { data, isPending, error } = usePosts();
  const posts = data?.filter((post) => post.author.username === username.toLowerCase()) ?? [];
  const author = posts[0]?.author;
  const likes = posts.reduce((total, post) => total + post.likes, 0);

  return (
    <Layout header={<Header />}>
      <Link to="/feed">Retour au fil</Link>
      <h2>{author?.displayName ?? `@${username}`}</h2>
      {author && <p>@{author.username} · {author.bio}</p>}
      {isPending && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error.message}</p>}
      {data && (
        <>
          <p>{posts.length} publication(s) · {likes} mention(s) J’aime</p>
          <Feed posts={posts} search="" currentUserId={state.user?.id} favoritesOnly={false} />
        </>
      )}
    </Layout>
  );
}
