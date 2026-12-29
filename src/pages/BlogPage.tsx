import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCopy,
  Clock,
  MessageSquare,
  Printer,
} from 'lucide-react';
import { TOOLBOX_TOPICS, type ToolboxTopic } from '../data/content';
import { PageHero } from '../components/PageHero';
import {
  EASE_OUT_EXPO,
  PageTransition,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';

function ToolboxCard({
  topic,
  open,
  onToggle,
}: {
  topic: ToolboxTopic;
  open: boolean;
  onToggle: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = [
      `${topic.title} (${topic.duration})`,
      '',
      topic.summary,
      '',
      'Key Talking Points:',
      ...topic.talkingPoints.map((p) => `- ${p}`),
      '',
      `Crew Discussion Question: ${topic.discussionPrompt}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <motion.article
      layout
      className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-[0_20px_50px_-38px_rgba(11,31,58,0.45)] transition hover:border-safety/35"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="rounded-full bg-safety-soft px-3 py-1 text-safety-700">
              {topic.category}
            </span>
            <span className="inline-flex items-center gap-1 text-navy/55">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {topic.duration}
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-navy sm:text-2xl">
            {topic.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-navy/70">{topic.summary}</p>
        </div>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist text-navy"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-hairline"
          >
            <div className="bg-mist/45 p-6 sm:p-7">
              <h4 className="text-xs font-bold tracking-[0.12em] text-navy/55 uppercase">
                Key Talking Points
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {topic.talkingPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-navy/85"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-safety/15 text-safety">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-safety/25 bg-white p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-safety-700 uppercase">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  Crew Discussion Prompt
                </p>
                <p className="mt-1.5 text-sm font-medium text-navy">
                  &ldquo;{topic.discussionPrompt}&rdquo;
                </p>
              </div>

              <div className="no-print mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied Talk
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Talking Points
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:border-navy/40"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print Sheet
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function BlogPage() {
  const [openId, setOpenId] = useState<string | null>(TOOLBOX_TOPICS[0]?.id ?? null);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Blog & Resources"
        title="Safety Meeting & Toolbox Meeting Materials"
        lede="Practical materials to support safety conversations with your team."
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-hairline bg-mist/60 p-8 sm:p-10">
              <SectionEyebrow>Safety Resources</SectionEyebrow>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                Safety Meeting &amp; Toolbox Meeting Materials
              </h2>
              <p className="mt-3 text-base leading-relaxed text-navy/75">
                Use safety meetings and toolbox meetings to focus on workplace hazards,
                reinforce safe work practices, and encourage workers to take part in
                improving safety.
              </p>
              <p className="mt-2.5 text-base leading-relaxed text-navy/75">
                Contact Lechuma Safety Consulting to discuss safety meeting and toolbox
                meeting materials tailored for your workplace.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(255,107,0,0.85)] transition hover:-translate-y-0.5 hover:bg-safety-600"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <SectionEyebrow>Ready-to-Use Guides</SectionEyebrow>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              Quick Toolbox Talk Starters
            </h2>
            <p className="mt-2 text-sm text-navy/65 sm:text-base">
              Expand any topic to view talking points, copy them for your morning briefing,
              or print a quick handout for your crew.
            </p>
          </Reveal>

          <div className="mt-8 space-y-4">
            {TOOLBOX_TOPICS.map((topic) => (
              <ToolboxCard
                key={topic.id}
                topic={topic}
                open={openId === topic.id}
                onToggle={() => setOpenId((prev) => (prev === topic.id ? null : topic.id))}
              />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
