// Temporary page: a specimen of the design tokens, to be replaced by the real
// home page (Forge prototype, then Artisan). See docs/design/tokens.md.

const colors = [
  { name: "bg", className: "bg-bg" },
  { name: "surface", className: "bg-surface" },
  { name: "fg", className: "bg-fg" },
  { name: "fg-muted", className: "bg-fg-muted" },
  { name: "brand", className: "bg-brand" },
  { name: "border", className: "bg-border" },
  { name: "border-control", className: "bg-border-control" },
];

const typeScale = [
  { name: "display", className: "font-heading text-display" },
  { name: "title", className: "font-heading text-title" },
  { name: "title-sm", className: "font-heading text-title-sm" },
  { name: "lead", className: "text-lead" },
  { name: "body", className: "text-body" },
  { name: "caption", className: "text-caption text-fg-muted" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-8">
      <header className="flex flex-col gap-2">
        <p className="text-caption text-fg-muted">Aperçu des tokens · page temporaire</p>
        <h1 className="text-display">On fait quoi ?</h1>
      </header>

      <section aria-labelledby="exemple" className="flex flex-col gap-4">
        <h2 id="exemple" className="text-title-sm">
          Exemple de fiche
        </h2>
        <article className="overflow-hidden rounded-card border border-border bg-surface">
          <div className="aspect-[3/2] bg-border" aria-hidden="true" />
          <div className="flex flex-col gap-4 p-6">
            <div className="flex flex-col gap-1">
              <h3 className="text-title-sm">Sentier des Érables</h3>
              <p className="text-caption text-fg-muted">Magog · Estrie</p>
            </div>
            <p className="text-caption">4 km · 1 h 30 · Facile · Gratuit · Matin, après-midi</p>
            <p>
              <span className="font-medium text-brand">Pourquoi on l’aime : </span>
              une boucle tranquille sous les érables. L’hiver, sors les raquettes : le sentier est
              damé.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex min-h-touch items-center rounded-control bg-brand px-6 font-medium text-on-brand transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] hover:bg-brand-hover"
              >
                Itinéraire
              </button>
              <button
                type="button"
                className="inline-flex min-h-touch items-center rounded-control border border-border-control px-6 font-medium text-fg"
              >
                Envoyer à un ami
              </button>
            </div>
          </div>
        </article>
      </section>

      <section aria-labelledby="couleurs" className="flex flex-col gap-4">
        <h2 id="couleurs" className="text-title-sm">
          Couleurs
        </h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colors.map((c) => (
            <li key={c.name} className="flex flex-col gap-2">
              <span className={`h-12 rounded-control border border-border ${c.className}`} />
              <code className="text-caption text-fg-muted">{c.name}</code>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="typo" className="flex flex-col gap-4">
        <h2 id="typo" className="text-title-sm">
          Typographie
        </h2>
        <ul className="flex flex-col gap-4">
          {typeScale.map((t) => (
            <li key={t.name} className="flex flex-col">
              <code className="text-caption text-fg-muted">{t.name}</code>
              <span className={t.className}>Une marche en forêt</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
