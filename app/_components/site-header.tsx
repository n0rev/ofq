// PROTOTYPE (Forge, throwaway) — header for inner pages. The home page has
// none: its h1 already says "On fait quoi ?" (name shown once per page).

import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-8">
      <Link href="/" className="font-heading text-lead text-brand">
        On fait quoi
      </Link>
    </header>
  );
}
