import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import daybreakLogo from "@/assets/daybreak-logo.png.asset.json";
import { daysAgo, timeInZone } from "@/lib/digest";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavKey = "digest" | "companies" | "matrix" | "trends";

const NAV: { key: NavKey; label: string }[] = [
  { key: "digest", label: "Brief" },
  { key: "companies", label: "Companies" },
  { key: "matrix", label: "Who appears together" },
  { key: "trends", label: "Trends" },
];

/**
 * Pointer parallax for the depth panes. Writes --px and --py (-1..1) on the
 * root once per frame at most; the panes read them in CSS. Only on a fine
 * pointer, and never under reduced motion.
 */
function useDepth() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth - 0.5) * 2;
      y = (e.clientY / window.innerHeight - 0.5) * 2;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        root.style.setProperty("--px", x.toFixed(3));
        root.style.setProperty("--py", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* TopBar                                                              */
/*                                                                      */
/* A floating glass bar. On wide screens identity, section nav and live  */
/* status share one row. Below lg the nav drops to its own full-width   */
/* row inside the same bar: a single combined row once crushed the nav  */
/* labels to one letter each on a phone.                                */
/* ------------------------------------------------------------------ */

export function TopBar({
  active,
  onChange,
  archiveActive = false,
  lastUpdated,
  latestDate,
  totalItems,
  loading,
  stale,
}: {
  active?: NavKey;
  onChange?: (k: NavKey) => void;
  archiveActive?: boolean;
  lastUpdated?: string | null;
  latestDate?: string;
  totalItems: number;
  loading: boolean;
  stale: boolean;
}) {
  useDepth();
  const behind = latestDate ? daysAgo(latestDate) : null;
  const lagged = behind !== null && behind >= 2;

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="pane mx-auto max-w-[88rem] rounded-[1.375rem] px-3 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <Link
            to="/"
            className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-xl px-1.5 py-1 no-underline"
          >
            <img
              src={daybreakLogo.url}
              alt=""
              aria-hidden="true"
              width={26}
              height={26}
              className="h-[26px] w-[26px] shrink-0"
            />
            <span className="font-display text-[1.3125rem] font-extrabold tracking-[-0.02em] text-ink">
              Daybreak
            </span>
          </Link>

          <nav
            className="scroll-x order-last -mx-1 w-[calc(100%+0.5rem)] px-1 pb-0.5 lg:order-none lg:mx-0 lg:w-auto lg:px-0 lg:pb-0"
            aria-label="Sections"
          >
            <div className="seg">
              {NAV.map((t) => {
                const isOn = !archiveActive && active === t.key;
                return onChange ? (
                  <button
                    key={t.key}
                    onClick={() => onChange(t.key)}
                    aria-current={isOn ? "page" : undefined}
                  >
                    {t.label}
                  </button>
                ) : (
                  <a key={t.key} href={t.key === "digest" ? "/" : `/?view=${t.key}`}>
                    {t.label}
                  </a>
                );
              })}
              <Link
                to="/archive"
                aria-current={archiveActive ? "page" : undefined}
              >
                Archive
              </Link>
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-4 pr-1">
            <span className="label hidden xl:inline">
              {loading ? "Loading" : `Last run ${timeInZone(lastUpdated ?? null)}`}
            </span>
            <span className="label hidden 2xl:inline">
              {totalItems.toLocaleString()} archived
            </span>
            <Link
              to="/how-it-works"
              className="font-ui text-meta font-semibold text-ink-2 no-underline underline-offset-4 hover:text-ink hover:underline"
            >
              How it works
            </Link>
          </div>
        </div>

        {(lagged || stale) && (
          <p className="mt-2 flex items-center gap-2 border-t border-rule px-1.5 pt-2 text-micro font-semibold text-signal-ink">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-sunrise" />
            {stale
              ? "Showing the last copy saved in this browser. The live file could not be reached."
              : `No new brief for ${behind} days. The morning job may not be running.`}
          </p>
        )}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function SiteFooter({ hint }: { hint?: string }) {
  return (
    <footer className="mx-auto mt-16 max-w-[88rem] px-5 pb-14 sm:px-8">
      <div className="flex flex-col gap-3 border-t border-rule-2 pt-5 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="label text-ink-2">
          Built by{" "}
          <a
            href="https://shailvikumar.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-rule-2 underline-offset-4 hover:decoration-ink"
          >
            Shailvi Kumar
          </a>
          . GitHub Actions, the Claude API, and a JSON file.
        </p>
        <p className="label text-ink-2">
          <Link
            to="/how-it-works"
            className="underline decoration-rule-2 underline-offset-4 hover:decoration-ink"
          >
            How it works
          </Link>
          {hint ? <span className="text-ink-3"> · {hint}</span> : null}
        </p>
      </div>
    </footer>
  );
}
