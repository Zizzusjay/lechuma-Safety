import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { TERMS_SECTIONS } from '../data/content';
import { PageHero } from '../components/PageHero';
import { PageTransition } from '../components/MotionPrimitives';

export function TermsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        lede="The terms that apply to using this website and enrolling in our safety training courses."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 rounded-2xl border border-hairline bg-mist/60 p-5">
                <p className="text-xs font-bold tracking-[0.12em] text-navy/55 uppercase">
                  On this page
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {TERMS_SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-navy/70 transition hover:text-safety-600"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <article className="lg:col-span-9">
              <p className="rounded-xl bg-mist px-4 py-2.5 text-sm font-medium text-navy/65">
                Last reviewed: 1 January 2026 &middot; Applies to {SITE_CONFIG.brandName}.
              </p>

              <div className="mt-10 space-y-10">
                {TERMS_SECTIONS.map((section) => (
                  <section key={section.id} id={section.id}>
                    <h2 className="font-display text-2xl font-bold text-navy">
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-3 text-base leading-relaxed text-navy/75">
                      {section.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-2xl border border-hairline bg-mist/60 p-6 text-sm leading-relaxed text-navy/75">
                Questions about these terms? Email{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold text-safety-600 underline decoration-safety/40 underline-offset-4"
                >
                  {SITE_CONFIG.contact.email}
                </a>{' '}
                or use our{' '}
                <Link
                  to="/contact"
                  className="font-semibold text-safety-600 underline decoration-safety/40 underline-offset-4"
                >
                  contact form
                </Link>
                . Already enrolled and need help with your account?{' '}
                <a
                  href={SITE_CONFIG.payhip.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-safety-600 underline decoration-safety/40 underline-offset-4"
                >
                  Log in to the learning platform
                </a>
                .
              </div>
            </article>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
