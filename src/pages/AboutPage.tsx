import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { asset } from '../utils/asset';
import { APPROACH_STEPS, CORE_VALUES } from '../data/content';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import {
  PageTransition,
  Reveal,
  SectionEyebrow,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="About Lechuma Safety Consulting"
        title="Practical Safety Solutions. Experienced Professionals. Safer Workplaces."
        lede="Lechuma Safety Consulting helps organizations build safer, healthier, and more resilient workplaces through practical safety solutions, professional expertise, and effective training."
        actions={
          <Link
            to="/services"
            className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(255,107,0,0.85)] transition hover:-translate-y-0.5 hover:bg-safety-600"
          >
            Explore Our Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Who We Are */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-4xl rounded-[2rem] border border-hairline bg-white p-8 shadow-[0_24px_60px_-38px_rgba(11,31,58,0.4)] sm:p-12">
            <SectionEyebrow>Who We Are</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Occupational health and safety expertise grounded in field experience
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/75 sm:text-lg">
              Lechuma Safety Consulting is a professional occupational health and safety
              consulting and training organization supporting clients across oil and gas,
              construction, mining, and other industries. Our team of certified
              professionals combines extensive field experience with practical safety
              expertise to help organizations strengthen their safety systems, manage
              workplace risks, develop their people, and achieve continuous improvement.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Introduction + Team Image + Commitment Statement */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionEyebrow>Introduction</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Experienced safety professionals. Practical solutions.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-navy/75">
                <p>
                  Our team of certified safety professionals brings extensive experience
                  across oil and gas, construction, mining, and other industrial
                  environments. We understand the realities organizations face when
                  managing occupational health and safety in dynamic, high-risk
                  workplaces.
                </p>
                <p>
                  We believe effective safety goes beyond compliance. It requires a strong
                  safety culture, competent people, effective systems, and practical
                  controls that work in the real world.
                </p>
                <p>
                  We work collaboratively with employers, workers, supervisors, and
                  leadership teams to develop solutions that are practical, sustainable,
                  and aligned with operational needs.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-6 lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-hairline bg-mist/60 p-3 shadow-[0_24px_60px_-34px_rgba(11,31,58,0.45)]">
                <img
                  src={asset('/images/service-safety-academy.jpeg')}
                  alt="Lechuma Safety Consulting professionals leading workplace safety training"
                  className="aspect-[16/10] w-full rounded-[1.5rem] object-cover"
                />
              </div>

              <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-white shadow-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-safety/25 blur-2xl"
                />
                <div className="relative">
                  <h3 className="font-display text-xl font-bold text-amber-300">
                    Our Commitment
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                    Professionalism, integrity, continuous improvement, and excellence in
                    everything we do.
                  </p>
                  <div className="my-5 h-px bg-white/15" />
                  <h3 className="font-display text-xl font-bold text-amber-300">
                    Our Goal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                    Help organizations create workplaces where people can work safely,
                    return home healthy, and thrive.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionEyebrow>Core Values</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Our Commitment
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy/70">
              We are committed to professionalism, integrity, continuous improvement, and
              excellence in every engagement.
            </p>
          </Reveal>

          <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <StaggerItem key={val.index}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="h-full rounded-3xl border border-hairline bg-white p-7 shadow-[0_20px_50px_-38px_rgba(11,31,58,0.45)] transition hover:border-safety/40"
                >
                  <span className="font-display text-3xl font-extrabold text-safety/90">
                    {val.index}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {val.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Our Approach 4-step strip */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <SectionEyebrow center>Our Approach</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              How we partner with your workplace
            </h2>
          </Reveal>

          <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-3xl border border-hairline bg-mist/60 p-7 text-center">
                  <span className="font-display text-4xl font-extrabold text-safety">
                    {item.step}
                  </span>
                  <p className="mt-3 font-display text-base font-bold text-navy">
                    {item.title}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-20">
            <CtaBanner
              title="Find practical support for your workplace"
              description="From audits and on-site safety management to program development and workforce training, we provide practical support for your safety journey."
              primaryLabel="View Courses"
              primaryTo="/courses"
              secondaryLabel="Explore Services"
              secondaryTo="/services"
              showPhone={false}
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
