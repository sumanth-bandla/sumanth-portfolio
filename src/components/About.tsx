import { motion } from 'framer-motion';
import { Atom, BadgeCheck, BarChart3, Code2, FolderGit2, GraduationCap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS } from '../data/site';
import { Counter } from './ui/Counter';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';
import { stagger } from '../lib/motion';

type Stat = {
  icon: LucideIcon;
  label: string;
  value?: number;
  from?: number;
  suffix?: string;
  note: string;
  accent: string;
  badge?: string;
};

const STATS: Stat[] = [
  {
    icon: GraduationCap,
    label: 'B.Tech CSE (Data Science)',
    value: 2027,
    from: 2025,
    note: 'RK College of Engineering',
    accent: 'text-neon-cyan',
  },
  {
    icon: BarChart3,
    label: 'Data Analytics',
    note: 'Cleaning · EDA · Reporting',
    accent: 'text-neon-violet',
  },
  {
    icon: Code2,
    label: 'Python & SQL',
    note: 'Scripts, queries and APIs',
    accent: 'text-blue-400',
  },
  {
    icon: Atom,
    label: 'Quantum Computing',
    note: 'Foundational study with Qiskit',
    accent: 'text-pink-300',
    badge: 'Learning',
  },
  {
    icon: FolderGit2,
    label: 'Projects',
    value: PROJECTS.length,
    note: 'Analytics, EDA and web apps',
    accent: 'text-mint-400',
  },
  {
    icon: BadgeCheck,
    label: 'Certifications',
    value: CERTIFICATIONS.length,
    note: 'Data, cloud and AI foundations',
    accent: 'text-amber-300',
  },
];

export function About() {
  return (
    <Section id="about" tint="none" className="overflow-hidden bg-[#080807]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,rgba(194,137,46,0.12),transparent_42%),radial-gradient(ellipse_at_15%_90%,rgba(194,137,46,0.06),transparent_34%)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          {/* ------------------------------- narrative --------------------------- */}
          <div>
            <Reveal>
              <header className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-amber-300">Know Me</span>
                  <span aria-hidden className="h-px w-10 bg-gradient-to-r from-amber-300/70 to-transparent" />
                </div>
                <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                  Curious by nature. <span className="text-amber-300">Driven by data.</span>
                </h2>
                <p className="max-w-2xl text-[15px] leading-relaxed text-slate-400">
                  A little about who I am, what I’m learning, and the kind of work I want to create.
                </p>
              </header>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-7 text-[15.5px] leading-[1.9] text-slate-300/90 sm:text-base">{PROFILE.about}</p>
              <p className="mt-4 text-[15px] leading-[1.85] text-slate-400">
                I enjoy learning by building: exploring a dataset, asking better questions, and turning what I find into something clear and useful. I’m currently growing my experience through projects, internships, and hands-on practice.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <article className="rounded-2xl border border-amber-200/15 bg-white/[0.035] p-5 transition-colors hover:border-amber-200/30">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-amber-300">Education</p>
                  <p className="mt-2.5 text-sm font-semibold text-white">{PROFILE.degree}</p>
                  <p className="mt-1 text-[13px] text-slate-400">
                    {PROFILE.college} · Graduating {PROFILE.graduation}
                  </p>
                </article>

                <article className="rounded-2xl border border-amber-200/15 bg-white/[0.035] p-5 transition-colors hover:border-amber-200/30">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-amber-300">Currently</p>
                  <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-slate-300">
                    <li className="flex gap-2">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-300" aria-hidden />
                      Studying quantum computing fundamentals with Qiskit
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-300" aria-hidden />
                      Building dashboards and Python-based data projects
                    </li>
                  </ul>
                </article>
              </div>
            </Reveal>
          </div>

          {/* -------------------------------- stats ------------------------------ */}
          <Reveal delay={0.1}>
            <figure className="relative mb-5 h-[330px] overflow-hidden rounded-[1.75rem] border border-cyan-100/15 bg-[#0b1117] sm:h-[390px]">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_53%_60%,rgba(56,189,248,0.13),transparent_46%),linear-gradient(145deg,rgba(255,255,255,0.035),transparent_55%)]" />
              <div aria-hidden className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(125,211,252,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,.3)_1px,transparent_1px)] [background-size:34px_34px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
              <svg aria-hidden viewBox="0 0 600 390" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-cyan-200/35">
                <path d="M300 42 455 132v126l-155 90-155-90V132z" fill="none" stroke="currentColor" strokeWidth="1.1" />
                <path d="M300 65 435 143v104l-135 78-135-78V143z" fill="none" stroke="currentColor" strokeDasharray="3 8" />
                <path d="M0 290h130l46-42m424 42H470l-46-42M70 60l90 70m370-70-90 70" fill="none" stroke="currentColor" strokeWidth=".8" />
                <g fill="currentColor"><circle cx="130" cy="290" r="3"/><circle cx="470" cy="290" r="3"/><circle cx="160" cy="130" r="2.5"/><circle cx="440" cy="130" r="2.5"/><rect x="83" y="208" width="13" height="13" transform="rotate(45 89.5 214.5)"/><rect x="495" y="206" width="11" height="11"/></g>
              </svg>
              <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-100/55">Personal data profile</span>
              <span className="absolute right-5 top-5 rounded-md border border-cyan-100/20 bg-black/30 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-100/75">ID · BS / 01</span>
              <img src="/images/sumanth-cutout.png" alt="Sumanth Bandla in a formal suit" className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-full object-contain object-bottom drop-shadow-[0_15px_30px_rgba(0,0,0,0.65)]" />
              <div className="absolute left-3 top-[39%] flex items-center gap-2 rounded-xl border border-cyan-100/15 bg-[#0b1117]/85 px-2.5 py-2 text-cyan-100 shadow-lg backdrop-blur sm:left-5">
                <BarChart3 size={15} aria-hidden /><span className="font-mono text-[8px] uppercase tracking-wider">Analytics</span>
              </div>
              <div className="absolute right-3 top-[51%] flex items-center gap-2 rounded-xl border border-amber-100/15 bg-[#11100d]/85 px-2.5 py-2 text-amber-100 shadow-lg backdrop-blur sm:right-5">
                <Code2 size={15} aria-hidden /><span className="font-mono text-[8px] uppercase tracking-wider">Build</span>
              </div>
              <div className="absolute bottom-[22%] left-5 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#101318]/85 px-2.5 py-2 text-slate-100 shadow-lg backdrop-blur sm:flex">
                <Atom size={15} aria-hidden /><span className="font-mono text-[8px] uppercase tracking-wider">Explore</span>
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/90 via-black/45 to-transparent px-5 pb-4 pt-12">
                <div><p className="text-base font-semibold text-white">Sumanth Bandla</p><p className="mt-1 text-xs text-slate-300">Data Science · Analytics</p></div>
                <span className="mb-0.5 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-amber-200"><span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]"/>Open to opportunities</span>
              </figcaption>
            </figure>
            <motion.ul
              variants={stagger(0.07)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.li
                    key={stat.label}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                    }}
                    className="group flex min-h-[142px] flex-col justify-between rounded-2xl border border-amber-100/10 bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-200/30 hover:shadow-[0_12px_40px_rgba(194,137,46,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-xl border border-amber-200/20 bg-amber-200/[0.07] text-amber-300"
                      >
                        <Icon size={17} aria-hidden />
                      </span>
                      {stat.badge ? (
                        <span className="rounded-full border border-pink-300/25 bg-pink-300/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-pink-200">
                          {stat.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-5">
                      {stat.value !== undefined ? (
                        <p className="num text-2xl font-semibold tracking-tight text-white">
                          <Counter value={stat.value} from={stat.from} />
                          {stat.suffix ?? ''}
                        </p>
                      ) : null}
                      <p className={`${stat.value !== undefined ? 'mt-1' : 'text-[15px]'} font-medium text-white`}>
                        {stat.label}
                      </p>
                      <p className="mt-1 text-[12.5px] text-slate-400">{stat.note}</p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
