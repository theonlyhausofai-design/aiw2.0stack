import { useState } from 'react';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

const INTERESTS = ['Injectables', 'Laser & skin', 'Facials & peels', 'Not sure yet'];

/**
 * ConsultBooking. The destination. Short, low-friction consult form on
 * the left, reassurance on the right. Anchored at #book. The form is a
 * template shell; the factory wires the real booking target per client.
 */
export default function ConsultBooking() {
  const { copy, contact } = brandDNA;
  const ctaCopy = copy.cta;
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="book" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <Reveal>
          <div>
            <h2 className="font-heading text-3xl text-ink sm:text-4xl">{ctaCopy.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-dim">{ctaCopy.body}</p>

            <ul className="mt-8 space-y-4">
              {[
                'A calm conversation, not a hard sell.',
                'A clear plan and honest pricing before anything is booked.',
                'Meet the provider who would treat you.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-base text-ink">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-neutral-dim">
              Prefer to talk now?{' '}
              <a href={contact.phoneTelLink} className="font-semibold text-ink underline">
                {contact.phone}
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-silver bg-surface p-6 shadow-card sm:p-8">
            <h3 className="font-heading text-xl text-ink">{copy.formHeader}</h3>
            <p className="mt-2 text-sm text-neutral-dim">{copy.formSubtext}</p>

            {sent ? (
              <p className="mt-6 rounded-xl border border-accent bg-accent-light/40 p-4 text-base text-ink">
                Thank you. We will reach out shortly to confirm your consult.
              </p>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={onSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="font-medium text-ink">Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      className="mt-1 w-full rounded-[9px] border border-silver bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-ink"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium text-ink">Phone</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="mt-1 w-full rounded-[9px] border border-silver bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-ink"
                    />
                  </label>
                </div>
                <label className="block text-sm">
                  <span className="font-medium text-ink">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-1 w-full rounded-[9px] border border-silver bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-ink"
                  />
                </label>
                <label className="block text-sm">
                  <span className="font-medium text-ink">What are you interested in?</span>
                  <select
                    name="interest"
                    className="mt-1 w-full rounded-[9px] border border-silver bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-ink"
                  >
                    {INTERESTS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <button
                  type="submit"
                  className="w-full rounded-[9px] border border-ink bg-accent px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-accent-dark"
                >
                  {copy.submitButton}
                </button>
                <p className="text-xs text-neutral">{copy.privacyLine}</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
