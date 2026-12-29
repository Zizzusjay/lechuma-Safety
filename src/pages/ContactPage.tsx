import { type FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PageHero } from '../components/PageHero';
import {
  PageTransition,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\-\s\d.]{7,20}$/;

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  title?: string;
  message?: string;
}

const SUCCESS_MESSAGE =
  'Thank you — your message has reached us. We reply to every enquiry within one business day.';
const FAILURE_MESSAGE =
  'We could not send your message just now. Please check your connection and press Send Message again.';

export function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ kind: 'success' | 'error' | null; message: string }>({
    kind: null,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [timeValue, setTimeValue] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const read = (key: string, max: number) => {
      const el = form.elements.namedItem(key) as
        | HTMLInputElement
        | HTMLTextAreaElement
        | null;
      return String(el?.value ?? '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, max);
    };

    const values = {
      name: read('name', 120),
      email: read('email', 200),
      phone: read('phone', 30),
      organisation: read('organisation', 120),
      title: read('title', 200),
      message: read('message', 4000),
      honeypot: read('company', 120),
    };

    // Honeypot check: silently appear to succeed for bots
    if (values.honeypot) {
      setErrors({});
      setStatus({ kind: 'success', message: SUCCESS_MESSAGE });
      form.reset();
      return;
    }

    const nextErrors: FormErrors = {};
    if (values.name.length < 2) nextErrors.name = 'Please enter your full name.';
    if (!EMAIL_PATTERN.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (values.phone && !PHONE_PATTERN.test(values.phone)) {
      nextErrors.phone = 'Enter a valid phone number or leave it blank.';
    }
    if (values.title.length < 2) nextErrors.title = 'Please enter a subject.';
    if (values.message.length < 10) {
      nextErrors.message = 'Tell us a little more — at least 10 characters.';
    }

    const errorKeys = Object.keys(nextErrors) as (keyof FormErrors)[];
    if (errorKeys.length > 0) {
      setErrors(nextErrors);
      setStatus({
        kind: 'error',
        message: 'Please check the highlighted fields and try again.',
      });
      const firstField = form.elements.namedItem(errorKeys[0]) as HTMLElement | null;
      firstField?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: null, message: '' });
    setSubmitting(true);
    setTimeValue(new Date().toLocaleString());

    const sendOnce = () =>
      emailjs.sendForm(
        SITE_CONFIG.emailjs.serviceId,
        SITE_CONFIG.emailjs.templateId,
        form,
        { publicKey: SITE_CONFIG.emailjs.publicKey }
      );

    try {
      await new Promise((resolve) => setTimeout(resolve, 20));
      try {
        await sendOnce();
      } catch (err) {
        const errStatus =
          err && typeof err === 'object' && 'status' in err
            ? Number((err as { status?: number }).status)
            : 0;
        if (errStatus === 0 || errStatus === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1200));
          await sendOnce();
        } else {
          throw err;
        }
      }
      setStatus({ kind: 'success', message: SUCCESS_MESSAGE });
      form.reset();
    } catch (err) {
      console.error('EmailJS Error:', err);
      setStatus({ kind: 'error', message: FAILURE_MESSAGE });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact Us"
        title="Talk to us about training your team"
        lede="Questions about a course, pricing for multiple learners, or training for a specific site? Send a message and we will reply within one business day."
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact info sidebar */}
            <Reveal className="lg:col-span-5">
              <SectionEyebrow>Contact Information</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy">
                Reach us directly
              </h2>

              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4 rounded-2xl border border-hairline bg-mist/50 p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-safety text-white shadow-sm">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      Email Address
                    </h3>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block text-sm font-medium text-navy/75 transition hover:text-safety-600"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-hairline bg-mist/50 p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-safety text-white shadow-sm">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      Phone Number
                    </h3>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-0.5 block text-sm font-medium text-navy/75 transition hover:text-safety-600"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-hairline bg-mist/50 p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-safety text-white shadow-sm">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      Physical Address
                    </h3>
                    <address className="mt-0.5 text-sm font-medium not-italic text-navy/75">
                      {SITE_CONFIG.contact.address}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-hairline bg-mist/50 p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      Enrolment Support
                    </h3>
                    <p className="mt-0.5 text-sm text-navy/75">
                      Already enrolled?{' '}
                      <a
                        href={SITE_CONFIG.payhip.loginUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-safety-600 underline decoration-safety/40 underline-offset-4 hover:text-safety-700"
                      >
                        Log in to your courses
                      </a>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </Reveal>

            {/* Form Panel */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[2rem] border border-hairline bg-white p-7 shadow-[0_28px_70px_-38px_rgba(11,31,58,0.45)] sm:p-10">
                <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-navy/70">
                  Fields marked with an asterisk are required. We never share your details
                  — see our{' '}
                  <Link
                    to="/privacy"
                    className="font-semibold text-safety-600 underline decoration-safety/40 underline-offset-4 hover:text-safety-700"
                  >
                    privacy policy
                  </Link>
                  .
                </p>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <input type="hidden" name="time" value={timeValue} readOnly />

                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-navy"
                      >
                        Name <span aria-hidden="true" className="text-safety">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={120}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`mt-1.5 w-full rounded-xl border bg-mist/40 px-4 py-3 text-sm text-navy transition focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-hairline focus:border-safety focus:ring-safety/25'
                        }`}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-navy"
                      >
                        Email <span aria-hidden="true" className="text-safety">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={200}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`mt-1.5 w-full rounded-xl border bg-mist/40 px-4 py-3 text-sm text-navy transition focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-hairline focus:border-safety focus:ring-safety/25'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-navy"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`mt-1.5 w-full rounded-xl border bg-mist/40 px-4 py-3 text-sm text-navy transition focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-hairline focus:border-safety focus:ring-safety/25'
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organisation"
                        className="block text-sm font-semibold text-navy"
                      >
                        Organisation
                      </label>
                      <input
                        id="organisation"
                        name="organisation"
                        type="text"
                        autoComplete="organization"
                        maxLength={120}
                        className="mt-1.5 w-full rounded-xl border border-hairline bg-mist/40 px-4 py-3 text-sm text-navy transition focus:border-safety focus:bg-white focus:outline-none focus:ring-2 focus:ring-safety/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="title"
                      className="block text-sm font-semibold text-navy"
                    >
                      Subject <span aria-hidden="true" className="text-safety">*</span>
                    </label>
                    <input
                      id="title"
                      name="title"
                      type="text"
                      required
                      maxLength={200}
                      aria-invalid={Boolean(errors.title)}
                      aria-describedby={errors.title ? 'title-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-mist/40 px-4 py-3 text-sm text-navy transition focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.title
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-hairline focus:border-safety focus:ring-safety/25'
                      }`}
                    />
                    {errors.title && (
                      <p id="title-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-navy"
                    >
                      Message <span aria-hidden="true" className="text-safety">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      maxLength={4000}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`mt-1.5 w-full resize-y rounded-xl border bg-mist/40 px-4 py-3 text-sm text-navy transition focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-hairline focus:border-safety focus:ring-safety/25'
                      }`}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <AnimatePresence>
                    {status.kind && (
                      <motion.div
                        role="status"
                        aria-live="polite"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm font-medium ${
                          status.kind === 'success'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                            : 'border-red-200 bg-red-50 text-red-900'
                        }`}
                      >
                        {status.kind === 'success' ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                        )}
                        <span>{status.message}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-full bg-safety px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(255,107,0,0.9)] transition hover:-translate-y-0.5 hover:bg-safety-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-navy/50">
                    Protected by a hidden anti-spam field. We never store your message in
                    the browser.
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-hairline bg-white p-8 shadow-sm md:flex-row md:items-center sm:p-10">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-navy">
                  Prefer to browse first?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-navy/70 sm:text-base">
                  Every course lists its access type, key learning outcomes, and direct
                  enrollment link via Payhip.
                </p>
              </div>
              <Link
                to="/courses"
                className="btn-sheen inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
              >
                View Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
