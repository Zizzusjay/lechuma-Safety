import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  type Course,
  type CourseCategory,
} from '../data/courses';
import { PageHero } from '../components/PageHero';
import { CourseCard } from '../components/CourseCard';
import { BundleSpotlight } from '../components/BundleSpotlight';
import { CourseModal } from '../components/CourseModal';
import {
  EASE_OUT_EXPO,
  PageTransition,
  Reveal,
  SectionEyebrow,
  SPRING_SOFT,
} from '../components/MotionPrimitives';

export function CoursesPage() {
  const [category, setCategory] = useState<CourseCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCat =
        category === 'All' || course.categories.includes(category);
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Courses"
        title="Occupational Health and Safety Training Courses"
        lede="Practical training to support safer work across a range of workplace hazards and safety responsibilities."
        actions={
          <Link
            to="/contact"
            className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(255,107,0,0.85)] transition hover:-translate-y-0.5 hover:bg-safety-600"
          >
            Ask About Training
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionEyebrow>Training Courses</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Available Online Courses
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy/70">
              Registered Lechuma Safety Consulting learners can click any course below
              while logged in to go directly to the course on Payhip to view or enroll.
            </p>
          </Reveal>

          {/* Animated filter pills + live search */}
          <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-hairline bg-mist/60 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter courses by category"
            >
              {COURSE_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      active ? 'text-white' : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="course-filter-pill"
                        className="absolute inset-0 rounded-full bg-navy shadow-sm"
                        transition={SPRING_SOFT}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-navy/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses..."
                aria-label="Search courses"
                className="w-full rounded-full border border-hairline bg-white py-2.5 pr-9 pl-10 text-sm text-navy placeholder:text-navy/45 transition focus:border-safety focus:outline-none focus:ring-2 focus:ring-safety/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5 text-navy/50 hover:text-navy"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filtered course grid with animated layout reflow */}
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-10 space-y-8"
              >
                {filtered.some((c) => !c.bundleItems) && (
                  <motion.div
                    layout
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                  >
                    {filtered
                      .filter((c) => !c.bundleItems)
                      .map((course) => (
                        <motion.div
                          layout
                          key={course.id}
                          initial={{ opacity: 0, scale: 0.95, y: 16 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        >
                          <CourseCard course={course} onPreview={setSelectedCourse} />
                        </motion.div>
                      ))}
                  </motion.div>
                )}

                {filtered
                  .filter((c) => c.bundleItems)
                  .map((bundle) => (
                    <motion.div
                      layout
                      key={bundle.id}
                      initial={{ opacity: 0, scale: 0.97, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    >
                      <BundleSpotlight course={bundle} onPreview={setSelectedCourse} />
                    </motion.div>
                  ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-12 rounded-3xl border border-dashed border-hairline bg-mist/50 px-6 py-16 text-center"
              >
                <p className="font-display text-xl font-bold text-navy">
                  No courses matched your filter
                </p>
                <p className="mt-2 text-sm text-navy/65">
                  Try clearing your search or switching back to all courses.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                  className="mt-5 inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
                >
                  Show all courses
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Team Training Panel */}
          <Reveal className="mt-20">
            <div className="relative overflow-hidden rounded-[2rem] border border-hairline bg-mist p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="bg-mist-dots absolute inset-0 opacity-70"
              />
              <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                    Need training for a whole team?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-navy/70">
                    Tell us about your roles and sites and we will recommend the shortest
                    course list that genuinely covers the requirement.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="btn-sheen inline-flex shrink-0 items-center gap-2 rounded-full bg-safety px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(255,107,0,0.85)] transition hover:-translate-y-0.5 hover:bg-safety-600"
                >
                  Request Team Training
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </PageTransition>
  );
}
