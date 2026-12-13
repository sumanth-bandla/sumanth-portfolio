import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, ExternalLink, GraduationCap, Layers3, Timer } from 'lucide-react';
import { EXPERIENCES } from '../data/site';
import { EASE } from '../lib/motion';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';
import { SectionHeading } from './ui/SectionHeading';

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const dotScale = useTransform(scrollYProgress, [0, 0.15, 1], [0.4, 1, 1]);

  return (
    <Section id="experience">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Internship Experience & Professional Training"
            description="Building practical skills through industry-oriented internships and continuous technical learning."
          />
        </Reveal>

        <div ref={trackRef} className="relative mt-14 pl-8 sm:pl-0">
          {/* rail */}
          <div
            aria-hidden
            className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-white/10 sm:left-[calc(50%-0.5px)] sm:w-px"
          >
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-neon-cyan via-neon-violet to-transparent"
              style={{ scaleY: lineScale }}
            />
          </div>

          <ol className="space-y-10 sm:space-y-14">
            {EXPERIENCES.map((experience, index) => {
              const right = index % 2 === 1;
              return (
                <li key={experience.id} className="relative">
                  {/* marker */}
                  <motion.span
                    aria-hidden
                    className="absolute -left-8 top-1.5 grid h-[23px] w-[23px] place-items-center rounded-full border border-neon-cyan/40 bg-ink-950 sm:left-1/2 sm:-translate-x-1/2"
                    style={{ scale: dotScale }}
                  >
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border border-neon-cyan/40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_2px_rgba(56,225,255,0.7)]" />
                  </motion.span>

                  <motion.article
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className={`sm:w-[calc(50%-2.25rem)] ${right ? 'sm:ml-[calc(50%+2.25rem)]' : 'sm:mr-[calc(50%+2.25rem)]'}`}
                  >
                    <div className="glass glass-hover group overflow-hidden p-5 sm:p-6">
                      <span
                        aria-hidden
                        className={`absolute left-0 top-6 h-12 w-px ${
                          experience.status === 'Ongoing' ? 'bg-neon-mint' : 'bg-neon-cyan'
                        }`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-neon-cyan">
                            {experience.status === 'Ongoing' ? (
                              <Timer size={16} aria-hidden />
                            ) : experience.type === 'Virtual Program' ? (
                              <GraduationCap size={16} aria-hidden />
                            ) : experience.type === 'Technical Training' ? (
                              <Layers3 size={16} aria-hidden />
                            ) : (
                              <Briefcase size={16} aria-hidden />
                            )}
                          </span>
                          <h3 className="text-base font-semibold text-white">{experience.org}</h3>
                        </div>
                        <span
                          className={`chip font-mono text-[10px] uppercase tracking-[0.14em] ${
                            experience.status === 'Ongoing'
                              ? 'border-neon-mint/25 bg-neon-mint/[0.07] text-neon-mint'
                              : 'border-neon-cyan/20 bg-neon-cyan/[0.05] text-neon-cyan'
                          }`}
                        >
                          {experience.status}
                        </span>
                      </div>

                      <p className="mt-4 text-sm font-medium text-neon-cyan/90">{experience.role}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]">
                        <span className="num text-slate-400">{experience.duration}</span>
                        <span aria-hidden className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="font-mono uppercase tracking-[0.12em] text-slate-500">{experience.type}</span>
                      </div>

                      {experience.certificateDate ? (
                        <p className="mt-2 text-[12px] text-slate-500">
                          Certificate date: <span className="num text-slate-300">{experience.certificateDate}</span>
                        </p>
                      ) : null}

                      {experience.summary ? (
                        <p className="mt-3.5 text-[13.5px] leading-relaxed text-slate-400">{experience.summary}</p>
                      ) : null}

                      {experience.trainingDomains ? (
                        <div className="mt-4">
                          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            Training domains
                          </p>
                          <ul className="flex flex-wrap gap-2">
                            {experience.trainingDomains.map((domain) => (
                              <li key={domain} className="chip border-neon-violet/20 bg-neon-violet/[0.06] text-slate-200">
                                {domain}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {experience.outcomes.length ? (
                        <ul className="mt-4 space-y-2">
                          {experience.outcomes.map((outcome) => (
                            <li key={outcome} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-300/85">
                              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-neon-violet" aria-hidden />
                              {outcome}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
                        {experience.tech.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {experience.certificateUrl ? (
                        <a
                          href={experience.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-ghost mt-5 w-full sm:w-auto"
                        >
                          View Certificate
                          <ExternalLink size={15} aria-hidden />
                        </a>
                      ) : null}
                    </div>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
