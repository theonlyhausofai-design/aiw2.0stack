import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * HonestyPromiseBand. Dark ink band. The consult-first promise: the
 * first step is a calm conversation and a plan, not a hard sell. Reads
 * the whyChoose copy bundle and the why_choose_us list.
 */
export default function HonestyPromiseBand() {
  const { copy, why_choose_us } = brandDNA;
  const whyChoose = copy.whyChoose;
  const points = why_choose_us || [];
  const ctaCopy = copy.cta;

  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 md:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{whyChoose.label}</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-heading text-3xl leading-snug sm:text-4xl">
            {whyChoose.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{whyChoose.body}</p>

          {points.length > 0 && (
            <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/80">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}

          <Link
            to="/contact"
            className="mt-10 inline-block rounded-[9px] border border-white/30 bg-accent px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-accent-dark"
          >
            {ctaCopy.label}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
