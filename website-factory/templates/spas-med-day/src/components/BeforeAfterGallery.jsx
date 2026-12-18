import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * BeforeAfterGallery. Real patient results. Paired/representative images
 * with a treatment label, on a cream field, with a results disclaimer.
 * Reads previous_projects (files resolve to /work/{filename}).
 */
export default function BeforeAfterGallery() {
  const { copy, previous_projects } = brandDNA;
  const gallery = copy.gallery;
  const items = previous_projects || [];

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{gallery.label}</p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{gallery.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-dim">{gallery.body}</p>
          </div>
        </Reveal>

        {items.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal as="figure" key={item.filename || i} delay={i * 0.06}>
                <div className="overflow-hidden rounded-2xl border border-silver bg-white shadow-card">
                  <div className="aspect-square overflow-hidden bg-surface">
                    <img
                      src={`/work/${item.filename}`}
                      alt={item.alt || 'Patient result'}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {(item.caption || item.category) && (
                    <figcaption className="px-4 py-3 text-sm text-neutral-dim">
                      {item.category && (
                        <span className="mr-2 font-semibold uppercase tracking-wide text-accent-dark">
                          {item.category}
                        </span>
                      )}
                      {item.caption}
                    </figcaption>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <p className="mt-8 text-xs text-neutral">
          Photos show real patients. Individual results vary.
        </p>
      </div>
    </section>
  );
}
