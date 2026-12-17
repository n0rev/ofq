"use client";

// PROTOTYPE (Forge, throwaway) — home hero with the single "où/quoi" search.
// Choosing a place opens /ou/[lieu]; choosing an activity opens /quoi/[quoi].
// The combobox follows the ARIA 1.2 combobox pattern (list autocomplete, grouped).
// Palette should review it before production (direction.md, step 6).
// Options are reached with the arrow keys on the input (aria-activedescendant):
// they need no key handlers, and <select>/<datalist> cannot be styled or grouped.
/* oxlint-disable jsx-a11y/prefer-tag-over-role, jsx-a11y/no-noninteractive-element-to-interactive-role, jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus */

import { useRouter } from "next/navigation";
import { type ReactNode, useId, useState } from "react";
import { searchOuQuoi, type Suggestion } from "@/lib/mock/where-search";

const groupLabels = { quoi: "Activités", ou: "Lieux" } as const;

type Props = {
  /** Full-bleed photo, rendered behind the hero (a next/image with fill). */
  photo: ReactNode;
  /** h1 and lead, above the search. */
  intro: ReactNode;
  /** Photo caption and credit, bottom of the hero. */
  credit: ReactNode;
};

export function HomeSearch({ photo, intro, credit }: Props) {
  const router = useRouter();
  const listId = useId();
  const hintId = useId();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const suggestions = searchOuQuoi(query);
  const expanded = open && query.trim() !== "";

  function choose(s: Suggestion) {
    setQuery(s.label);
    setOpen(false);
    router.push(s.href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && expanded) {
      e.preventDefault();
      // Enter with nothing highlighted takes the best match.
      const s = suggestions[active] ?? suggestions[0];
      if (s) choose(s);
    } else if (e.key === "Escape") {
      if (expanded) setOpen(false);
      else setQuery("");
    }
  }

  const groups = (["quoi", "ou"] as const)
    .map((g) => ({ g, items: suggestions.filter((s) => s.group === g) }))
    .filter((x) => x.items.length > 0);

  return (
    <div className="relative isolate z-10 flex min-h-svh flex-col bg-scrim text-on-photo sm:grid sm:min-h-[88svh] sm:grid-rows-[1fr_1fr]">
      <div className="absolute inset-0 -z-10">{photo}</div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-scrim/50 via-scrim/30 to-scrim/90"
      />
      {/* Two equal halves: the title starts just below the middle of the photo, the
          search sits at the bottom. From sm a grid makes the halves exact (flex
          split them unevenly); on phones, flex lets the empty upper half give way. */}
      <div aria-hidden="true" className="min-h-16 flex-1 basis-0" />
      {/* Same column as the cards below (max-w-5xl), so the search lines up with them. */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 basis-0 flex-col justify-between gap-12 px-4 pt-4 pb-4 sm:px-8 sm:pb-8">
        {intro}
        <div className="flex w-full flex-col gap-8">
          <div className="flex flex-col gap-2">
            {/* From sm, the hint sits on the label's line to keep the hero compact. */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <label
                htmlFor={`${listId}-input`}
                className="font-heading text-title sm:text-display"
              >
                Où ? Quoi ?
              </label>
              <p id={hintId} className="text-caption">
                Un lieu (Bromont, Charlevoix…) ou une envie (ski, kayak, randonnée…)
              </p>
            </div>
            <div className="relative">
              <input
                id={`${listId}-input`}
                type="text"
                role="combobox"
                autoComplete="off"
                spellCheck={false}
                aria-autocomplete="list"
                aria-expanded={expanded}
                aria-controls={listId}
                aria-describedby={hintId}
                aria-activedescendant={
                  expanded && active >= 0 ? suggestions[active]?.id : undefined
                }
                value={query}
                placeholder="Ex. ski, Magog, kayak…"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                  setActive(-1);
                }}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                onKeyDown={onKeyDown}
                className="min-h-touch w-full rounded-control border border-border-control bg-surface px-6 py-4 text-lead text-fg"
              />
              <div
                id={listId}
                role="listbox"
                aria-label="Suggestions"
                hidden={!expanded}
                className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-control border border-border-control bg-surface py-2 text-fg"
              >
                {groups.map(({ g, items }) => (
                  <div key={g} role="group" aria-labelledby={`${listId}-${g}`}>
                    <div
                      id={`${listId}-${g}`}
                      role="presentation"
                      className="px-6 pt-2 pb-1 text-caption font-medium text-fg-muted"
                    >
                      {groupLabels[g]}
                    </div>
                    {items.map((s) => {
                      const i = suggestions.indexOf(s);
                      return (
                        <div
                          key={s.id}
                          id={s.id}
                          role="option"
                          aria-selected={i === active}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => choose(s)}
                          onMouseEnter={() => setActive(i)}
                          className={`flex min-h-touch cursor-pointer items-baseline justify-between gap-4 px-6 py-2 ${
                            i === active ? "bg-bg" : ""
                          }`}
                        >
                          <span>{s.label}</span>
                          <span className="text-caption text-fg-muted">{s.detail}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
                {suggestions.length === 0 && (
                  <p className="px-6 py-2 text-fg-muted">
                    Rien trouvé. Essaie une ville voisine, une région ou une activité : ski,
                    randonnée, plage…
                  </p>
                )}
              </div>
            </div>
            <p aria-live="polite" className="sr-only">
              {expanded
                ? `${suggestions.length} suggestion${suggestions.length > 1 ? "s" : ""}`
                : ""}
            </p>
          </div>
          <div className="sm:hidden">{credit}</div>
        </div>
      </div>
      {/* From sm, the credit sits in the bottom-right corner, out of the flow. */}
      <div className="absolute inset-x-0 bottom-2 hidden sm:block">
        <div className="mx-auto w-full max-w-5xl px-8">{credit}</div>
      </div>
    </div>
  );
}
