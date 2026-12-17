// PROTOTYPE (Forge, throwaway) — "où" page: a region or a municipality and its
// activities, filterable by type through ?quoi= (see place-activities.tsx).

import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ActivityCard } from "@/app/_components/activity-card";
import { SiteHeader } from "@/app/_components/site-header";
import { activitiesAt, categories, lieuBySlug, municipalities, regions } from "@/lib/mock/data";
import { PlaceActivities } from "./place-activities";

// Prototype: the whole page depends on the URL, so it may block on navigation.
// Production should read params inside <Suspense> (Next 16.5 instant navigations).
export const instant = false;

export function generateStaticParams() {
  return [...regions, ...municipalities].map((x) => ({ lieu: x.slug }));
}

export default async function LieuPage({ params }: PageProps<"/ou/[lieu]">) {
  const lieu = lieuBySlug((await params).lieu);
  if (!lieu) notFound();
  const list = activitiesAt(lieu);
  const options = categories
    .map((c) => ({
      slug: c.slug,
      label: c.label,
      count: list.filter((a) => a.categories.includes(c.slug)).length,
    }))
    .filter((o) => o.count > 0);
  const towns = new Set(list.map((a) => a.municipality)).size;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-8">
        <div className="flex flex-col gap-2">
          <nav aria-label="Fil d’Ariane" className="text-caption text-fg-muted">
            <Link href="/" className="underline underline-offset-4">
              Accueil
            </Link>
            {lieu.kind === "municipality" && (
              <>
                {" › "}
                <Link href={`/ou/${lieu.region.slug}`} className="underline underline-offset-4">
                  {lieu.region.name}
                </Link>
              </>
            )}
          </nav>
          <h1 className="text-display">{lieu.name}</h1>
          <p className="text-lead text-fg-muted">
            {lieu.kind === "region"
              ? list.length > 0
                ? `Région · ${list.length} sorties choisies dans ${towns} municipalité${towns > 1 ? "s" : ""}`
                : "Région"
              : lieu.region.name}
          </p>
        </div>

        {list.length === 0 ? (
          <div className="flex flex-col gap-2 rounded-card border border-border bg-surface p-6">
            <p>On n’a encore rien choisi ici.</p>
            <p>
              Pour l’instant, nos sélections couvrent{" "}
              <Link
                href="/ou/estrie"
                className="font-medium text-brand underline underline-offset-4"
              >
                l’Estrie
              </Link>
              , la{" "}
              <Link
                href="/ou/capitale-nationale"
                className="font-medium text-brand underline underline-offset-4"
              >
                Capitale-Nationale
              </Link>{" "}
              et les{" "}
              <Link
                href="/ou/laurentides"
                className="font-medium text-brand underline underline-offset-4"
              >
                Laurentides
              </Link>
              .
            </p>
          </div>
        ) : (
          // useSearchParams needs a Suspense boundary; the fallback is the unfiltered list.
          <Suspense
            fallback={
              <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {list.map((a) => (
                  <li key={a.name}>
                    <ActivityCard activity={a} />
                  </li>
                ))}
              </ul>
            }
          >
            <PlaceActivities
              lieu={{ slug: lieu.slug, name: lieu.name, kind: lieu.kind }}
              region={{ slug: lieu.region.slug, name: lieu.region.name }}
              activities={list}
              options={options}
            />
          </Suspense>
        )}
      </main>
    </>
  );
}
