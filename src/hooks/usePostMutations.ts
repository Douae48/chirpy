import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import { postsKey } from "./usePosts";

function usePostMutation<T>(mutationFn: (input: T) => Promise<Response>) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => client.invalidateQueries({ queryKey: postsKey }),
  });
}

function postPath(id: string) {
  return `/posts/${encodeURIComponent(id)}`;
}

export function useCreatePost() {
  return usePostMutation((content: string) =>
    apiFetch("/posts", { method: "POST", body: JSON.stringify({ content }) }));
}

export function useToggleLike() {
  return usePostMutation((id: string) =>
    apiFetch(`${postPath(id)}/like`, { method: "POST" }));
}

export function useToggleFavorite() {
  return usePostMutation((id: string) =>
    apiFetch(`${postPath(id)}/favorite`, { method: "POST" }));
}

export function useDeletePost() {
  return usePostMutation((id: string) =>
    apiFetch(postPath(id), { method: "DELETE" }));
}

export function useEditPost() {
  return usePostMutation(({ id, content }: { id: string; content: string }) =>
    apiFetch(postPath(id), { method: "PATCH", body: JSON.stringify({ content }) }));
}
