import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const lina: User = {
  id: "u-3",
  username: "lina",
  displayName: "Lina Amrani",
  avatarUrl: "",
  bio: "Étudiante en développement web.",
};

export const users: User[] = [alice, bob, lina];
export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "image",
    author: lina,
    content: "J'ai créé mon premier composant avec des props typées.",
    imageUrl: "/images/chirpy.png",
    imageAlt: "Illustration de React et Vite",
    createdAt: "2026-12-14T09:20:00Z",
    likes: 12,
    comments: 2,
    likedByMe: false,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Avec children, je peux réutiliser le même panneau pour plusieurs contenus.",
    createdAt: "2026-12-14T09:30:00Z",
    likes: 9,
    comments: 1,
    likedByMe: false,
  },
  {
    id: "p-5",
    kind: "text",
    author: bob,
    content: "Pensez à utiliser l'identifiant du post comme clé dans la liste.",
    createdAt: "2026-12-14T09:40:00Z",
    likes: 5,
    comments: 0,
    likedByMe: false,
  },
];
