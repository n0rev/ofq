// PROTOTYPE (Forge, throwaway) — home page: full-bleed photo hero with the
// question and the single "où/quoi" search, then categories, "Envie de partir ?"
// and the 17 regions. The site name appears once, as the h1. Fake data: lib/mock/data.ts.

import Image from "next/image";
import Link from "next/link";
import { activitiesIn, categories, featured, regions } from "@/lib/mock/data";
import { CategoryTiles } from "./_components/category-tiles";
import { FeaturedRow } from "./_components/featured-row";
import { HomeSearch } from "./_components/home-search";

// Wikimedia Commons, CC0 — flagged "à remplacer" by an OFQ photo of the same place.
const hero = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Panoramic_view_of_Jacques-Cartier_National_Park_from_the_Wolves_peak_%28Les_Loups%29%2C_Quebec%2C_Canada.jpg/3840px-Panoramic_view_of_Jacques-Cartier_National_Park_from_the_Wolves_peak_%28Les_Loups%29%2C_Quebec%2C_Canada.jpg",
  alt: "La vallée de la Jacques-Cartier vue du sommet des Loups : la rivière serpente entre des montagnes couvertes de forêt, sous un ciel d’été.",
  place: "Vallée de la Jacques-Cartier, depuis le sentier Les Loups",
  region: "Capitale-Nationale",
  credit: "Wilfredo Rodríguez",
  license: "CC0",
  source:
    "https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Jacques-Cartier_National_Park_from_the_Wolves_peak_(Les_Loups),_Quebec,_Canada.jpg",
};

export default function Home() {
  return (
    <>
      <HomeSearch
        photo={
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        }
        intro={
          // Text keeps a readable line length; the search below takes the full column.
          <div className="flex max-w-3xl flex-col gap-4">
            <h1 className="text-display sm:text-hero">On fait quoi ?</h1>
            <p className="text-lead">
              Des sorties choisies à la main pour aller prendre l’air entre amis ou en famille,
              partout au Québec, en toute saison.
            </p>
          </div>
        }
        credit={
          <p className="text-caption sm:text-right">
            {hero.place} · {hero.region} · Photo{" "}
            <a href={hero.source} className="underline underline-offset-4">
              {hero.credit}, {hero.license}
            </a>
          </p>
        }
      />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-16 sm:px-8">
        <CategoryTiles />

        <FeaturedRow />

        <section aria-labelledby="regions" className="flex flex-col gap-4">
          <h2 id="regions" className="text-title">
            Toutes les régions
          </h2>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {regions.map((r) => {
              const n = activitiesIn(r.slug).length;
              return (
                <li key={r.slug} className="border-b border-border">
                  <Link
                    href={`/ou/${r.slug}`}
                    className="flex min-h-touch items-center justify-between gap-4 py-2 hover:text-brand"
                  >
                    <span>{r.name}</span>
                    <span className="text-caption text-fg-muted">
                      {n === 0 ? "Bientôt" : `${n} sorties`}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 pb-12 text-caption text-fg-muted sm:px-8">
        <p>Prototype · données fictives · photos de Wikimedia Commons, à remplacer</p>
        <section aria-labelledby="credits" className="flex flex-col gap-2">
          <h2 id="credits" className="font-body text-caption font-medium">
            Crédits photo
          </h2>
          <ul className="flex flex-col gap-1">
            {[
              hero,
              ...categories.map((c) => c.photo),
              ...featured.map((a) => a.feature!.photo),
            ].map((p) => (
              <li key={p.source}>
                {p.place} ({p.region}) :{" "}
                <a href={p.source} className="underline underline-offset-4">
                  {p.credit}, {p.license}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </footer>
    </>
  );
}
