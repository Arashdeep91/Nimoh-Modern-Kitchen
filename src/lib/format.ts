const nf = (min: number) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: min })
/** "$30" for whole dollars, "$12.50" otherwise – matches the printed menu. */
export const formatPrice = (p: number | null) => (p == null ? null : nf(Number.isInteger(p) ? 0 : 2).format(p))
