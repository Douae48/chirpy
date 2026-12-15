export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface PostBase {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
  likedByMe: boolean;
}

interface TextPost extends PostBase {
  kind: "text";
}

interface ImagePost extends PostBase {
  kind: "image";
  imageUrl: string;
  imageAlt: string;
}

export type Post = TextPost | ImagePost;

export type SortMode = "recent" | "popular";
