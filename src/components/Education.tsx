import { motion } from 'framer-motion';
import { Award, CalendarDays, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/site';
import { EASE } from '../lib/motion';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';
import { SectionHeading } from './ui/SectionHeading';

export function Education() {
  return (
    <Section id="education" tint="cyan">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Education & Academic Background"
              title="My Academic Journey."
              description="Building a strong foundation in Computer Science and Data Science through academic learning, technical exploration and continuous skill development."
            />

            <div className="mt-8 space-y-3">
              <div className="glass flex items-center gap-3 p-4">
                <Award size={16} className="shrink-0 text-neon-cyan" aria-hidden />
                <p className="text-[13px] text-slate-300">
                  Expected graduation <span className="num font-semibold text-white">{PROFILE.graduation}</span>
                </p>
              </div>
              <div className="glass flex items-center gap-3 p-4">
                <MapPin size={16} className="shrink-0 text-neon-violet" aria-hidden />
                <p className="text-[13px] text-slate-300">{PROFILE.location}</p>
              </div>
            </div>
          </Reveal>

          <div className="relative pl-8">
            <span
              aria-hidden
              className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-neon-cyan/70 via-neon-violet/35 to-transparent"
            />

            <ol className="space-y-8">
              {EDUCATION.map((entry, index) => (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative"
                >
                  <span
                    aria-hidden
                    className="absolute -left-8 top-2 grid h-[23px] w-[23px] place-items-center rounded-full border border-neon-cyan/45 bg-ink-950 font-mono text-[8.5px] font-semibold text-neon-cyan shadow-[0_0_16px_2px_rgba(56,225,255,0.18)]"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <article className="glass glass-hover group p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-2 num text-[11.5px] tracking-wider text-neon-cyan/85">
                        <CalendarDays size={14} aria-hidden />
                        {entry.duration}
                      </span>
                      {'qualification' in entry ? (
                        <span className="chip font-mono text-[10px] uppercase tracking-[0.14em]">
                          {entry.qualification}
                        </span>
                      ) : (
                        <span className="chip font-mono text-[10px] uppercase tracking-[0.14em]">Secondary</span>
                      )}
                    </div>
                    <h3 className="mt-3.5 text-base font-semibold leading-snug text-white">{entry.school}</h3>
                    <p className="mt-1.5 text-[13.5px] text-neon-violet/90">{entry.degree}</p>
                    {'location' in entry ? (
                      <p className="mt-3 flex items-start gap-2 text-[12.5px] text-slate-400">
                        <MapPin size={14} className="mt-0.5 shrink-0 text-neon-violet" aria-hidden />
                        {entry.location}
                      </p>
                    ) : null}
                    {'className' in entry ? (
                      <p className="mt-2 text-[12px] font-medium text-slate-300">{entry.className}</p>
                    ) : null}
                    <p className="mt-3 text-[13px] leading-relaxed text-slate-400">{entry.detail}</p>

                    {'highlights' in entry ? (
                      <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight} className="chip border-neon-violet/15 bg-neon-violet/[0.05] text-[11.5px]">
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {'status' in entry ? (
                      <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">Status</span>
                        <span
                          className={`chip font-mono text-[10px] uppercase tracking-[0.12em] ${
                            entry.status === 'Currently Pursuing'
                              ? 'border-neon-cyan/25 bg-neon-cyan/[0.07] text-neon-cyan'
                              : 'border-neon-violet/25 bg-neon-violet/[0.07] text-neon-violet'
                          }`}
                        >
                          {entry.status}
                        </span>
                      </div>
                    ) : null}

                    {'score' in entry ? (
                      <div className="mt-5 flex items-end justify-between gap-4 border-t border-white/8 pt-4">
                        <div>
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">Academic Score</p>
                          <p className="mt-1 text-2xl font-semibold text-gradient">{entry.score}</p>
                        </div>
                        <span className="chip border-neon-cyan/20 bg-neon-cyan/[0.06] text-neon-cyan">
                          {entry.scoreDetail}
                        </span>
                      </div>
                    ) : null}
                  </article>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
