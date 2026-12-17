"use client";

// PROTOTYPE (Forge, throwaway) — activities of a place, filtered by ?quoi=
// (a category or a type). The filter lives in the URL so a link can open the
// place with a type pre-selected, and so the filtered view can be shared.

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ActivityCard } from "@/app/_components/activity-card";
import { type Activity, matchesQuoi, quoiBySlug } from "@/lib/mock/data";

type Option = { slug: string; label: string; count: number };

type Props = {
  lieu: { slug: string; name: string; kind: "region" | "municipality" };
  region: { slug: string; name: string };
  activities: Activity[];
  /** Categories (verbs) present here, as filter chips. */
  options: Option[];
};

const chip =
  "inline-flex min-h-touch items-center gap-2 rounded-full border px-4 transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]";
const chipOff = `${chip} border-border-control bg-surface hover:border-brand`;
const chipOn = `${chip} border-brand bg-brand text-on-brand`;

export function PlaceActivities({ lieu, region, activities, options }: Props) {
  const quoiSlug = useSearchParams().get("quoi");
  const quoi = quoiSlug ? quoiBySlug(quoiSlug) : undefined;
  const list = quoi ? activities.filter((a) => matchesQuoi(a, quoi.slug)) : activities;
  // A type (ski alpin) is finer than the chips (Glisser): show it as its own chip.
  const extra =
    quoi && !options.some((o) => o.slug === quoi.slug)
      ? [{ slug: quoi.slug, label: quoi.label, count: list.length }]
      : [];

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Filtrer par activité">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href={`/ou/${lieu.slug}`}
              replace
              scroll={false}
              aria-current={!quoi ? "true" : undefined}
              className={!quoi ? chipOn : chipOff}
            >
              Tout <span className="text-caption">{activities.length}</span>
            </Link>
          </li>
          {[...extra, ...options].map((o) => {
            const on = quoi?.slug === o.slug;
            return (
              <li key={o.slug}>
                <Link
                  href={`/ou/${lieu.slug}?quoi=${o.slug}`}
                  replace
                  scroll={false}
                  aria-current={on ? "true" : undefined}
                  className={on ? chipOn : chipOff}
                >
                  {o.label} <span className="text-caption">{o.count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p aria-live="polite" className="text-fg-muted">
        {list.length === 0
          ? ""
          : `${list.length} sortie${list.length > 1 ? "s" : ""}${quoi ? ` · ${quoi.label}` : ""}`}
      </p>

      {list.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {list.map((a) => (
            <li key={a.name}>
              <ActivityCard activity={a} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6">
          <p>
            Pas encore de « {quoi?.label} » à {lieu.name}.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {quoi && (
              <li>
                <Link
                  href={`/quoi/${quoi.slug}`}
                  className="font-medium text-brand underline underline-offset-4"
                >
                  Voir les autres lieux pour « {quoi.label} »
                </Link>
              </li>
            )}
            <li>
              <Link
                href={`/ou/${lieu.slug}`}
                className="font-medium text-brand underline underline-offset-4"
              >
                Tout voir à {lieu.name}
              </Link>
            </li>
          </ul>
        </div>
      )}

      {lieu.kind === "municipality" && (
        <p>
          <Link
            href={`/ou/${region.slug}${quoi ? `?quoi=${quoi.slug}` : ""}`}
            className="font-medium text-brand underline underline-offset-4"
          >
            {quoi
              ? `${quoi.label} : voir toute la région ${region.name}`
              : `Voir toute la région ${region.name}`}
          </Link>
        </p>
      )}
    </div>
  );
}
