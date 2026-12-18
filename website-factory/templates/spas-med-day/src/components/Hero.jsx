import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * Hero. Split: text left, calm image right (stacks on mobile). The one
 * screen that has to tell a nervous researcher what this is, where, and
 * that a real provider is waiting. Two CTAs and a thin trust line sit
 * directly under the headline.
 */
export default function Hero() {
  const { copy, reviews } = brandDNA;
  const { hero, heroTrustChips, cta } = copy;
  const chips = heroTrustChips || [];
  const rating = reviews.rating || null;
  const count = reviews.totalReviewCount || null;

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 font-heading text-4xl leading-[1.08] text-ink sm:text-5xl md:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-neutral-dim">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="rounded-[9px] border border-ink bg-accent px-7 py-3.5 text-center text-base font-semibold text-ink transition-colors hover:bg-accent-dark"
              >
                {cta.label}
              </Link>
              <a
                href="#treatments"
                className="rounded-[9px] border border-ink bg-transparent px-7 py-3.5 text-center text-base font-semibold text-ink transition-colors hover:bg-surface"
              >
                See treatments
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-dim">
              {rating && count && (
                <span className="font-tabular">
                  <span className="font-semibold text-ink">{rating}</span> stars from {count} reviews
                </span>
              )}
              {chips.map((chip) => (
                <span key={chip} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-silver bg-surface shadow-card-lg">
              <img
                src="/hero.jpg"
                alt={hero.imageAlt}
                className="aspect-[4/5] w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
