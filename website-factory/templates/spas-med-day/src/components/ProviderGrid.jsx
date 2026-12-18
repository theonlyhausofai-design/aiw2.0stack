import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * ProviderGrid. The core trust block. Named team with role, faces, calm
 * cards. Customers of this niche buy the named individual, so this is
 * given room. Reads team_members (files resolve to /team/{filename}).
 */
export default function ProviderGrid() {
  const { team_members } = brandDNA;
  const members = team_members || [];

  if (members.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Your team</p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">
              The people who will care for you
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-dim">
              You will know who is treating you before you ever book. Every provider here is licensed and does this work every day.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m, i) => (
            <Reveal as="article" key={m.name || i} delay={i * 0.06}>
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-silver bg-white shadow-card">
                <div className="aspect-[3/4] overflow-hidden bg-surface">
                  <img
                    src={`/team/${m.filename}`}
                    alt={m.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg text-ink">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent-dark">{m.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
