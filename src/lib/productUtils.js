// Shared product helpers — re-applied fix for ShopFusion demo flaws.

// DummyJSON ships exactly 3 reviews for every product, so derive a stable,
// plausible review count from the product id instead. Range: 12–400.
// The multiplier 37 is coprime with 389, so ids 1–389 (the whole DummyJSON
// catalogue) map to distinct counts — no two products share a number.
// If a product already carries an explicit reviewCount, honour it.
export function getReviewCount(product) {
  if (!product) return 0;
  if (typeof product.reviewCount === 'number' && product.reviewCount > 0) {
    return product.reviewCount;
  }
  return 12 + (((Number(product.id) || 0) * 37) % 389);
}

// Truncate text at a word boundary so descriptions never cut mid-word.
// Falls back to a hard cut only when no space sits in the first half.
export function truncateText(text, maxLength = 110) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > maxLength * 0.5 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…';
}
