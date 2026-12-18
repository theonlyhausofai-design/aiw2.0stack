import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * MembershipGiftCards. Two calm cards: memberships and gift cards. Reads
 * special_offers ({ label, description }); renders the first two as the
 * two cards, falling back to sensible structural labels.
 */
export default function MembershipGiftCards() {
  const { special_offers, copy } = brandDNA;
  const offers = special_offers || [];
  const cards = offers.slice(0, 2);

  if (cards.length === 0) return null;

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal as="article" key={card.label || i} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-silver bg-white p-8 shadow-card">
                <h3 className="font-heading text-2xl text-ink">{card.label}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-neutral-dim">{card.description}</p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent-dark hover:text-ink"
                >
                  {copy.cta.label}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
