import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

function SocialIcon({ name }: { name: (typeof SITE_CONFIG.socials)[number]['icon'] }) {
  switch (name) {
    case 'linkedin':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.9v11.2H3.4V8.9h3.54zM5.17 3.5a2.05 2.05 0 1 1 0 4.1 2.05 2.05 0 0 1 0-4.1zM20.6 20.1h-3.53v-5.44c0-1.3-.02-2.97-1.81-2.97-1.82 0-2.1 1.42-2.1 2.88v5.53H9.63V8.9h3.39v1.6h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.36 4.24 5.42z" />
        </svg>
      );
    case 'x':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.6 3h3.3l-7.2 8.2L22 21h-6.6l-5.2-6.7L4.3 21H1l7.7-8.8L1.5 3h6.8l4.7 6.2zm-1.2 16h1.8L7.7 4.8H5.8z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.12-2.41-.12-2.39 0-4.03 1.46-4.03 4.14v2.3H7.5V13h2.76v8z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.6a2.5 2.5 0 0 0-1.76-1.77C18.27 5.4 12 5.4 12 5.4s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.6C2 9.17 2 12 2 12s0 2.83.4 4.4a2.5 2.5 0 0 0 1.76 1.77C5.73 18.6 12 18.6 12 18.6s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 14.83 22 12 22 12s0-2.83-.4-4.4zM10 15V9l5.2 3z" />
        </svg>
      );
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-safety/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-2xl bg-white p-2.5 shadow-sm">
              <img
                src={SITE_CONFIG.logo}
                alt={`${SITE_CONFIG.brandName} logo`}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              Practical occupational health and safety solutions, professional consulting,
              and effective training for safer workplaces across multiple industries.
            </p>
            <ul className="mt-6 flex items-center gap-2.5">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_CONFIG.brandName} on ${social.name}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-safety hover:bg-safety hover:text-white"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-amber-300 uppercase">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/about" className="transition hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="transition hover:text-white">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="transition hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-amber-300 uppercase">
                Learn
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/courses" className="transition hover:text-white">
                    All Courses
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="transition hover:text-white">
                    Safety Meeting Materials
                  </Link>
                </li>
                <li>
                  <Link to="/#featured" className="transition hover:text-white">
                    Training Courses
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="transition hover:text-white">
                    Course Information
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-white">
                    Team Training
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-amber-300 uppercase">
                Legal
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/privacy" className="transition hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="transition hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-white">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-[0.14em] text-amber-300 uppercase">
              Get in Touch
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
                <address className="not-italic">{SITE_CONFIG.contact.address}</address>
              </li>
            </ul>
          </div>
        </div>

        {/* Already enrolled strip */}
        <div className="glass-card mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Already enrolled?
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Sign in to reach your courses, study materials, progress and certificates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.payhip.loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-safety px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-safety-600"
            >
              Log In
            </a>
            <a
              href={SITE_CONFIG.payhip.dashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-mist"
            >
              Student Dashboard
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-white/10 bg-navy-900/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-white/60 sm:flex-row sm:px-8 lg:pr-24">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/40">Course delivery by Payhip</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
