import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Eye } from 'lucide-react';
import { type Course, getCourseHref } from '../data/courses';
import { SPRING_SOFT } from './MotionPrimitives';

interface CourseCardProps {
  course: Course;
  onPreview: (course: Course) => void;
}

export function CourseCard({ course, onPreview }: CourseCardProps) {
  const { href, external } = getCourseHref(course);
  const isFree = course.access === 'Free Online';

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={SPRING_SOFT}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-[0_20px_50px_-34px_rgba(11,31,58,0.45)] transition-shadow duration-300 hover:border-safety/35 hover:shadow-[0_30px_65px_-28px_rgba(11,31,58,0.5)]"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-hairline/70 bg-white">
        <button
          type="button"
          onClick={() => onPreview(course)}
          aria-label={`Quick preview ${course.title}`}
          className="block h-full w-full cursor-pointer text-left"
        >
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              course.imageFit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
            }`}
          />
        </button>

        {/* Access badge */}
        <span
          className={`pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide shadow-sm ${
            isFree
              ? 'bg-emerald-600 text-white'
              : 'bg-navy text-white'
          }`}
        >
          {isFree && (
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
          )}
          {course.access}
        </span>

        {/* Quick preview button */}
        <button
          type="button"
          onClick={() => onPreview(course)}
          className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md backdrop-blur-sm transition duration-200 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-safety"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Preview
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug text-navy transition-colors group-hover:text-safety-600">
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {course.title}
            </a>
          ) : (
            <Link to={href}>{course.title}</Link>
          )}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-navy/70">{course.summary}</p>

        {course.bundleItems && (
          <ul className="mt-4 space-y-1.5 rounded-2xl border border-hairline bg-mist/70 p-3.5">
            {course.bundleItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs font-medium text-navy/85"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-safety"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {course.published && (
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-navy/55">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{course.published}</span>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          {external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View or enroll in ${course.title} on Payhip`}
              className="btn-sheen inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-safety px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(255,107,0,0.8)] transition hover:bg-safety-600"
            >
              <span>{course.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={href}
              aria-label={`Ask about ${course.title}`}
              className="btn-sheen inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-safety px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(255,107,0,0.8)] transition hover:bg-safety-600"
            >
              <span>{course.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => onPreview(course)}
            className="inline-flex items-center justify-center rounded-full border border-hairline bg-mist/60 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-navy/30 hover:bg-mist"
            aria-label={`Details for ${course.title}`}
          >
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
