"use client";

import { useEffect, useState } from "react";

export type PageNavItem = { id: string; label: string };

/** Links to the parts of a long page. It stays under the top bar on a computer and marks the part being read. */
export function PageNav({ items }: { items: readonly PageNavItem[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const parts = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const passed = parts.filter((el) => el.getBoundingClientRect().top <= line);
      setCurrent(passed.at(-1)?.id ?? null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className="page-nav" aria-label="On this page">
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={current === i.id ? "location" : undefined}>
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
