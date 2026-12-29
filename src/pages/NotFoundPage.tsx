import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home } from 'lucide-react';
import { PageTransition } from '../components/MotionPrimitives';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-navy py-28 text-center text-white sm:py-36">
        <div aria-hidden="true" className="bg-safety-grid absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-xl px-5">
          <motion.p
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display text-7xl font-extrabold text-safety sm:text-8xl"
          >
            404
          </motion.p>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-4 text-base text-white/75">
            The page you are looking for may have moved or no longer exists.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 text-sm font-semibold text-white transition hover:bg-safety-600"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-mist"
            >
              Browse Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
