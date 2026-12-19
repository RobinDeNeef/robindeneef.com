"use client";

import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/blog/", label: "Articles" },
  { href: "/about/", label: "About" },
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
            aria-current={path === href ? "page" : path.startsWith(href) ? "true" : undefined}
          >
            {label}
          </a>
        ))}
        <a className="nav-work" href="/#work">Work with me</a>
      </nav>
    </header>
  );
}
