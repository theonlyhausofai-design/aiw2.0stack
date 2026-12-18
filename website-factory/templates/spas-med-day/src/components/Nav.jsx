import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';

const LINKS = [
  { label: 'Treatments', to: '/treatments' },
  { label: 'Real Results', to: '/results' },
  { label: 'About', to: '/about' },
  { label: 'Membership', to: '/membership' },
];

/**
 * Nav. Sticky top bar. Wordmark left, routes center, phone + consult CTA
 * right. Mobile: wordmark + hamburger drawer with a full-width book
 * button. Solidifies on scroll.
 */
export default function Nav() {
  const { company, contact, copy } = brandDNA;
  const { cta } = copy;
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-white/90 backdrop-blur border-b border-silver' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="font-heading text-xl tracking-tight text-ink sm:text-2xl">
          {company.name}
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="text-sm font-medium text-neutral-dim transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={contact.phoneTelLink} className="text-sm font-medium text-ink">
            {contact.phone}
          </a>
          <Link
            to="/contact"
            className="rounded-[9px] border border-ink bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-dark"
          >
            {cta.label}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] border border-ink text-ink lg:hidden"
        >
          <span className="text-lg">{open ? 'X' : 'Menu'}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-silver bg-white px-4 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.to} className="border-b border-silver/60">
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-[9px] border border-ink bg-accent px-5 py-3 text-center text-base font-semibold text-ink"
          >
            {cta.label}
          </Link>
          <a
            href={contact.phoneTelLink}
            className="mt-2 block py-2 text-center text-base font-medium text-neutral-dim"
          >
            {contact.phone}
          </a>
        </div>
      )}
    </header>
  );
}
