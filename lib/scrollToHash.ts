/**
 * Smoothly scrolls to an in-page anchor when already on the page that
 * contains it. Used instead of a blanket `scroll-behavior: smooth` on
 * <html>, which hijacks every wheel/trackpad scroll and can make the page
 * feel stuck on some Windows + Chrome/mouse-driver combinations.
 *
 * Returns true if it handled the navigation (caller should preventDefault).
 */
export function scrollToHashIfOnPage(href: string, currentPathname: string): boolean {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return false;

  const path = href.slice(0, hashIndex) || "/";
  const id = href.slice(hashIndex + 1);
  if (path !== currentPathname || !id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  return true;
}
