import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * ReviewsWall. Verbatim patient reviews in a calm card grid, led by the
 * aggregate rating. Reads reviews.items ({ author|name, source, rating,
 * text }) + the reviews copy bundle.
 */
export default function ReviewsWall() {
  const { copy, reviews } = brandDNA;
  const reviewsCopy = copy.reviews;
  const items = reviews.items || [];

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{reviewsCopy.label}</p>
              <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{reviewsCopy.heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-neutral-dim">{reviewsCopy.body}</p>
            </div>
            {reviews.rating && reviews.totalReviewCount && (
              <div className="shrink-0 rounded-xl border border-silver bg-white px-5 py-4 text-center">
                <p className="font-heading text-3xl text-ink font-tabular">{reviews.rating}</p>
                <p className="mt-1 text-sm text-neutral-dim font-tabular">{reviews.totalReviewCount} reviews</p>
              </div>
            )}
          </div>
        </Reveal>

        {items.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((r, i) => (
              <Reveal as="figure" key={i} delay={i * 0.05}>
                <blockquote className="flex h-full flex-col rounded-2xl border border-silver bg-white p-6 shadow-card">
                  <p className="font-tabular text-accent" aria-label={`${r.rating} stars`}>
                    {'\u2605'.repeat(Math.round(r.rating || 5))}
                  </p>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-ink">{r.text}</p>
                  <figcaption className="mt-4 text-sm font-medium text-neutral-dim">
                    {r.author || r.name}
                    {r.source && <span className="text-neutral"> via {r.source}</span>}
                  </figcaption>
                </blockquote>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
