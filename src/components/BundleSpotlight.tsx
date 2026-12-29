import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Eye, Sparkles } from 'lucide-react';
import { type Course } from '../data/courses';
import { SPRING_SOFT } from './MotionPrimitives';

interface BundleSpotlightProps {
  course: Course;
  onPreview: (course: Course) => void;
}

export function BundleSpotlight({ course, onPreview }: BundleSpotlightProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={SPRING_SOFT}
      className="group relative overflow-hidden rounded-[2rem] border border-safety/25 bg-gradient-to-br from-navy via-navy-800 to-navy text-white shadow-[0_30px_70px_-34px_rgba(11,31,58,0.65)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-safety/25 blur-3xl"
      />
      <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Thumbnail */}
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => onPreview(course)}
            aria-label={`Preview ${course.title}`}
            className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-white shadow-xl"
          >
            <img
              src={course.image}
              alt={course.imageAlt}
              loading="lazy"
              className="h-full w-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-safety px-3 py-1 text-xs font-bold text-white shadow">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Complete Bundle
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/15 px-3 py-1 tracking-wide text-amber-300 uppercase">
              {course.access} &middot; 5 Courses in One
            </span>
            {course.published && (
              <span className="inline-flex items-center gap-1 text-white/60">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {course.published}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
            <Link to="/contact" className="transition hover:text-amber-300">
              {course.title}
            </Link>
          </h3>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {course.summary}
          </p>

          {course.bundleItems && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {course.bundleItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs font-medium text-white/90 sm:text-sm"
                >
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-safety text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(255,107,0,0.9)] transition hover:-translate-y-0.5 hover:bg-safety-600"
            >
              {course.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => onPreview(course)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              View Details
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
