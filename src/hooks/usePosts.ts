import { useQuery } from "@tanstack/react-query";
import { apiJson } from "../api/client";
import type { Post } from "../types";

export const postsKey = ["posts"] as const;

export function usePosts() {
  return useQuery({
    queryKey: postsKey,
    queryFn: ({ signal }) => apiJson<Post[]>("/posts", { signal }),
  });
}
