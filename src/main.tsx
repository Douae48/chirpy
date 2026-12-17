import { BrowserRouter } from "react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import App from "./App";
import { PostsV1 } from "./exercices/PostsV1";
import "./index.css";

const client = new QueryClient();
const showV1 = new URLSearchParams(window.location.search).get("version") === "1";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      {showV1 ? <BrowserRouter><PostsV1 /></BrowserRouter> : <App />}
      {import.meta.env.DEV && <ReactQueryDevtools />}
    </QueryClientProvider>
  </StrictMode>,
);
