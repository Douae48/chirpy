import { PostBody } from "./PostBody";

interface PostImageBodyProps {
  content: string;
  imageUrl: string;
  imageAlt: string;
}

export function PostImageBody({
  content,
  imageUrl,
  imageAlt,
}: PostImageBodyProps) {
  return (
    <div className="post-image-body">
      <PostBody content={content} />
      <img src={imageUrl} alt={imageAlt} />
    </div>
  );
}