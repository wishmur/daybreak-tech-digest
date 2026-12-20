import {
  shortDate,
  tagLabel,
  type Item,
  type Momentum,
} from "@/lib/digest";

/* ------------------------------------------------------------------ */
/* Importance                                                          */
/* ------------------------------------------------------------------ */

/**
 * A five segment meter.
 *
 * The old build showed importance three different ways at once: a vertical
 * dot column, a coloured pill badge, and a red left border on the card. Three
 * encodings of one number is noise. This is the only one.
 */
export function ImportanceMeter({ value }: { value: number }) {
  const v = Math.max(0, Math.min(5, Math.round(value || 0)));
  const fill = v >= 5 ? "bg-signal" : v >= 3 ? "bg-ink-2" : "bg-ink-3";
  return (
    <span
      className="inline-flex items-center gap-[2px] align-middle"
      role="img"
      aria-label={`Importance ${v} of 5`}
      title={`Importance ${v} of 5`}
    >
      {/* Upright bars, not a row of dashes. Laid out horizontally the
          segments read as em dashes or a text divider rather than a level. */}
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`block w-[3px] rounded-[1px] ${i < v ? fill : "bg-sunk"}`}
          style={{ height: 5 + i * 2 }}
        />
      ))}
    </span>
  );
}

/**
 * Turn a momentum reading into a short phrase, or nothing.
 *
 * Returns null rather than an empty element so the caller can decide whether
 * a separator dot is needed at all.
 */
function momentumText(m: Momentum | null | undefined): string | null {
  if (!m) return null;
  if (m.isFirst) return "First appearance";
  if (m.count < 3) return null;
  // A count, not an ordinal. This is how many times the company came up in
  // the trailing week, which is the same number for every story that week;
  // phrasing it as "4th mention" implied a per-story position it never had.
  return `${m.count} mentions this week`;
}

/* ------------------------------------------------------------------ */
/* Story                                                               */
/* ------------------------------------------------------------------ */

export function StoryRow({
  item,
  momentum,
  read = false,
  onOpen,
  showDate = false,
  lead = false,
}: {
  item: Item;
  momentum?: Momentum | null;
  read?: boolean;
  onOpen?: (id: string) => void;
  showDate?: boolean;
  /** In the lead group of a day that has one: a larger headline is the only
      difference. Everything else already reads the same story either way. */
  lead?: boolean;
}) {
  const tags = (item.tags ?? []).slice(0, 3);
  const bits: React.ReactNode[] = [];
  if (item.company)
    bits.push(
      <span key="c" className="font-medium text-ink-2">
        {item.company}
      </span>,
    );
  if (item.topic)
    bits.push(
      <span key="t" className="hidden truncate sm:inline">
        {item.topic}
      </span>,
    );
  const mNote = momentumText(momentum);
  if (mNote) bits.push(<span key="m">{mNote}</span>);

  return (
    <li>
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        data-story
        data-story-link={item.link}
        onClick={() => onOpen?.(item.id)}
        onAuxClick={() => onOpen?.(item.id)}
        className={`lift group no-underline ${lead ? "px-3 py-4 sm:px-4 sm:py-5" : "px-3 py-3.5 sm:px-4 sm:py-4"}`}
      >
        {/* One line on a phone: the meter never strands on its own row.
            Spacing separates the bits, not punctuation; the topic is the
            first thing to give way. */}
        <div className="flex min-w-0 items-center gap-x-2.5 whitespace-nowrap sm:flex-wrap sm:gap-y-1 sm:whitespace-normal">
          <ImportanceMeter value={item.importance} />
          {item.importance >= 5 && (
            <span className="chip chip-sunrise shrink-0 text-signal">Must read</span>
          )}
          <span className="label flex min-w-0 flex-1 items-baseline gap-x-3 overflow-hidden [mask-image:linear-gradient(to_right,#000_82%,transparent)] sm:flex-none sm:flex-wrap sm:gap-y-1 sm:[mask-image:none]">
            {bits}
          </span>
        </div>

        <h3
          className={`mt-2 font-display font-bold leading-[1.2] tracking-[-0.012em] ${
            lead ? "text-[1.3125rem]" : "text-[1.0625rem]"
          } ${read ? "text-ink-3" : "text-ink"}`}
        >
          {item.title}
        </h3>

        {item.summary && (
          <p
            className={`mt-1.5 leading-[1.5] ${lead ? "text-body" : "text-[0.9375rem]"} ${
              lead && !read ? "text-ink-2" : "text-ink-3"
            }`}
          >
            {item.summary}
          </p>
        )}

        {/* Provenance on the left, subject tags on the right of a hairline.
            Without the divider the source, date and tags read as one
            undifferentiated string of words. */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="label">{item.source}</span>
          {showDate && <span className="data">{shortDate(item.addedOn)}</span>}
          {tags.length > 0 && (
            <span aria-hidden="true" className="h-3 w-px bg-rule" />
          )}
          {tags.map((t, i) => (
            <span key={t} className={`label ${i === 2 ? "hidden sm:inline" : ""}`}>
              {tagLabel(t)}
            </span>
          ))}
          {read && (
            <>
              <span aria-hidden="true" className="h-3 w-px bg-rule" />
              {/* ink-3, not rule-2: rule-2 is a border colour and sits at
                  1.7:1 on paper, which is unreadable as text. */}
              <span className="label">read</span>
            </>
          )}
        </div>
      </a>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* States                                                              */
/* ------------------------------------------------------------------ */

export function StorySkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <ul className="rows animate-pulse" aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <li key={i} className="px-3 py-4 sm:px-4">
          <div className="h-3 w-40 rounded-full bg-sunk" />
          <div className="mt-3 h-5 w-4/5 rounded-full bg-sunk" />
          <div className="mt-2.5 h-4 w-full max-w-xl rounded-full bg-sunk" />
          <div className="mt-1.5 h-4 w-2/3 max-w-md rounded-full bg-sunk" />
        </li>
      ))}
    </ul>
  );
}

export function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
}: {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="px-6 py-14 text-center">
      <p className="text-head font-semibold">{title}</p>
      <p className="measure mx-auto mt-2 text-ink-2">{body}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="ctl mt-5">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
