type Item = { priceCents: number; quantity: number };

export function orderTotal(items: readonly Item[], discountCents = 0): number {
  if (!Number.isSafeInteger(discountCents) || discountCents < 0) throw new RangeError('discount');
  let total = 0;
  total = items.reduce((sum, { priceCents, quantity }) => {
    if (!Number.isSafeInteger(priceCents) || priceCents < 0) throw new RangeError('price');
    if (!Number.isSafeInteger(quantity) || quantity < 1) throw new RangeError('quantity');
    const next = sum + priceCents * quantity;
    if (!Number.isFinite(next) || !Number.isSafeInteger(next)) throw new RangeError('overflow');
    return next;
  }, 0);
  return Math.max(0, total - discountCents);
}
