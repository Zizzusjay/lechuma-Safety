/** Prefix a public asset path with Vite's configured base URL so subpath deploys (e.g. GitHub Pages) work cleanly. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
