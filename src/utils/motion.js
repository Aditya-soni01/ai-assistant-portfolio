/** True when the visitor has asked the OS to reduce motion. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll behavior that respects the reduced-motion setting. */
export const scrollBehavior = () => (prefersReducedMotion() ? "auto" : "smooth");
