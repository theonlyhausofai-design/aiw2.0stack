import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * WhatToExpect. Your first visit, made simple. A short numbered path that
 * removes the fear of the unknown: book, meet your provider, get a plan,
 * start when ready. Reads process_steps + the process copy bundle.
 */
export default function WhatToExpect() {
  const { copy, process_steps } = brandDNA;
  const processCopy = copy.process;
  const steps = process_steps || [];

  if (steps.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{processCopy.label}</p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{processCopy.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-dim">{processCopy.body}</p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.n || i} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-silver bg-surface p-6">
                <span className="font-heading text-4xl text-accent font-tabular">{step.n}</span>
                <h3 className="mt-3 font-heading text-lg text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-dim">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
