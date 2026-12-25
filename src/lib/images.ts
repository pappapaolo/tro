/**
 * Hosts whose event images are already small (250–800px wide). Resizing them
 * gains almost nothing, but each width costs a Vercel image transformation,
 * so we serve them straight from the source.
 */
const SMALL_IMAGE_HOSTS = [
  "elfo.org",
  "teatrofrancoparenti.it",
  "teatromanzoni.it",
  "exactdn.com",
];

export function skipOptimization(src: string): boolean {
  if (!URL.canParse(src)) return false;
  const { hostname } = new URL(src);
  return SMALL_IMAGE_HOSTS.some(
    (host) => hostname === host || hostname.endsWith(`.${host}`),
  );
}
