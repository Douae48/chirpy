import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      <div className="layout-header">{header}</div>
      <main className="layout-main">{children}</main>
      <aside className="layout-sidebar" aria-label="Suggestions">
        {sidebar}
      </aside>
    </div>
  );
}