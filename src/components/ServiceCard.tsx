import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { type Service } from '../data/services';
import { SPRING_SOFT } from './MotionPrimitives';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
}

export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  return (
    <motion.article
      id={service.id}
      whileHover={{ y: -6 }}
      transition={SPRING_SOFT}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-[0_20px_50px_-34px_rgba(11,31,58,0.45)] transition-shadow duration-300 hover:border-safety/35 hover:shadow-[0_30px_65px_-28px_rgba(11,31,58,0.5)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-hairline/70 bg-white">
        <button
          type="button"
          onClick={() => onSelect(service)}
          aria-label={`Read more about ${service.title}`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              service.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover'
            }`}
          />
        </button>
        <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase shadow-sm backdrop-blur-sm">
          {service.shortTag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug text-navy transition-colors group-hover:text-safety-600">
          {service.title}
        </h3>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-navy/70">
          {service.summary}
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => onSelect(service)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-safety-600 transition hover:text-safety-700"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Read more</span>
          </button>
        </div>

        <div className="mt-auto pt-6">
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/15 bg-mist/60 px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
