import { Network, Sparkles } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';

const EVENTS = [
  {
    id: 'jignasa',
    category: 'Culture · Vijayawada',
    title: 'Jignasa Vijayawada Utsava 2026',
    description: 'Celebrating Vijayawada through its culture, traditions and festive spirit.',
    image: '/images/jignasa-vijayawada-utsava.svg',
    monogram: 'JV',
    icon: Sparkles,
    treatment: 'festival',
  },
  {
    id: 'pan-iit',
    category: 'Summit · Andhra Pradesh',
    title: 'Pan IIT Andhra Pradesh Summit 2026',
    description: 'An editorial event feature for the Pan IIT Andhra Pradesh Summit 2026.',
    image: '/images/pan-iit-andhra-pradesh-summit-2026.png',
    monogram: 'PI',
    icon: Network,
    treatment: 'summit',
  },
] as const;

export function Events() {
  return (
    <Section id="events">
      <div className="container-x">
        <Reveal>
          <header className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#d7b66d]">
                Events · 2026
              </span>
              <span aria-hidden className="h-px w-10 bg-gradient-to-r from-[#d7b66d]/70 to-transparent" />
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Moments worth bringing together.
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400">
              Two distinctive 2026 event spotlights, presented in a premium black-and-gold visual style.
            </p>
          </header>
        </Reveal>

        <div className="mt-12 grid gap-5 xl:grid-cols-2">
          {EVENTS.map((event, index) => {
            const Icon = event.icon;
            return (
              <Reveal key={event.id} delay={index * 0.1} className="h-full">
                <article className="group relative grid h-full overflow-hidden rounded-[1.6rem] border border-[#d7b66d]/20 bg-[#090909] shadow-[0_24px_70px_-38px_rgba(0,0,0,0.95)] transition-all duration-500 hover:-translate-y-1 hover:border-[#d7b66d]/45 hover:shadow-[0_30px_80px_-34px_rgba(175,133,54,0.22)] sm:grid-cols-[0.82fr_1.18fr]">
                  <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden border-b border-[#d7b66d]/15 bg-white p-6 sm:min-h-[300px] sm:border-b-0 sm:border-r">
                    <div className="pointer-events-none absolute inset-3 rounded-[1.15rem] border border-[#d7b66d]/15 transition-colors duration-500 group-hover:border-[#d7b66d]/30" />
                    {event.image ? (
                      <img
                        src={event.image}
                        alt={`${event.title} event poster`}
                        className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    ) : (
                      <div aria-hidden className="pointer-events-none absolute -right-10 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full border border-[#d7b66d]/15 transition-transform duration-700 group-hover:rotate-12">
                        <span className="absolute inset-5 rounded-full border border-[#d7b66d]/10" />
                        <span className="absolute inset-10 rounded-full border border-dashed border-[#d7b66d]/20" />
                        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6c77e] shadow-[0_0_22px_5px_rgba(215,182,109,0.3)]" />
                      </div>
                    )}
                    {!event.image ? <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d7b66d]/70">
                        Event No. 0{index + 1}
                      </span>
                      <Icon size={17} strokeWidth={1.5} className="text-[#d7b66d]" aria-hidden />
                    </div> : null}
                    {!event.image ? <div className="relative z-10 mt-12 sm:mt-16">
                      <span className="font-display text-6xl font-semibold tracking-[-0.08em] text-[#e7d4a9]/90 sm:text-7xl">
                        {event.monogram}
                      </span>
                      <div className="mt-2 h-px w-12 bg-gradient-to-r from-[#d7b66d] to-transparent" />
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#d7b66d]/65">
                        {event.category}
                      </p>
                    </div> : null}
                  </div>

                  <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-9">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d7b66d]/70">
                      Featured event
                    </span>
                    <h3 className="mt-4 max-w-md font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[1.7rem]">
                      {event.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">{event.description}</p>
                    <div className="mt-7 flex items-center gap-3 border-t border-[#d7b66d]/15 pt-5">
                      <span className="h-px w-7 bg-[#d7b66d]/70" aria-hidden />
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d7b66d]">
                        2026 · Event spotlight
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
