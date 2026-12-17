// PROTOTYPE (Forge, throwaway) — category tiles (photo cards). Each tile opens
// the "quoi" page, which lists the places that have this kind of outing.

import Image from "next/image";
import Link from "next/link";
import { activitiesFor, categories } from "@/lib/mock/data";

export function CategoryTiles() {
  return (
    <section aria-labelledby="quoi" className="flex flex-col gap-6">
      <h2 id="quoi" className="text-title">
        Qu’est-ce que tu veux faire ?
      </h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {categories.map((c) => {
          const n = activitiesFor(c.slug).length;
          return (
            <li key={c.slug}>
              <Link
                href={`/quoi/${c.slug}`}
                className="group relative isolate flex aspect-4/5 w-full flex-col justify-end overflow-hidden rounded-card bg-scrim p-4 text-on-photo sm:p-6"
              >
                <Image
                  src={c.photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 304px, (min-width: 640px) 30vw, 50vw"
                  className="-z-10 object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-b from-scrim/0 from-30% to-scrim/90"
                />
                <span className="font-heading text-title-sm underline-offset-4 group-hover:underline">
                  {c.label}
                </span>
                <span className="text-caption">
                  {c.hint} · {n} sorties
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
