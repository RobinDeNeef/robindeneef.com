"use client";

import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/blog/", label: "Writing" },
  { href: "/about/", label: "About" },
  { href: "/work-with-me/", label: "Work with me" },
];

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-current={path === "/" ? "page" : undefined}>
        Robin De Neef
      </a>
      <nav aria-label="Primary">
        {LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={href === "/work-with-me/" ? "nav-work" : undefined}
            aria-current={path === href ? "page" : path.startsWith(href) ? "true" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
