import brandDNA from '../config/brand-dna.js';

/**
 * LegalBody. Generic legal scaffold for the Privacy and Terms pages. The
 * factory replaces this body with the client's reviewed policy; the
 * template ships a plain, honest placeholder so the routes build and
 * render. `kind` selects which heading set to show.
 */
export default function LegalBody({ kind = 'privacy' }) {
  const { company, contact } = brandDNA;

  const sections =
    kind === 'terms'
      ? [
          {
            h: 'Booking and cancellations',
            p: `Please give us at least 24 hours notice to change or cancel an appointment with ${company.name}. Late cancellations may be subject to a fee, which we will always explain in advance.`,
          },
          {
            h: 'Consultations',
            p: 'A consultation is a conversation about your goals. No treatment is performed or charged without your clear agreement first.',
          },
          {
            h: 'Results',
            p: 'Every person responds differently. We do not guarantee specific outcomes, and any photos shown are of real patients whose results are their own.',
          },
        ]
      : [
          {
            h: 'What we collect',
            p: `When you contact ${company.name} or request a consult, we collect the details you give us, such as your name, phone number, and email, so we can respond to you.`,
          },
          {
            h: 'How we use it',
            p: 'We use your information only to answer your enquiry, book your visit, and provide care. We do not sell your information.',
          },
          {
            h: 'Your choices',
            p: `You can ask us to update or remove your information at any time by emailing ${contact.email}.`,
          },
        ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h1 className="font-heading text-4xl text-ink">
          {kind === 'terms' ? 'Terms and Policies' : 'Privacy Policy'}
        </h1>
        <div className="mt-8 space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-heading text-xl text-ink">{s.h}</h2>
              <p className="mt-2 text-base leading-relaxed text-neutral-dim">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
