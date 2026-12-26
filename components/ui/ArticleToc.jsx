"use client";

import { useEffect, useMemo, useState } from "react";

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ArticleToc({ variant = "desktop" }) {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const content = document.querySelector("[data-article-content]");
    if (!content) return;

    const elements = Array.from(content.querySelectorAll("h2, h3"));
    const usedIds = new Set();

    const items = elements.map((heading) => {
      if (heading.id && !usedIds.has(heading.id)) {
        usedIds.add(heading.id);
        return {
          id: heading.id,
          text: heading.textContent || "",
          level: Number(heading.tagName.slice(1)),
          element: heading,
        };
      }

      const baseId =
        slugify(heading.textContent || "") || "section";
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }

      usedIds.add(id);
      heading.id = id;
      return {
        id,
        text: heading.textContent || "",
        level: Number(heading.tagName.slice(1)),
        element: heading,
      };
    });

    setHeadings(items);
    setActiveId(items[0]?.id || "");
    if (!items.length) return;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.target);
          else visible.delete(entry.target.id);
        });

        if (visible.size) {
          const next = Array.from(visible.values()).sort(
            (a, b) =>
              a.getBoundingClientRect().top -
              b.getBoundingClientRect().top,
          )[0];
          setActiveId(next.id);
        }
      },
      { rootMargin: "-12% 0px -68% 0px", threshold: 0 },
    );

    items.forEach((item) => observer.observe(item.element));
    return () => observer.disconnect();
  }, []);

  const activeIndex = useMemo(
    () => headings.findIndex((heading) => heading.id === activeId),
    [activeId, headings],
  );
  const progress =
    headings.length <= 1
      ? activeId
        ? 100
        : 0
      : Math.max(0, (Math.max(activeIndex, 0) / (headings.length - 1)) * 100);

  const navigateTo = (id) => {
    const heading = document.getElementById(id);
    if (!heading) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    heading.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
    setMobileOpen(false);
  };

  if (!headings.length) return null;

  const links = (
    <nav aria-label="On this page">
      <ol className="relative space-y-1.5 border-l border-white/10 pl-4">
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "pl-3" : ""}>
            <button
              type="button"
              onClick={() => navigateTo(heading.id)}
              aria-current={activeId === heading.id ? "location" : undefined}
              className={`block w-full text-left text-sm leading-5 transition-colors ${
                activeId === heading.id
                  ? "text-accent"
                  : "text-white/45 hover:text-white/75"
              }`}
            >
              {heading.text}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );

  if (variant === "mobile") {
    return (
      <div className="mb-8 xl:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-article-toc"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-white/60"
        >
          ON THIS PAGE
          <span aria-hidden="true">{mobileOpen ? "−" : "+"}</span>
        </button>
        {mobileOpen && (
          <div
            id="mobile-article-toc"
            className="mt-4 border-l border-white/10 pl-1"
          >
            {links}
          </div>
        )}
      </div>
    );
  }

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-8 w-[220px]">
        <p className="mb-5 text-xs font-medium tracking-[0.2em] text-white/45">
          ON THIS PAGE
        </p>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[-17px] top-0 w-px bg-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute left-[-17px] top-0 w-px bg-accent transition-[height] duration-300"
            style={{ height: `${progress}%` }}
          />
          {links}
        </div>
      </div>
    </aside>
  );
}
