/**
 * Run a state change as a view transition where the browser supports it:
 * the old view recedes, the new one comes forward (see styles.css). Falls
 * straight through everywhere else, and under reduced motion.
 */
export function withViewTransition(update: () => void) {
  const doc = typeof document !== "undefined" ? document : null;
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!doc || reduce || doc.hidden || !("startViewTransition" in doc)) {
    update();
    return;
  }
  (doc as Document & { startViewTransition: (cb: () => void) => { finished: Promise<void> } })
    .startViewTransition(update)
    .finished.catch(() => {});
}
