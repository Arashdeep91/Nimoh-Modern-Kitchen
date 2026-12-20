export const formatPrice = (p: number | null) =>
  p == null ? null : new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(p)
