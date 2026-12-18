import brandDNA from '../config/brand-dna.js';

/**
 * TrustStrip. Full-bleed cream strip of trust ticks directly under the
 * hero. Rating first, then the locked trust claims. Reflows to a 2x2
 * grid on mobile so nothing scrolls off.
 */
export default function TrustStrip() {
  const { copy, reviews } = brandDNA;
  const claims = copy.trustClaims || [];
  const items = [];
  if (reviews.rating && reviews.totalReviewCount) {
    items.push(`${reviews.rating} stars, ${reviews.totalReviewCount} reviews`);
  }
  for (const c of claims) items.push(c);

  if (items.length === 0) return null;

  return (
    <section className="border-y border-silver bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <ul className="grid grid-cols-2 gap-4 text-center sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center justify-center gap-2 text-sm font-medium text-ink sm:justify-start"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-tabular">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
