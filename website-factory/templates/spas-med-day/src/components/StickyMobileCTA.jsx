import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import brandDNA from '../config/brand-dna.js';

/**
 * StickyMobileCTA. Fixed bottom bar on small screens only. Appears after
 * the hero scrolls out of view. Book button + tap-to-call. Hidden on
 * desktop (the Nav keeps the CTA in reach there).
 */
export default function StickyMobileCTA() {
  const { contact, copy } = brandDNA;
  const { cta, mobileCallLabel } = copy;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-silver bg-white/95 p-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <Link
        to="/contact"
        className="flex-1 rounded-[9px] border border-ink bg-accent px-4 py-3 text-center text-base font-semibold text-ink"
      >
        {cta.label}
      </Link>
      <a
        href={contact.phoneTelLink}
        aria-label={mobileCallLabel}
        className="inline-flex items-center justify-center rounded-[9px] border border-ink px-4 py-3 text-base font-semibold text-ink"
      >
        {mobileCallLabel}
      </a>
    </div>
  );
}
