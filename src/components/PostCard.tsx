import "./PostCard.css";
import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostImageBody } from "./PostImageBody";
import { PostActions } from "./PostActions";

interface PostCardProps {
  post: Post;
  onToggleLike: () => void;
  onDelete?: (() => void) | undefined;
}

export function PostCard({ post, onToggleLike, onDelete }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {post.kind === "image" ? (
        <PostImageBody
          content={post.content}
          imageUrl={post.imageUrl}
          imageAlt={post.imageAlt}
        />
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions likes={post.likes} comments={post.comments} liked={post.likedByMe} onToggleLike={onToggleLike} onDelete={onDelete} />
    </article>
  );
}
