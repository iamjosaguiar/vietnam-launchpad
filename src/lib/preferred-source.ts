// Routes where the footer's preferred source button stays hidden: lead forms,
// apply and eVisa landing pages. Each entry matches the exact path and any sub-path.
const HIDDEN_PREFIXES = ['/contact', '/get-started', '/visa', '/services/evisa'];

// Same normalisation as src/layouts/BaseLayout.astro, plus a trailing slash.
function normalise(pathname: string): string {
  return pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '') || '/';
}

// Blog article routes render their own preferred source button inside the
// article, so the footer button stays hidden there and each page shows
// exactly one button. /blog itself is the index, not an article.
export function isArticleRoute(pathname: string): boolean {
  return /^\/blog\/[^/]+$/.test(normalise(pathname));
}

export function shouldShowPreferredSource(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = normalise(pathname);
  if (isArticleRoute(path)) return false;
  return !HIDDEN_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));
}
