import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';

const QUICK = [
  { label: 'Treatments', to: '/treatments' },
  { label: 'Real Results', to: '/results' },
  { label: 'About', to: '/about' },
  { label: 'Membership', to: '/membership' },
  { label: 'Book a Consult', to: '/contact' },
];

/**
 * Footer. Dark ink band. Wordmark + blurb, quick links, contact + hours,
 * social. Policy notice sits above the legal row.
 */
export default function Footer() {
  const { company, contact, address, hours, social, copy, credit } = brandDNA;
  const { footerCta, copyright } = copy;
  const hoursDisplay = hours.display || [];
  const socialLinks = [
    ['Instagram', social.instagram],
    ['Facebook', social.facebook],
    ['YouTube', social.youtube],
  ].filter((pair) => pair[1]);

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-heading text-2xl tracking-tight">{company.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
              {company.description}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Explore</p>
            <ul className="mt-4 space-y-2">
              {QUICK.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Visit</p>
            <address className="mt-4 space-y-2 text-sm not-italic text-white/80">
              <p>{address.full}</p>
              <p>
                <a href={contact.phoneTelLink} className="hover:text-white">
                  {contact.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </p>
              {hoursDisplay.map((h) => (
                <p key={h.label} className="text-white/60">
                  {h.label}: {h.value}
                </p>
              ))}
            </address>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Follow</p>
            <ul className="mt-4 space-y-2">
              {socialLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-block rounded-[9px] border border-white/30 bg-accent px-5 py-2.5 text-sm font-semibold text-ink"
            >
              {footerCta}
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="text-xs text-white/50">{copy.privacyLine}</p>
          <div className="mt-3 flex flex-col gap-2 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>{copyright}</p>
            <div className="flex gap-4">
              <Link to="/privacy" className="hover:text-white/80">Privacy</Link>
              <Link to="/terms" className="hover:text-white/80">Terms</Link>
              <span>Site by {credit.agency}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
