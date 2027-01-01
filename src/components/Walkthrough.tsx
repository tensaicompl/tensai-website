"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

export interface Step {
  title: React.ReactNode;
  body: React.ReactNode;
  /** The animation for this step. */
  demo: React.ReactNode;
}

/**
 * Steps on the left, one animation on the right that stays in place and
 * changes with the step in the middle of the screen. On small screens each
 * step carries its own animation instead.
 */
export function Walkthrough({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      // A line across the middle of the screen.
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="walkthrough grid md:grid-cols-[4fr_8fr] md:gap-12">
      <ol ref={list} className="grid gap-14 md:block">
        {steps.map((step, i) => (
          <li
            key={i}
            className="walkthrough-step flex flex-col justify-center"
          >
            <Reveal className="mb-6 md:hidden">{step.demo}</Reveal>
            <h3 className="text-lg">{step.title}</h3>
            <div className="mt-2 text-ink-2">{step.body}</div>
          </li>
        ))}
      </ol>
      <div className="hidden md:block">
        <div className="walkthrough-stage" aria-hidden="true">
          {steps.map((step, i) => (
            <div key={i} data-active={i === active} className="walkthrough-scene">
              {step.demo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
