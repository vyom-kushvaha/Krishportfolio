import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  LayoutGrid,
  LineChart,
  NotebookPen,
  Presentation,
  Server,
  Sigma,
  Sparkles,
  Table2,
  Target,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { SKILLS_DATA, SKILLS_MARQUEE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SKILL_ICONS: Record<string, LucideIcon> = {
  python: Code2,
  sql: Database,
  pandas: Table2,
  stats: Sigma,
  cleaning: Sparkles,
  etl: Workflow,
  powerbi: BarChart3,
  tableau: LineChart,
  excel: FileSpreadsheet,
  jupyter: NotebookPen,
  postgres: Server,
  duckdb: Zap,
  cpp: Cpu,
  dbms: Layers,
  react: LayoutGrid,
  'git-api': GitBranch,
  analytical: Brain,
  storytelling: Presentation,
  'problem-solving': Target,
  collaboration: Users,
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Elevated graphite Skills showcase with scroll-scrubbed tool marquee,
 * interactive category filter tabs, crisp domain icons, and animated hairline underlines.
 */
export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const marqueeX = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const ghostX = useTransform(scrollYProgress, [0, 1], ['4%', '-6%']);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.skills-header-reveal', {
          opacity: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const totalSkills = SKILLS_DATA.reduce((sum, g) => sum + g.items.length, 0);
  const visibleGroups =
    activeFilter === 'all' ? SKILLS_DATA : SKILLS_DATA.filter((g) => g.id === activeFilter);
  const marqueeItems = [...SKILLS_MARQUEE, ...SKILLS_MARQUEE];

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills and Tools"
      className="relative overflow-x-clip border-t border-white/[0.08] bg-gradient-to-b from-[#17171b] via-[#1b1b1f] to-[#19191d] pb-24 pt-24 text-ink sm:pb-32 sm:pt-32"
    >
      {/* Subtle scroll-drifting typographic watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pb-6 sm:pb-8"
      >
        <motion.div
          style={{ x: ghostX }}
          className="whitespace-nowrap pl-5 font-sans text-[clamp(3.6rem,11vw,9.2rem)] font-bold leading-[0.88] tracking-[-0.04em] text-white/[0.045] sm:pl-10 lg:pl-14"
        >
          Skills &amp; Craft — Data Analytics
        </motion.div>
      </div>

      {/* Header */}
      <div className="mx-auto max-w-[88rem] px-5 pr-12 sm:px-10 sm:pr-14 lg:px-14 lg:pr-24 2xl:max-w-[100rem]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <div className="skills-header-reveal">
            <span className="font-mono text-xs tracking-wider text-ink-muted">/ 03</span>
            <h2 className="mt-2 font-sans text-[clamp(2rem,1.4rem+2.8vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink">
              Skills <span className="text-[#EB8A4E]">&amp; Tools</span>
            </h2>
          </div>

          <p className="skills-header-reveal max-w-[44ch] text-sm leading-relaxed text-ink-muted sm:text-base">
            Analytical depth backed by Computer Engineering fundamentals — filter by discipline or scan the full stack.
          </p>
        </div>
      </div>

      {/* Scroll-scrubbed horizontal tool strip */}
      <div
        aria-hidden="true"
        className="mb-12 overflow-hidden border-y border-white/10 py-4 sm:mb-14 sm:py-5"
      >
        <motion.div
          style={{ x: marqueeX }}
          className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform sm:gap-12"
        >
          {marqueeItems.map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              className="flex items-center gap-8 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink/80 sm:gap-12 sm:text-sm"
            >
              <span>{tool}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#EB8A4E]" />
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-[88rem] px-5 pr-12 sm:px-10 sm:pr-14 lg:px-14 lg:pr-24 2xl:max-w-[100rem]">
        {/* Interactive Underline Filter Bar — single-line swipe on mobile, wrapped on desktop */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="skills-header-reveal no-scrollbar -mx-5 mb-10 flex flex-nowrap items-center gap-x-6 overflow-x-auto border-b border-white/10 px-5 sm:mx-0 sm:px-0 lg:mb-12 lg:flex-wrap lg:gap-x-7 lg:overflow-visible"
        >
          {[
            { id: 'all', label: 'All', count: totalSkills },
            ...SKILLS_DATA.map((g) => ({
              id: g.id,
              label: g.category,
              count: g.items.length,
            })),
          ].map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative flex shrink-0 cursor-pointer items-baseline gap-2 whitespace-nowrap bg-transparent pb-3.5 text-sm transition-colors ${
                  active ? 'font-semibold text-ink' : 'font-normal text-ink-muted hover:text-ink'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#EB8A4E]' : 'text-ink-muted/70'
                  }`}
                >
                  {String(tab.count).padStart(2, '0')}
                </span>
                {active && (
                  <motion.span
                    layoutId="skills-filter-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#EB8A4E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Icon-Paired Editorial Skill Bands */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="space-y-14 sm:space-y-16"
          >
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-8 border-t border-white/10 pt-9 first:border-t-0 first:pt-2 lg:grid-cols-[20rem_1fr] lg:items-start lg:gap-14"
              >
                {/* Left Group Heading with Subtle Big Index */}
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#EB8A4E]">
                      {group.num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {group.items.length} skills
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{group.subtitle}</p>
                </div>

                {/* Right Open Icon Rows — zero nested card borders */}
                <ul className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2 xl:gap-x-14">
                  {group.items.map((item) => {
                    const Icon = SKILL_ICONS[item.id] ?? Code2;
                    return (
                      <li
                        key={item.id}
                        className="group relative flex items-center justify-between gap-4 border-b border-white/[0.09] py-4"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.045] text-ink-muted transition-all duration-200 group-hover:scale-105 group-hover:bg-[#EB8A4E]/15 group-hover:text-[#EB8A4E]">
                            <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                          </span>

                          <div className="min-w-0">
                            <span className="block truncate font-sans text-base font-bold tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-[#EB8A4E]">
                              {item.name}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-ink-muted sm:text-[0.82rem]">
                              {item.detail}
                            </span>
                          </div>
                        </div>

                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-muted/75 transition-colors duration-200 group-hover:text-[#EB8A4E]">
                          {item.tag}
                        </span>

                        {/* Animated hover underline sweeping left-to-right */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-[#EB8A4E] transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Clean editorial closing strip */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-muted sm:mt-20 sm:text-sm">
          <span>
            <strong className="font-semibold text-ink">Primary Focus:</strong> SQL · Python ·
            Power BI · Exploratory Analysis
          </span>
          <span className="font-mono text-xs">MBIT College · CVM University ’27</span>
        </div>
      </div>
    </section>
  );
}
