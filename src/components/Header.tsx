import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { EASE_OUT_EXPO, SPRING_SOFT } from './MotionPrimitives';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline/90 bg-white/90 shadow-[0_12px_36px_-24px_rgba(11,31,58,0.4)] backdrop-blur-xl'
          : 'border-b border-transparent bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2 focus-visible:outline-safety"
          aria-label={`${SITE_CONFIG.brandName} home`}
        >
          <motion.img
            src={SITE_CONFIG.logo}
            alt={`${SITE_CONFIG.brandName} logo`}
            className="h-12 w-auto object-contain sm:h-14"
            whileHover={{ scale: 1.03 }}
            transition={SPRING_SOFT}
          />
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1 rounded-full border border-hairline/80 bg-mist/70 p-1">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);

              return (
                <li key={item.to} className="relative">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={`relative z-10 inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-navy/80 hover:text-navy'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 z-0 rounded-full bg-navy shadow-sm"
                      transition={SPRING_SOFT}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SITE_CONFIG.payhip.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy/40 hover:bg-mist"
          >
            Log In
          </a>
          <a
            href={SITE_CONFIG.payhip.signupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-safety px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_26px_-10px_rgba(255,107,0,0.8)] transition hover:bg-safety-600"
          >
            Sign Up
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-white text-navy transition hover:bg-mist lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-hairline bg-white shadow-xl lg:hidden"
          >
            <nav className="mx-auto max-w-7xl px-5 py-5 sm:px-8" aria-label="Mobile">
              <ul className="space-y-1">
                {SITE_CONFIG.navLinks.map((item, idx) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition ${
                          isActive
                            ? 'bg-navy text-white'
                            : 'text-navy/85 hover:bg-mist hover:text-navy'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-hairline pt-5">
                <a
                  href={SITE_CONFIG.payhip.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy"
                >
                  Log In
                </a>
                <a
                  href={SITE_CONFIG.payhip.signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-safety px-4 py-2.5 text-sm font-semibold text-white shadow-md"
                >
                  Sign Up
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
