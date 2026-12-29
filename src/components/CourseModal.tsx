import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, ShieldCheck, X } from 'lucide-react';
import { type Course, getCourseHref } from '../data/courses';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
}

export function CourseModal({ course, onClose }: CourseModalProps) {
  useEffect(() => {
    if (!course) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [course, onClose]);

  const link = course ? getCourseHref(course) : null;

  return (
    <AnimatePresence>
      {course && link && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-900/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close course preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:bg-navy hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="overflow-y-auto">
              <div className="relative aspect-[16/9] w-full border-b border-hairline bg-white">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  className={`h-full w-full ${
                    course.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                  }`}
                />
                <span
                  className={`absolute top-4 left-4 inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold text-white shadow ${
                    course.access === 'Free Online' ? 'bg-emerald-600' : 'bg-navy'
                  }`}
                >
                  {course.access}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-navy/60">
                  <span className="inline-flex items-center gap-1 rounded-full bg-safety-soft px-3 py-1 text-safety-700">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Lechuma Safety Consulting
                  </span>
                  {course.published && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {course.published}
                    </span>
                  )}
                </div>

                <h2
                  id="course-modal-title"
                  className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl"
                >
                  {course.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
                  {course.summary}
                </p>

                <div className="mt-6">
                  <h3 className="text-xs font-bold tracking-[0.12em] text-navy/55 uppercase">
                    Key Learning Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-navy/85"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-safety/15 text-safety">
                          <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {course.bundleItems && (
                  <div className="mt-6 rounded-2xl border border-hairline bg-mist/80 p-5">
                    <h3 className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
                      Courses Included in This Bundle
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {course.bundleItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm font-medium text-navy/85"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-safety"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-mist/50 px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-sm font-semibold text-navy/70 transition hover:bg-hairline/70 hover:text-navy"
              >
                Close
              </button>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(255,107,0,0.85)] transition hover:bg-safety-600"
                >
                  {course.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={link.href}
                  onClick={onClose}
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(255,107,0,0.85)] transition hover:bg-safety-600"
                >
                  {course.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
