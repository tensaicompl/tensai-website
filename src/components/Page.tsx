import { ViewTransition } from "react";

/** Wraps the content of every route so navigations crossfade smoothly. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main">{children}</main>
    </ViewTransition>
  );
}
