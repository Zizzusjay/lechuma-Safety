import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './MotionPrimitives';

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  showPhone?: boolean;
}

export function CtaBanner({
  title = 'Ready to make a practical difference?',
  description = 'Get in touch to discuss an audit, on-site safety support, program development, or workforce training.',
  primaryLabel = 'Contact Us',
  primaryTo = '/contact',
  secondaryLabel = 'View Services',
  secondaryTo = '/services',
  showPhone = true,
}: CtaBannerProps) {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center text-white shadow-[0_32px_80px_-34px_rgba(11,31,58,0.65)] sm:px-12 sm:py-20">
        <div aria-hidden="true" className="bg-safety-grid absolute inset-0 opacity-45" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-safety/25 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to={primaryTo}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(255,107,0,0.9)] transition hover:-translate-y-0.5 hover:bg-safety-600 sm:text-base"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-mist sm:text-base"
            >
              {secondaryLabel}
            </Link>
          </div>
          {showPhone && (
            <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">
              <span>Questions first?</span>
              <Link
                to="/contact"
                className="font-semibold text-white underline decoration-safety decoration-2 underline-offset-4 transition hover:text-amber-300"
              >
                Talk to our team
              </Link>
              <span>or call</span>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-amber-300 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </p>
          )}
        </div>
      </div>
    </Reveal>
  );
}
