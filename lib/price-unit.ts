/**
 * The unit shown after a price. Sanity's priceRange may end with a unit after a slash,
 * e.g. "45-50 / piece" or "110-130 / sq.ft". No unit given = per sq ft (most cladding tiles).
 */
export function priceUnit(priceRange?: string): string {
    const after = (priceRange || '').split('/').slice(1).join('/').toLowerCase();
    if (/piece|pc|pcs|nos|tile|brick|block/.test(after)) return 'piece';
    return 'sq.ft';
}
