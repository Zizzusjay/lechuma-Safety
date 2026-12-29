import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Target,
  TrendingUp,
  Wrench,
  ChevronDown,
} from 'lucide-react';
import { COURSES, type Course } from '../data/courses';
import { asset } from '../utils/asset';
import { APPROACH_STEPS, INDUSTRIES, WHY_CHOOSE_US } from '../data/content';
import { CourseCard } from '../components/CourseCard';
import { BundleSpotlight } from '../components/BundleSpotlight';
import { CourseModal } from '../components/CourseModal';
import { CtaBanner } from '../components/CtaBanner';
import {
  EASE_OUT_EXPO,
  PageTransition,
  ParallaxImage,
  Reveal,
  SectionEyebrow,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

function PillarIcon({ name }: { name: (typeof WHY_CHOOSE_US)[number]['icon'] }) {
  const cls = 'h-6 w-6';
  switch (name) {
    case 'certificate':
      return <Award className={cls} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className={cls} aria-hidden="true" />;
  }
}

export function HomePage() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const approachRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.02, 1.12]);
  const heroContentY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.2]);

  const { scrollYProgress: approachProgress } = useScroll({
    target: approachRef,
    offset: ['start 75%', 'end 55%'],
  });

  return (
    <PageTransition>
      {/* Cinematic Parallax Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[84vh] items-center overflow-hidden bg-navy text-white"
      >
        <motion.img
          src={asset('/images/hero-site.jpg')}
          alt="Safety officer reviewing site operations with workers in hard hats and high-visibility vests"
          style={{ y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Multi-layered gradient scrim for high text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy/82 to-navy/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/35"
        />

        {/* Ambient safety glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-96 rounded-full bg-safety/25 blur-3xl"
          animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.12em] text-amber-300 uppercase backdrop-blur-md"
            >
              <ShieldCheck className="h-4 w-4 text-safety" aria-hidden="true" />
              <span>Lechuma Safety Consulting</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              Practical Safety Solutions.{' '}
              <span className="bg-gradient-to-r from-amber-300 via-safety to-orange-400 bg-clip-text text-transparent">
                Experienced Professionals.
              </span>{' '}
              Safer Workplaces.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              We support organizations in creating safer, healthier, and more productive
              workplaces. We are committed to protecting both the physical and mental
              well-being of workers through proactive safety practices, professional
              guidance, and support services that promote overall workplace wellness.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/services"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(255,107,0,0.9)] transition hover:-translate-y-0.5 hover:bg-safety-600 sm:text-base"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/95 px-7 py-3.5 text-sm font-semibold text-navy shadow-lg transition hover:-translate-y-0.5 hover:bg-white sm:text-base"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.a
          href="#why-choose-us"
          aria-label="Scroll to Why Choose Us"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { delay: 0.8, duration: 0.5 },
            y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-navy/50 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md transition hover:text-white md:inline-flex"
        >
          <span>Scroll</span>
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.a>
      </section>

      {/* Industry Marquee Strip */}
      <section className="overflow-hidden border-b border-hairline bg-mist py-4">
        <div className="flex w-max items-center gap-10 whitespace-nowrap">
          <motion.div
            className="flex items-center gap-10"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          >
            {[...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-navy/65 uppercase"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-safety" aria-hidden="true" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <SectionEyebrow>Why Choose Us</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.65rem]">
              Practical Safety Solutions. Professional Excellence, People First.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/70 sm:text-lg">
              At Lechuma Safety Consulting, we believe workplace safety goes beyond
              meeting regulatory requirements, it is about protecting people,
              strengthening organizations, and building a culture where everyone can work
              safely and return home to their families.
            </p>
            <p className="mt-3 text-base leading-relaxed text-navy/70 sm:text-lg">
              We combine professional expertise, practical industry knowledge, and a
              proactive approach to help businesses manage workplace risks, improve safety
              performance, and develop effective health and safety management systems
              tailored to their operational needs.
            </p>
          </Reveal>

          <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="group h-full rounded-3xl border border-hairline bg-white p-7 shadow-[0_20px_50px_-38px_rgba(11,31,58,0.45)] transition-all hover:border-safety/40 hover:shadow-[0_28px_60px_-32px_rgba(11,31,58,0.48)]"
                >
                  <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-safety-soft text-safety transition-colors duration-300 group-hover:bg-safety group-hover:text-white">
                    <PillarIcon name={pillar.icon} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/70">
                    {pillar.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Editorial Field Briefing Showcase */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-hairline bg-white p-2 shadow-[0_30px_70px_-34px_rgba(11,31,58,0.45)]">
                <ParallaxImage
                  src={asset('/images/safety-briefing.jpg')}
                  alt="Safety officer leading a morning toolbox talk with a construction crew"
                  className="aspect-[16/10] rounded-[1.5rem]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionEyebrow>Field-First Partnership</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Real-world safety guidance built for the crews doing the work
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy/75">
                Effective health and safety lives on the site, not just inside a binder.
                We partner directly with leadership, supervisors, and frontline workers
                across oil and gas, construction, mining, and industrial environments to
                turn standards into clear, everyday habits.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/about"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-navy-700"
                >
                  About Our Team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:border-navy hover:bg-white"
                >
                  Toolbox Talk Materials
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="featured" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <SectionEyebrow>Training Courses</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.65rem]">
                Practical training for workplace safety
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy/70">
                Registered Lechuma Safety Consulting learners can click any course while
                logged in to go directly to the course on Payhip to view or enroll.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
              >
                Browse all courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.filter((c) => !c.bundleItems).map((course) => (
              <StaggerItem key={course.id}>
                <CourseCard course={course} onPreview={setSelectedCourse} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          {COURSES.filter((c) => c.bundleItems).map((bundle) => (
            <Reveal key={bundle.id} className="mt-8">
              <BundleSpotlight course={bundle} onPreview={setSelectedCourse} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Scroll-Linked Approach Timeline */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
      >
        <div aria-hidden="true" className="bg-safety-grid absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 h-80 w-80 rounded-full bg-safety/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <SectionEyebrow tone="dark">Our Approach</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Understand the workplace. Identify the risks. Build practical solutions.
              Develop people. Improve safety.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              We work collaboratively with employers, workers, supervisors, and leadership
              teams to develop practical, sustainable solutions aligned with operational
              needs.
            </p>
          </Reveal>

          <div ref={approachRef} className="relative mt-16">
            {/* Scroll-linked connecting progress line (desktop) */}
            <div
              aria-hidden="true"
              className="absolute top-12 right-0 left-0 hidden h-[2px] bg-white/10 lg:block"
            >
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-safety via-amber-400 to-safety"
                style={{ scaleX: approachProgress }}
              />
            </div>

            <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="glass-card relative h-full rounded-3xl p-7 transition hover:border-safety/50"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-safety font-display text-base font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(255,107,0,0.8)]">
                      {item.step}
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {item.homeDesc}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CtaBanner />
        </div>
      </section>

      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </PageTransition>
  );
}
