import brandDNA from '../config/brand-dna.js';
import Reveal from './Reveal.jsx';

/**
 * Location. Address, hours, phone, and arrival detail beside a map. The
 * practical close: show the nervous researcher this is a real place they
 * can walk into.
 */
export default function Location() {
  const { company, contact, address, hours } = brandDNA;
  const hoursDisplay = hours.display || [];
  const mapUrl = contact.mapsEmbedUrl;

  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Visit us</p>
            <h2 className="mt-3 font-heading text-3xl text-ink sm:text-4xl">{company.name}</h2>
            <address className="mt-5 space-y-3 text-base not-italic text-neutral-dim">
              <p className="text-ink">{address.full}</p>
              <p>
                <a href={contact.phoneTelLink} className="font-semibold text-ink underline">
                  {contact.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="text-ink underline">
                  {contact.email}
                </a>
              </p>
            </address>

            {hoursDisplay.length > 0 && (
              <dl className="mt-6 space-y-1 text-sm text-neutral-dim">
                {hoursDisplay.map((h) => (
                  <div key={h.label} className="flex gap-3">
                    <dt className="w-28 font-medium text-ink">{h.label}</dt>
                    <dd className="font-tabular">{h.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-silver bg-white">
            {mapUrl ? (
              <iframe
                title={`Map to ${company.name}`}
                src={mapUrl}
                className="h-full w-full"
                style={{ border: 0, minHeight: '280px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-full min-h-[280px] items-center justify-center p-6 text-center text-sm text-neutral">
                {address.full}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
