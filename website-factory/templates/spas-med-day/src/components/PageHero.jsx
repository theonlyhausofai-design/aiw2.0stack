import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

/**
 * PageHero. Compact banner for secondary pages. Breadcrumb, H1, one-line
 * sub, on a warm cream field. No image required.
 */
export default function PageHero({ title, sub, crumb }) {
  return (
    <section className="border-b border-silver bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <Reveal>
          <nav className="text-xs font-medium uppercase tracking-widest text-neutral-dim">
            <Link to="/" className="hover:text-ink">Home</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <span className="text-ink">{crumb || title}</span>
          </nav>
          <h1 className="mt-4 font-heading text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
          {sub && <p className="mt-3 max-w-2xl text-lg text-neutral-dim">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}
