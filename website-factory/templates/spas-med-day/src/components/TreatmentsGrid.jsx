import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * TreatmentsGrid. Categorized treatment cards (injectables, laser, skin,
 * facials). Image-topped cards, calm copy, one path each into a consult.
 */
export default function TreatmentsGrid() {
  const { copy, services } = brandDNA;
  const servicesCopy = copy.services;
  const list = services || [];

  return (
    <section id="treatments" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              {servicesCopy.label}
            </p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{servicesCopy.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-dim">{servicesCopy.body}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((svc, i) => (
            <Reveal as="article" key={svc.slug || svc.name} delay={i * 0.06}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver bg-white shadow-card transition-shadow hover:shadow-card-lg">
                <div className="aspect-[4/3] overflow-hidden bg-surface">
                  <img
                    src={svc.iconPath ? `/work/${svc.iconPath}` : '/treatment.jpg'}
                    alt={svc.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-xl text-ink">{svc.name}</h3>
                  {svc.body && <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-dim">{svc.body}</p>}
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-dark hover:text-ink"
                  >
                    Book a consult
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
