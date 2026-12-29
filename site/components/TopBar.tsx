"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/Mark";
import { LAB_NAME, MAIN_SITE_URL, NAV, SUITE_LINKS } from "@/lib/site";

export function TopBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const onSuite = SUITE_LINKS.some((s) => s.href === pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // The open menu covers the page on a phone, so the page behind it holds still and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="topbar on-ink">
      <div className="topbar-inner">
        <Link href="/" className="wordmark">
          <Wordmark />
        </Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className="site-nav" data-open={open ? "true" : "false"} aria-label="Site">
          <ul className="nav-links">
            <li>
              <Link href="/#suites" data-current={onSuite ? "true" : undefined} onClick={() => setOpen(false)}>
                Suites
              </Link>
            </li>
            {NAV.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={current ? "page" : undefined} data-current={current ? "true" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="nav-actions">
            <a href={MAIN_SITE_URL} className="btn btn-line">
              {LAB_NAME}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
