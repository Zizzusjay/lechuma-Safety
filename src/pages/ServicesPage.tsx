import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type Service } from '../data/services';
import { APPROACH_STEPS } from '../data/content';
import { PageHero } from '../components/PageHero';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceModal } from '../components/ServiceModal';
import {
  PageTransition,
  Reveal,
  SectionEyebrow,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function ServicesPage() {
  const [activeService, setActiveService] = useState<Service | null>(null);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Services"
        title="Practical safety support for safer workplaces"
        lede="Lechuma Safety Consulting provides practical, people-focused health, safety, and environmental solutions that help organizations create safer, healthier, and more productive workplaces. We are committed to protecting both the physical and mental well-being of workers through proactive safety practices, professional guidance, and support services that promote overall workplace wellness."
        actions={
          <Link
            to="/contact"
            className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(255,107,0,0.85)] transition hover:-translate-y-0.5 hover:bg-safety-600"
          >
            Discuss Your Needs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionEyebrow>What We Do</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy/70">
              Select &ldquo;Read more&rdquo; on any service to view the full breakdown and
              deliverables.
            </p>
          </Reveal>

          <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} onSelect={setActiveService} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div aria-hidden="true" className="bg-safety-grid absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <SectionEyebrow tone="dark">Our Approach</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Understand the workplace. Identify the risks. Build practical solutions.
              Develop people. Improve safety.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              We work collaboratively with employers, workers, supervisors, and leadership
              teams to develop practical, sustainable solutions aligned with your
              operational needs.
            </p>
          </Reveal>

          <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="glass-card h-full rounded-3xl p-7 transition hover:border-safety/50"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-safety font-display text-base font-extrabold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.servicesDesc}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-12 flex flex-wrap gap-3.5">
            <Link
              to="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(255,107,0,0.9)] transition hover:-translate-y-0.5 hover:bg-safety-600"
            >
              Talk to Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-mist"
            >
              View Training Courses
            </Link>
          </Reveal>
        </div>
      </section>

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
    </PageTransition>
  );
}
