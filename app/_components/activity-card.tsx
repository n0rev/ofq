// PROTOTYPE (Forge, throwaway) — activity card for lists (place page).
// Photo 3:2 when we have one; otherwise a text card (no fake photo: principle 2,
// "le vrai lieu"). No link yet: the activity page (fiche) is the next slice.

import Image from "next/image";
import { type Activity, municipalityBySlug, regionBySlug, typeBySlug } from "@/lib/mock/data";

export function ActivityCard({ activity: a }: { activity: Activity }) {
  const photo = a.feature?.photo;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface">
      {photo && (
        <div className="relative aspect-3/2 bg-border">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 304px, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="text-caption text-fg-muted">
          {a.types.map((t) => typeBySlug(t)!.label).join(" · ")}
        </p>
        <h3 className="text-title-sm">{a.name}</h3>
        <p className="text-caption text-fg-muted">
          {municipalityBySlug(a.municipality)!.name} · {regionBySlug(a.region)!.name}
        </p>
        <p className="pt-2">{a.blurb}</p>
      </div>
    </article>
  );
}
