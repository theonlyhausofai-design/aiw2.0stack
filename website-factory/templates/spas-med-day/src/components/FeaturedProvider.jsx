import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * FeaturedProvider. Split: portrait left, story + CTA right. Puts one
 * named provider forward so the first visit already has a face.
 */
export default function FeaturedProvider() {
  const { copy, team } = brandDNA;
  const founder = team.founder;
  const founderCopy = copy.founder;

  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-5 md:py-24">
        <Reveal className="md:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-silver bg-white shadow-card-lg">
            <img
              src="/team/founder.jpg"
              alt={founder.displayName}
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{founderCopy.label}</p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{founderCopy.heading}</h2>
            <p className="mt-2 text-base font-medium text-neutral-dim">
              {founder.displayName}, {founder.title}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-neutral-dim">{founderCopy.para1}</p>
            <p className="mt-4 text-lg leading-relaxed text-neutral-dim">{founderCopy.para2}</p>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-silver bg-white px-4 py-3">
              <span className="font-heading text-2xl text-ink font-tabular">{founder.yearsExp}</span>
              <span className="text-sm text-neutral-dim">{founder.expLabel}</span>
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-block rounded-[9px] border border-ink bg-accent px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-accent-dark"
            >
              Book with {founder.displayName}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
