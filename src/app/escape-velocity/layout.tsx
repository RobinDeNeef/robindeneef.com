import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `Escape Velocity | ${SITENAME}`,
  description: "Building products in public — revenue, portfolio, and archive.",
  path: "/escape-velocity/",
});

export default function EscapeVelocityLayout({ children }: { children: React.ReactNode }) {
  return children;
}