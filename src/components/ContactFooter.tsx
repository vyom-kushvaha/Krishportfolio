import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Check, Code2, Coffee, Copy, Database } from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';

const FOOTER_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
] as const;

function PlatformIcon({ id }: { id: (typeof SITE_INFO.socials)[number]['id'] }) {
  switch (id) {
    case 'github':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'kaggle':
      return <Database size={15} aria-hidden="true" />;
    case 'leetcode':
      return <Code2 size={16} aria-hidden="true" />;
    case 'coffee':
      return <Coffee size={15} aria-hidden="true" />;
  }
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [placeholderNotice, setPlaceholderNotice] = useState('');
  const timerRef = useRef<number | null>(null);
  const lastAnnouncedRef = useRef('');

  const handleCopy = async () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);

    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      ok = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_INFO.email;
      textarea.setAttribute('readonly', '');
      textarea.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.append(textarea);
      textarea.select();
      try {
        ok = document.execCommand('copy');
      } finally {
        textarea.remove();
      }
    }

    setCopied(ok);
    let msg = ok ? 'Copied to clipboard' : 'Copy failed';
    if (msg === lastAnnouncedRef.current) msg += '\u00A0';
    lastAnnouncedRef.current = msg;
    setStatusMessage(msg);

    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setStatusMessage('');
    }, 2400);
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="hero-studio-bg relative z-20 -mt-10 rounded-t-[32px] border-t border-white/[0.08] pt-24 pb-10 text-ink shadow-[0_-24px_60px_rgba(0,0,0,0.22)] sm:rounded-t-[40px] sm:pt-32"
    >
      {/* Centered Contact Stage — symmetric clearance keeps text centered clear of SectionRail */}
      <div className="mx-auto max-w-[54rem] px-10 text-center sm:px-14">
        <span className="font-mono text-xs tracking-wider text-ink-muted">/ 05</span>

        <h2 className="mt-3 font-sans text-[clamp(2.3rem,1.4rem+3.8vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink">
          Let’s <span className="text-[#EB8A4E]">Connect.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-[48ch] text-sm leading-relaxed text-ink-muted sm:text-base">
          Final-year Computer Engineering student focused on Data Analytics — open to graduate
          analyst roles, internships, and thoughtful collaborations.
        </p>

        {/* Centered Email Action */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <motion.button
            type="button"
            onClick={handleCopy}
            whileTap={{ scale: 0.98 }}
            aria-label={`Copy email address ${SITE_INFO.email}`}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 font-sans text-sm font-semibold text-ink transition-colors hover:border-[#EB8A4E]/70 hover:text-[#EB8A4E] sm:text-base"
          >
            <span>{SITE_INFO.email}</span>
            {copied ? (
              <Check size={15} className="text-[#EB8A4E]" aria-hidden="true" />
            ) : (
              <Copy
                size={14}
                className="text-ink-muted transition-colors group-hover:text-[#EB8A4E]"
                aria-hidden="true"
              />
            )}
          </motion.button>
          <span role="status" className="min-h-4 text-xs font-medium text-[#EB8A4E]">
            {statusMessage}
          </span>
        </div>

        {/* 5 Clean Centered B.Tech & Analytics Platform Pills */}
        <nav
          aria-label="Social and student profiles"
          className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5"
        >
          {SITE_INFO.socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setPlaceholderNotice(
                  `${item.label} is a placeholder link — update SITE_INFO.socials in src/data/portfolio.ts.`,
                );
              }}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-[#1b1b20] px-5 py-2.5 text-sm font-medium text-ink no-underline transition-all duration-200 hover:border-[#EB8A4E] hover:text-[#EB8A4E] motion-safe:hover:-translate-y-0.5"
            >
              <span className="text-ink-muted transition-colors group-hover:text-[#EB8A4E]">
                <PlatformIcon id={item.id} />
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {placeholderNotice && (
          <p role="status" className="mt-5 text-xs text-[#EB8A4E]">
            {placeholderNotice}
          </p>
        )}
      </div>

      {/* Full-Width Architectural Footer Baseline matching Hero Header */}
      <div className="mx-auto mt-20 max-w-[88rem] px-5 pr-12 sm:mt-24 sm:px-10 sm:pr-14 lg:px-14 lg:pr-24 2xl:max-w-[100rem]">
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <div className="flex items-baseline gap-3.5 text-center md:text-left">
            <span className="text-xl font-extrabold tracking-tight text-ink">
              {SITE_INFO.mark}
            </span>
            <span className="text-xs text-ink-muted">
              {SITE_INFO.name} · B.E. Computer Engineering ’26
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs text-ink-muted">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="py-1 text-ink-muted no-underline transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-[#EB8A4E] hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
