// PROTOTYPE (Forge, throwaway) — "quoi" page: the intermediate step after
// choosing an activity type (ski alpin) or a category (Glisser). It lists the
// places that have it, each with a few excerpts and a link to the place with
// the type pre-selected (/ou/[lieu]?quoi=…).

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/app/_components/site-header";
import {
  type Activity,
  activitiesFor,
  activityTypes,
  categories,
  municipalityBySlug,
  quoiBySlug,
  regionBySlug,
} from "@/lib/mock/data";

// Prototype: the whole page depends on the URL, so it may block on navigation.
// Production should read params inside <Suspense> (Next 16.5 instant navigations).
export const instant = false;

export function generateStaticParams() {
  return [...categories, ...activityTypes].map((x) => ({ quoi: x.slug }));
}

const EXCERPTS = 2;

export default async function QuoiPage({ params }: PageProps<"/quoi/[quoi]">) {
  const quoi = quoiBySlug((await params).quoi);
  if (!quoi) notFound();
  const list = activitiesFor(quoi.slug);

  // Group by municipality: the "lieux" that have this kind of outing.
  const byTown = new Map<string, Activity[]>();
  for (const a of list) byTown.set(a.municipality, [...(byTown.get(a.municipality) ?? []), a]);
  const lieux = [...byTown.entries()]
    .map(([slug, acts]) => ({ town: municipalityBySlug(slug)!, acts }))
    .toSorted(
      (a, b) =>
        b.acts.length - a.acts.length ||
        a.town.region.localeCompare(b.town.region) ||
        a.town.name.localeCompare(b.town.name, "fr"),
    );
  const regionCount = new Set(list.map((a) => a.region)).size;

  // Siblings: the types of this category (to refine) or of the parent category.
  const siblings = activityTypes.filter(
    (t) => t.category === quoi.category.slug && activitiesFor(t.slug).length > 0,
  );

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-8">
        <nav aria-label="Fil d’Ariane" className="text-caption text-fg-muted">
          <Link href="/" className="underline underline-offset-4">
            Accueil
          </Link>
          {quoi.kind === "type" && (
            <>
              {" › "}
              <Link href={`/quoi/${quoi.category.slug}`} className="underline underline-offset-4">
                {quoi.category.label}
              </Link>
            </>
          )}
        </nav>

        {/* Banner: the category photo, title on a scrim like the home hero. */}
        <div className="relative isolate flex aspect-4/3 flex-col justify-end overflow-hidden rounded-card bg-scrim p-6 text-on-photo sm:aspect-3/1 sm:p-8">
          <Image
            src={quoi.category.photo.src}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 960px, 100vw"
            className="-z-10 object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-scrim/10 to-scrim/80"
          />
          <h1 className="text-display">{quoi.label}</h1>
          <p className="text-lead">
            {lieux.length} lieu{lieux.length > 1 ? "x" : ""} dans {regionCount} région
            {regionCount > 1 ? "s" : ""}, choisis à la main
          </p>
        </div>

        {siblings.length > 1 && (
          <nav aria-label="Préciser l’activité">
            <ul className="flex flex-wrap gap-2">
              {quoi.kind === "type" && (
                <li>
                  <Link
                    href={`/quoi/${quoi.category.slug}`}
                    className="inline-flex min-h-touch items-center rounded-full border border-border-control bg-surface px-4 hover:border-brand"
                  >
                    Tout « {quoi.category.label} »
                  </Link>
                </li>
              )}
              {siblings.map((t) => {
                const on = quoi.slug === t.slug;
                return (
                  <li key={t.slug}>
                    <Link
                      href={`/quoi/${t.slug}`}
                      aria-current={on ? "page" : undefined}
                      className={`inline-flex min-h-touch items-center gap-2 rounded-full border px-4 ${
                        on
                          ? "border-brand bg-brand text-on-brand"
                          : "border-border-control bg-surface hover:border-brand"
                      }`}
                    >
                      {t.label} <span className="text-caption">{activitiesFor(t.slug).length}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {lieux.map(({ town, acts }) => {
            const photo = acts.find((a) => a.feature)?.feature?.photo;
            const more = acts.length - EXCERPTS;
            return (
              <li key={town.slug}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface">
                  {photo && (
                    <div className="relative aspect-3/1 bg-border">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 472px, (min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex flex-col gap-1">
                      <h2 className="text-title-sm">{town.name}</h2>
                      <p className="text-caption text-fg-muted">
                        {regionBySlug(town.region)!.name} · {acts.length} sortie
                        {acts.length > 1 ? "s" : ""}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {acts.slice(0, EXCERPTS).map((a) => (
                        <li key={a.name}>
                          <span className="font-medium">{a.name}</span>
                          <span className="text-fg-muted"> — {a.blurb}</span>
                        </li>
                      ))}
                      {more > 0 && (
                        <li className="text-caption text-fg-muted">
                          et {more} autre{more > 1 ? "s" : ""}
                        </li>
                      )}
                    </ul>
                    <p className="mt-auto pt-2">
                      <Link
                        href={`/ou/${town.slug}?quoi=${quoi.slug}`}
                        className="inline-flex min-h-touch items-center font-medium text-brand underline underline-offset-4"
                      >
                        {quoi.label} à {town.name} →
                      </Link>
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
