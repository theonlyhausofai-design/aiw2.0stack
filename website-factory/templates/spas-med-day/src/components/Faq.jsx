import { useState } from 'react';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * Faq. Accordion of the questions a nervous first-timer actually asks.
 * Reads faq ({ q, a }) + the faq copy bundle.
 */
export default function Faq() {
  const { copy, faq } = brandDNA;
  const faqCopy = copy.faq;
  const items = faq || [];
  const [open, setOpen] = useState(0);

  if (items.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{faqCopy.label}</p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{faqCopy.heading}</h2>
          </div>
        </Reveal>

        <dl className="mt-10 divide-y divide-silver border-y border-silver">
          {items.map((item, i) => (
            <div key={i} className="py-4">
              <dt>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-heading text-lg text-ink">{item.q}</span>
                  <span className="shrink-0 text-xl text-accent-dark" aria-hidden="true">
                    {open === i ? '\u2212' : '+'}
                  </span>
                </button>
              </dt>
              {open === i && (
                <dd className="mt-3 text-base leading-relaxed text-neutral-dim">{item.a}</dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
