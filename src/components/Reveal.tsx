"use client";

import { useEffect, useRef } from "react";

let observer: IntersectionObserver | null = null;

/** One observer for the whole page. It writes to the DOM, so nothing re-renders. */
function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  return observer;
}

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({
  children,
  index = 0,
  className,
}: {
  children: React.ReactNode;
  /** Position in a group; later items start slightly later. */
  index?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    getObserver().observe(element);
    return () => getObserver().unobserve(element);
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={{ "--i": index } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
