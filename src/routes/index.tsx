import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  allItems,
  briefToMarkdown,
  buildCompanyHistory,
  companiesOf,
  daysInRange,
  longDate,
  momentumFor,
  relativeDayLabel,
  signalStats,
  sortByImportance,
  type Item,
  type RangeKey,
  type SignalStats,
} from "@/lib/digest";
import { useDigest } from "@/lib/useDigest";
import { useReadState } from "@/lib/useReadState";
import { SiteFooter, TopBar, type NavKey } from "@/components/digest/Chrome";
import { withViewTransition } from "@/lib/viewTransition";
import { Pagination } from "@/components/digest/Layout";
import { BriefList } from "@/components/digest/Brief";
import {
  ActiveFilterChips,
  DEFAULT_FILTERS,
  FilterControls,
  FilterSheet,
  hasActiveFilters,
  hasNarrowingFilters,
  type Filters,
} from "@/components/digest/Filters";
import {
  EmptyState,
  StoryRow,
  StorySkeleton,
} from "@/components/digest/Story";
import {
  CoOccurrenceView,
  CompaniesView,
  TrendsView,
} from "@/components/digest/Analysis";
import { CommandPalette } from "@/components/digest/CommandPalette";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daybreak, the daily AI and tech brief for PMs" },
      {
        name: "description",
        content:
          "Ten stories that matter to a product manager, picked and ranked by Claude every morning.",
      },
    ],
  }),
  component: TechDigestPage,
});

const PAGE_SIZE = 12;

/* ------------------------------------------------------------------ */
/* URL state                                                           */
/* ------------------------------------------------------------------ */

function readStateFromURL(): { filters: Partial<Filters>; view: NavKey } {
  if (typeof window === "undefined") return { filters: {}, view: "digest" };
  const p = new URLSearchParams(window.location.search);
  const f: Partial<Filters> = {};

  // "all" was retired in favour of Archive; an old shared link falls back to
  // the widest range that still exists rather than breaking.
  const range = p.get("range");
  if (range === "latest" || range === "7d" || range === "30d") f.range = range;
  else if (range === "all") f.range = "30d";

  const list = (k: string) => p.get(k)?.split(",").filter(Boolean);
  const c = list("companies");
  if (c) f.companies = c;
  const t = list("topics");
  if (t) f.topics = t;
  const s = list("sources");
  if (s) f.sources = s;
  const g = list("tags");
  if (g) f.tags = g;

  const imp = p.get("imp");
  if (imp === "3" || imp === "4" || imp === "5")
    f.minImportance = Number(imp) as 3 | 4 | 5;
  const q = p.get("q");
  if (q) f.q = q;

  const v = p.get("view");
  const view: NavKey =
    v === "companies" || v === "matrix" || v === "trends" ? v : "digest";

  return { filters: f, view };
}

function writeStateToURL(f: Filters, view: NavKey) {
  if (typeof window === "undefined") return;
  const p = new URLSearchParams();
  if (view !== "digest") p.set("view", view);
  if (f.range !== DEFAULT_FILTERS.range) p.set("range", f.range);
  if (f.companies.length) p.set("companies", f.companies.join(","));
  if (f.topics.length) p.set("topics", f.topics.join(","));
  if (f.sources.length) p.set("sources", f.sources.join(","));
  if (f.tags.length) p.set("tags", f.tags.join(","));
  if (f.minImportance) p.set("imp", String(f.minImportance));
  if (f.q.trim()) p.set("q", f.q.trim());
  const qs = p.toString();
  window.history.replaceState(
    null,
    "",
    qs ? `${window.location.pathname}?${qs}` : window.location.pathname,
  );
}

const LS_FILTERS = "daybreak:filters:v2";

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function TechDigestPage() {
  const { digest, loading, stale } = useDigest();

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [view, setView] = useState<NavKey>("digest");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [copied, setCopied] = useState(false);
  const hydrated = useRef(false);

  const items = useMemo(() => allItems(digest), [digest]);
  const history = useMemo(() => buildCompanyHistory(items), [items]);
  const { seen, unreadCount, isFirstEverVisit, markRead, markAllRead, ready } =
    useReadState(items);

  /* ---- hydrate from URL, then localStorage ---- */
  useEffect(() => {
    const { filters: fromUrl, view: urlView } = readStateFromURL();
    let base = { ...DEFAULT_FILTERS };
    try {
      const raw = localStorage.getItem(LS_FILTERS);
      if (raw) base = { ...base, ...JSON.parse(raw) };
    } catch {
      /* ignore */
    }
    setFilters({ ...base, ...fromUrl });
    setView(urlView);
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    writeStateToURL(filters, view);
    try {
      localStorage.setItem(LS_FILTERS, JSON.stringify(filters));
    } catch {
      /* ignore */
    }
  }, [filters, view]);

  useEffect(() => setPage(1), [filters, view]);

  /* Switching views recedes the old panes and brings the new ones forward.
     flushSync so the transition snapshots the committed new view. */
  const changeView = useCallback((v: NavKey) => {
    withViewTransition(() => flushSync(() => setView(v)));
  }, []);

  /* ---- derived ---- */
  const scopedDays = useMemo(
    () => daysInRange(digest, filters.range),
    [digest, filters.range],
  );
  const scopedItems = useMemo(
    () => scopedDays.flatMap((d) => d.items),
    [scopedDays],
  );

  const options = useMemo(() => {
    const companies = new Map<string, number>();
    const topics = new Set<string>();
    const sources = new Set<string>();
    for (const it of scopedItems) {
      for (const c of companiesOf(it))
        companies.set(c, (companies.get(c) ?? 0) + 1);
      if (it.topic) topics.add(it.topic);
      if (it.source) sources.add(it.source);
    }
    const rankedCompanies = [...companies.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
    return {
      companies: rankedCompanies.map(([n]) => n),
      companyCounts: rankedCompanies,
      topics: [...topics].sort(),
      sources: [...sources].sort(),
    };
  }, [scopedItems]);

  const matched = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return scopedItems.filter((it) => {
      if (filters.minImportance && it.importance < filters.minImportance)
        return false;
      if (filters.companies.length) {
        const involved = companiesOf(it);
        if (!filters.companies.some((c) => involved.includes(c))) return false;
      }
      if (filters.topics.length && !filters.topics.includes(it.topic))
        return false;
      if (filters.sources.length && !filters.sources.includes(it.source))
        return false;
      if (
        filters.tags.length &&
        !filters.tags.some((t) => (it.tags ?? []).includes(t))
      )
        return false;
      if (q && !`${it.title} ${it.summary}`.toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [scopedItems, filters]);

  /* Grouped by pipeline day, newest first, importance-ordered inside a day. */
  const grouped = useMemo(() => {
    const byDay = new Map<string, Item[]>();
    for (const it of matched) {
      const arr = byDay.get(it.addedOn);
      if (arr) arr.push(it);
      else byDay.set(it.addedOn, [it]);
    }
    return [...byDay.entries()]
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .map(([day, arr]) => [day, sortByImportance(arr)] as const);
  }, [matched]);

  const latestDay = scopedDays[0];
  const stats = useMemo(() => signalStats(digest), [digest]);

  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);
  const active = hasActiveFilters(filters);

  const toggleCompany = useCallback((c: string) => {
    setFilters((f) => ({
      ...f,
      companies: f.companies.includes(c)
        ? f.companies.filter((x) => x !== c)
        : [...f.companies, c],
    }));
  }, []);

  /* ---- keyboard ---- */
  useEffect(() => {
    const typing = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      (el.tagName === "INPUT" ||
        el.tagName === "TEXTAREA" ||
        el.isContentEditable);

    let cursor = -1;

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      if (paletteOpen || typing(e.target) || e.metaKey || e.ctrlKey) return;

      // j and k walk the visible list. This previously did nothing at all:
      // the handler looked for [data-story] but the main list rendered a card
      // that never set the attribute, while the footer advertised the
      // shortcut anyway.
      if (e.key === "j" || e.key === "k") {
        const nodes = Array.from(
          document.querySelectorAll<HTMLElement>("[data-story]"),
        );
        if (!nodes.length) return;
        e.preventDefault();
        cursor =
          e.key === "j"
            ? Math.min(nodes.length - 1, cursor + 1)
            : Math.max(0, cursor - 1);
        nodes.forEach((n, i) =>
          n.setAttribute("data-kbd", i === cursor ? "on" : "off"),
        );
        nodes[cursor]?.scrollIntoView({ block: "center", behavior: "smooth" });
        nodes[cursor]?.focus({ preventScroll: true });
      } else if (e.key === "Enter" && cursor >= 0) {
        const node = document.querySelectorAll<HTMLElement>("[data-story]")[
          cursor
        ];
        const link = node?.getAttribute("data-story-link");
        if (link) {
          e.preventDefault();
          window.open(link, "_blank", "noopener,noreferrer");
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen]);

  /* ---- copy ---- */
  const copyBrief = useCallback(async () => {
    if (!latestDay) return;
    try {
      await navigator.clipboard.writeText(briefToMarkdown(latestDay));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked; nothing useful to say */
    }
  }, [latestDay]);

  /* A range with no filter on it shows briefs; the stories are one click
     inside each. With a filter active the reader is hunting a specific
     story, so the flat list is still the right answer. */
  const showBriefs = filters.range !== "latest" && !hasNarrowingFilters(filters);

  const totalMatched = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalMatched / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const from = (current - 1) * PAGE_SIZE;

  /* Slice the flat window across day groups so pagination does not break the
     day headings. */
  const pageGroups = useMemo(() => {
    const out: (readonly [string, Item[]])[] = [];
    let seenN = 0;
    for (const [day, arr] of grouped) {
      const gs = seenN;
      const ge = seenN + arr.length;
      seenN = ge;
      if (ge <= from || gs >= from + PAGE_SIZE) continue;
      out.push([
        day,
        arr.slice(Math.max(0, from - gs), Math.min(arr.length, from + PAGE_SIZE - gs)),
      ] as const);
    }
    return out;
  }, [grouped, from]);

  return (
    <div className="min-h-screen">
      <TopBar
        active={view}
        onChange={changeView}
        lastUpdated={digest?.lastUpdated}
        latestDate={digest?.days?.[0]?.date}
        totalItems={items.length}
        loading={loading && !digest}
        stale={stale && !loading}
      />

      {view === "digest" && (
        <div className="mx-auto max-w-[88rem] px-3 pb-4 pt-5 sm:px-6 sm:pt-7">
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[15.5rem_minmax(0,1fr)] xl:grid-cols-[15.5rem_minmax(0,1fr)_17rem] xl:gap-6">
            {/* ---- Filters pane: stands angled back on the left, swings
                square when the reader reaches for it. ---- */}
            <aside className="no-print relative z-20 hidden lg:sticky lg:top-24 lg:block">
              <div className="pane pane-enter pane-enter-2 depth-left p-5">
                <FilterControls
                  filters={filters}
                  setFilters={setFilters}
                  companyOptions={options.companies}
                  topicOptions={options.topics}
                  sourceOptions={options.sources}
                />
                {/* Between lg and xl there is no third pane, so the
                    companies list rides in this one. */}
                <div className="mt-6 xl:hidden">
                  <CompanyPanel
                    companies={options.companyCounts.slice(0, 10)}
                    active={filters.companies}
                    onToggle={toggleCompany}
                  />
                </div>
              </div>
            </aside>

            <FilterSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
              <FilterControls
                filters={filters}
                setFilters={setFilters}
                companyOptions={options.companies}
                topicOptions={options.topics}
                sourceOptions={options.sources}
              />
            </FilterSheet>

            {/* ---- The forward pane: the brief, then the stories. ---- */}
            <main className="pane pane-enter depth-forward min-w-0 p-4 sm:p-7">
              <div className="no-print mb-5 flex items-center gap-2 lg:hidden">
                <button
                  onClick={() => setSheetOpen(true)}
                  className="ctl shrink-0"
                  data-active={active}
                >
                  Filters
                </button>
                <div className="relative min-w-0 flex-1">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3"
                  >
                    <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M11 11L14.5 14.5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <input
                    value={filters.q}
                    onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                    placeholder="Search"
                    aria-label="Search stories"
                    className="search-field w-full"
                  />
                </div>
              </div>

              {/* ---- Brief ----
                  The day's synthesis is the product, so it leads the
                  forward pane at the largest reading size on the page. */}
              <section>
                {loading && !digest ? (
                  <div className="animate-pulse">
                    <div className="h-4 w-48 rounded-full bg-sunk" />
                    <div className="mt-4 h-5 w-full max-w-3xl rounded-full bg-sunk" />
                    <div className="mt-2.5 h-5 w-5/6 max-w-2xl rounded-full bg-sunk" />
                    <div className="mt-2.5 h-5 w-2/3 max-w-xl rounded-full bg-sunk" />
                  </div>
                ) : latestDay ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <h2 className="font-ui text-meta font-semibold text-ink-3">
                        {["Today", "Yesterday"].includes(
                          relativeDayLabel(latestDay.date),
                        ) ? (
                          <>
                            <span className="text-ink">
                              {relativeDayLabel(latestDay.date)}
                            </span>
                            <span aria-hidden="true"> · </span>
                            {longDate(latestDay.date)}
                          </>
                        ) : (
                          longDate(latestDay.date)
                        )}
                      </h2>
                      <div className="no-print flex items-center gap-3">
                        {ready && unreadCount > 0 && !isFirstEverVisit && (
                          <button onClick={markAllRead} className="quiet-action">
                            Mark {unreadCount} read
                          </button>
                        )}
                        <button onClick={copyBrief} className="ctl">
                          {copied ? "Copied" : "Copy brief"}
                        </button>
                      </div>
                    </div>

                    {latestDay.summary && (
                      <p className="mt-3 max-w-[60rem] text-[1.1875rem] font-medium leading-[1.5] tracking-[-0.005em] text-ink sm:text-[1.3125rem]">
                        {latestDay.summary}
                      </p>
                    )}

                    {stats && (
                      <div className="mt-4 xl:hidden">
                        <SignalInline s={stats} />
                      </div>
                    )}
                  </>
                ) : (
                  <EmptyState
                    title="Nothing published yet"
                    body="The morning job has not written a brief. Once it runs, the day's stories land here."
                  />
                )}
              </section>

              <div aria-hidden="true" className="my-6 h-px bg-rule sm:my-7" />

              <div className="no-print">
                <ActiveFilterChips
                  filters={filters}
                  setFilters={setFilters}
                  onReset={reset}
                />
              </div>

              {loading && !digest ? (
                <StorySkeleton />
              ) : totalMatched === 0 ? (
                <EmptyState
                  title={active ? "Nothing matches" : "No stories in this range"}
                  body={
                    active
                      ? "Every filter narrows the same list. Clearing one or two usually brings it back."
                      : "Try a wider range. The archive goes back further than the latest brief."
                  }
                  actionLabel={active ? "Clear filters" : undefined}
                  onAction={active ? reset : undefined}
                />
              ) : showBriefs ? (
                /* The newest brief is already at the top of this pane, so
                   the list carries the ones behind it. Together they are the
                   N briefs the range names. */
                <section>
                  <header className="lane-head mb-3">
                    <h3 className="label-strong">Earlier briefs</h3>
                  </header>
                  {scopedDays.length > 1 ? (
                    <BriefList
                      days={scopedDays.slice(1)}
                      history={history}
                      seen={seen}
                      markRead={markRead}
                      ready={ready}
                      wide={false}
                    />
                  ) : (
                    <EmptyState
                      title="Only one brief so far"
                      body="There is nothing behind today's brief yet. The archive fills in as the morning job runs."
                    />
                  )}
                </section>
              ) : (
                <>
                  {pageGroups.map(([day, dayItems]) => {
                    // Priority lanes: split each day's importance-sorted items
                    // at the must-read line. A day with no 5s is one lane.
                    const lead = dayItems.filter((it) => it.importance >= 5);
                    const rest = dayItems.filter((it) => it.importance < 5);
                    const split = lead.length > 0 && rest.length > 0;

                    const row = (it: Item, isLead: boolean) => (
                      <StoryRow
                        key={it.id}
                        item={it}
                        lead={isLead}
                        momentum={momentumFor(it, history)}
                        read={ready && seen.has(it.id)}
                        onOpen={markRead}
                        showDate={filters.range !== "latest"}
                      />
                    );

                    return (
                      <section key={day} className="mb-10 last:mb-0">
                        {filters.range !== "latest" && (
                          <h3 className="mb-3 font-display text-lede font-bold tracking-[-0.01em] text-ink">
                            {relativeDayLabel(day)}
                          </h3>
                        )}
                        {split ? (
                          <>
                            <div className="lane-head mb-3">
                              <span className="chip chip-sunrise text-signal">Lead</span>
                            </div>
                            <ul className="rows">
                              {lead.map((it) => row(it, true))}
                            </ul>
                            <div className="lane-head mb-3 mt-8">
                              <span className="chip text-ink-3">Also in the brief</span>
                            </div>
                            <ul className="rows">
                              {rest.map((it) => row(it, false))}
                            </ul>
                          </>
                        ) : (
                          <ul className="rows">
                            {dayItems.map((it) => row(it, lead.length > 0))}
                          </ul>
                        )}
                      </section>
                    );
                  })}
                  {totalPages > 1 && (
                    <Pagination
                      page={current}
                      totalPages={totalPages}
                      total={totalMatched}
                      pageSize={PAGE_SIZE}
                      onChange={(p) => {
                        setPage(p);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    />
                  )}
                </>
              )}
            </main>

            {/* ---- Signal and companies: angled back on the right. ---- */}
            <aside className="no-print hidden xl:sticky xl:top-24 xl:block">
              <div className="pane pane-enter pane-enter-3 depth-right p-5">
                {stats && <SignalReadout s={stats} />}
                <div className={stats ? "mt-6" : ""}>
                  <CompanyPanel
                    companies={options.companyCounts.slice(0, 10)}
                    active={filters.companies}
                    onToggle={toggleCompany}
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {view === "companies" && (
        <CompaniesView
          items={items}
          loading={loading && !digest}
          initial={filters.companies[0]}
        />
      )}
      {view === "matrix" && <CoOccurrenceView items={items} loading={loading && !digest} />}
      {view === "trends" && <TrendsView items={items} loading={loading && !digest} />}

      <SiteFooter hint="press j and k to move, enter to open" />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={items}
        companyOptions={options.companies}
        topicOptions={options.topics}
        onSelectCompany={(c) => {
          setFilters({ ...DEFAULT_FILTERS, range: "30d", companies: [c] });
          setView("digest");
          setPaletteOpen(false);
        }}
        onSelectTopic={(t) => {
          setFilters({ ...DEFAULT_FILTERS, range: "30d", topics: [t] });
          setView("digest");
          setPaletteOpen(false);
        }}
        onSelectRange={(r: RangeKey) => {
          setFilters({ ...filters, range: r });
          setView("digest");
          setPaletteOpen(false);
        }}
        onSelectView={(v) => {
          setPaletteOpen(false);
          changeView(v);
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Signal and companies                                                */
/* ------------------------------------------------------------------ */

/* The day's figures. Signal red appears only when the day actually has a
   must-read. */
function SignalReadout({ s }: { s: SignalStats }) {
  const row = (value: string, label: string, accent = false) => (
    <div className="flex items-baseline justify-between gap-3 py-2">
      <dt className="font-ui text-meta font-medium text-ink-3">{label}</dt>
      <dd
        className={`font-display text-lede font-bold tabular-nums tracking-[-0.01em] ${accent ? "text-signal" : "text-ink"}`}
      >
        {value}
      </dd>
    </div>
  );
  return (
    <div>
      <p className="label-strong mb-1">Today's signal</p>
      <dl className="divide-y divide-rule">
        {row(String(s.todayCount), "Stories")}
        {row(String(s.mustReads), "Must read", s.mustReads > 0)}
        {row(s.todayAvg.toFixed(1), "Average importance")}
        {s.baselineDays > 0 &&
          row(s.baselineAvg.toFixed(1), `${s.baselineDays}-day average`)}
      </dl>
    </div>
  );
}

/* The same figures as one line, for widths without the right pane. */
function SignalInline({ s }: { s: SignalStats }) {
  const bit = (value: string, label: string, accent = false) => (
    <span className="inline-flex items-baseline gap-1.5 rounded-full bg-white/55 px-3 py-1 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.8)]">
      <span className={`font-display text-meta font-bold tabular-nums ${accent ? "text-signal" : "text-ink"}`}>
        {value}
      </span>
      <span className="font-ui text-micro font-medium text-ink-3">{label}</span>
    </span>
  );
  return (
    <div className="flex flex-wrap gap-1.5">
      {bit(String(s.todayCount), "stories")}
      {bit(String(s.mustReads), "must read", s.mustReads > 0)}
      {bit(s.todayAvg.toFixed(1), "avg importance")}
      {s.baselineDays > 0 && bit(s.baselineAvg.toFixed(1), `${s.baselineDays}-day avg`)}
    </div>
  );
}

/**
 * Who is showing up in the current range, ranked by mentions, with a bar
 * for relative weight. A click narrows the stories to that company, same as
 * the Company field: a second way in, not a second filter model.
 */
function CompanyPanel({
  companies,
  active,
  onToggle,
}: {
  companies: [string, number][];
  active: string[];
  onToggle: (c: string) => void;
}) {
  if (companies.length === 0) return null;
  const max = companies[0]?.[1] || 1;
  return (
    <div className="no-print">
      <p className="label-strong mb-2">Companies in range</p>
      <ul className="-mx-2 flex flex-col gap-0.5">
        {companies.map(([name, count]) => (
          <li key={name}>
            <button
              onClick={() => onToggle(name)}
              data-active={active.includes(name)}
              aria-pressed={active.includes(name)}
              className="group flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left font-ui text-meta font-semibold text-ink-2 transition-[background-color,color,box-shadow] duration-300 hover:bg-white/80 hover:text-ink hover:shadow-[var(--shadow-ctl)] data-[active=true]:bg-lane-wash data-[active=true]:text-lane-ink"
            >
              <span className="w-[6.25rem] shrink-0 truncate">{name}</span>
              <span aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunk">
                <span
                  className="block h-full rounded-full bg-lane/70 transition-[width] duration-700 ease-[var(--ease-travel)] group-data-[active=true]:bg-lane"
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </span>
              <span className="data w-5 shrink-0 text-right">{count}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
