import { useState } from "react";
import {
  longDate,
  momentumFor,
  relativeDayLabel,
  sortByImportance,
  type Day,
  type Item,
  type Momentum,
} from "@/lib/digest";
import { StoryRow } from "./Story";

/**
 * A list of daily briefs, each expanding to the stories behind it.
 *
 * This is the product's primary object. A date range asks "what happened
 * over these days", and the honest answer is a short stack of briefs, not
 * every story from every day poured into one list — which is what a range
 * used to return, and which buried the synthesis the digest exists to
 * produce. The stories are still one click away, as the evidence for the
 * brief rather than as a replacement for it.
 */
export function BriefList({
  days,
  history,
  seen,
  markRead,
  ready,
  defaultOpen,
  wide = true,
}: {
  days: Day[];
  history: Map<string, string[]>;
  seen: Set<string>;
  markRead: (id: string) => void;
  ready: boolean;
  /** Opens one day on first render, so a range never lands fully collapsed. */
  defaultOpen?: string;
  /** Two story columns when the list has the room (Archive), one inside the
      narrower forward pane on the Brief page. */
  wide?: boolean;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);

  return (
    <ul className="rows">
      {days.map((day) => {
        const isOpen = open === day.date;
        const label = relativeDayLabel(day.date);
        const leads = day.items.filter((i) => i.importance >= 5).length;

        return (
          <li key={day.date}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : day.date)}
                aria-expanded={isOpen}
                data-open={isOpen}
                className="lift group flex w-full flex-wrap items-start gap-x-5 gap-y-2 px-3 py-4 text-left sm:flex-nowrap sm:gap-8 sm:px-4 sm:py-5"
              >
                <span className="order-1 min-w-0 flex-1 pt-0.5 sm:w-32 sm:flex-none sm:shrink-0">
                  <span className="block font-display text-body font-bold tracking-[-0.01em] text-ink">
                    {label === "Today" || label === "Yesterday"
                      ? label
                      : longDate(day.date).replace(/,? \d{4}$/, "")}
                  </span>
                  <span className="data mt-0.5 block">
                    {day.items.length} {day.items.length === 1 ? "story" : "stories"}
                    {leads > 0 ? ` · ${leads} lead` : ""}
                  </span>
                </span>

                {/* The summary is the row. It reads at content weight because
                    it is the thing the reader came for. */}
                <span className="order-3 min-w-0 basis-full sm:order-2 sm:flex-1 sm:basis-auto">
                  <span className="block max-w-[78ch] text-body leading-[1.6] text-ink-2">
                    {day.summary || "No summary was written for this day."}
                  </span>
                  <span className="quiet-action mt-2 inline-block group-hover:text-ink">
                    {isOpen ? "Hide stories" : "Show stories"}
                  </span>
                </span>

                <span className="order-2 grid h-8 w-8 shrink-0 place-items-center sm:order-3 rounded-full bg-white/60 text-ink-2 shadow-[var(--shadow-ctl)] transition-colors group-hover:bg-white">
                  <svg
                    aria-hidden="true"
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="transition-transform duration-500 ease-[var(--ease-lift)]"
                    style={{ transform: isOpen ? "rotate(180deg)" : "none" }}
                  >
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </button>
            </h3>

            {isOpen && (
              <ul
                className={`rows anim-in pb-3 pt-2 sm:pl-10 ${wide ? "lg:pl-44" : ""}`}
              >
                {sortByImportance(day.items).map((it: Item) => (
                  <StoryRow
                    key={it.id}
                    item={it}
                    lead={it.importance >= 5}
                    momentum={momentumFor(it, history) as Momentum | null}
                    read={ready && seen.has(it.id)}
                    onOpen={markRead}
                  />
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
