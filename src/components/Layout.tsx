import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className={sidebar == null ? "layout layout--single" : "layout"}>
      <div className="layout__header">{header}</div>
      <main className="layout__main">{children}</main>
      {sidebar != null && <aside className="layout__sidebar" aria-label="Suggestions">
        {sidebar}
      </aside>}
    </div>
  );
}
