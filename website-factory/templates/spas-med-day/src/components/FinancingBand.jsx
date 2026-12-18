import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * FinancingBand. Removes the price-fear objection early: book now, pay
 * over time. Calm centered band on cream. Reads the offers copy bundle.
 */
export default function FinancingBand() {
  const { copy } = brandDNA;
  const offers = copy.offers;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <Reveal>
          <div className="rounded-2xl border border-silver bg-surface p-8 text-center md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{offers.label}</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-heading text-3xl text-ink sm:text-4xl">{offers.heading}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-neutral-dim">{offers.body}</p>
            {offers.detail && <p className="mx-auto mt-2 max-w-xl text-sm text-neutral">{offers.detail}</p>}
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-[9px] border border-ink bg-accent px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-accent-dark"
            >
              {copy.cta.label}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
