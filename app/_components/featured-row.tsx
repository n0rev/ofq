// PROTOTYPE (Forge, throwaway) — "Envie de partir ?" row: hand-picked outings
// as photo cards (photo 3:2, name, place, why we like it, by season). Each card
// opens the page of its place (/ou/[municipalité]).
// Also a first take on the result card (direction.md, P1 "Carte de résultat").
// Mobile: horizontal row with scroll snap, the next card peeking. From sm: grid.

import Image from "next/image";
import Link from "next/link";
import { categoryBySlug, featured, municipalityBySlug, regionBySlug } from "@/lib/mock/data";

export function FeaturedRow() {
  return (
    <section aria-labelledby="partir" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 id="partir" className="text-title">
          Envie de partir ?
        </h2>
        <p className="text-lead text-fg-muted">
          Quatre sorties qu’on aime, choisies à la main. Il y en a pour toutes les saisons.
        </p>
      </div>

      <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
        {featured.map((a) => {
          const f = a.feature!;
          const region = regionBySlug(a.region)!;
          return (
            <li key={a.name} className="w-[85%] shrink-0 snap-start sm:w-auto">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface">
                <div className="relative aspect-3/2 bg-border">
                  <Image
                    src={f.photo.src}
                    alt={f.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 472px, (min-width: 640px) 45vw, 85vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-caption text-fg-muted">
                      {a.categories.map((c) => categoryBySlug(c)!.label).join(" · ")}
                    </p>
                    <h3 className="text-title-sm">
                      {/* The whole card is clickable through this link's ::after. */}
                      <Link
                        href={`/ou/${a.municipality}`}
                        className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
                      >
                        {a.name}
                      </Link>
                    </h3>
                    <p className="text-caption text-fg-muted">
                      {municipalityBySlug(a.municipality)!.name} · {region.name}
                    </p>
                  </div>
                  <p>
                    <span className="font-medium text-brand">Pourquoi on l’aime : </span>
                    {f.why}
                  </p>
                  <p className="mt-auto border-t border-border pt-4 text-caption text-fg-muted">
                    <span className="font-medium text-fg">Selon la saison : </span>
                    {f.season}
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
