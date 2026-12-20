/** Prefix root-relative public paths with Vite's base so they work under /<repo>/ on GitHub Pages. */
export const asset = (p: string) => (p.startsWith('/') ? import.meta.env.BASE_URL + p.slice(1) : p)
