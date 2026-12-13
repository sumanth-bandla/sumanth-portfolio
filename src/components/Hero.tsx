import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { EASE } from '../lib/motion';
import { PROFILE } from '../data/site';
import { useIsMobile, usePageVisible } from '../lib/hooks';
import { SocialLinks } from './SocialLinks';

const HeroCanvas = lazy(() => import('./three/HeroCanvas').then((module) => ({ default: module.HeroCanvas })));

const fade = {
  hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, delay: 0.12 + i * 0.09, ease: EASE },
  }),
};

export function Hero() {
  const isMobile = useIsMobile();
  const pageVisible = usePageVisible();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const portraitX = useSpring(0, { stiffness: 90, damping: 22, mass: 0.4 });
  const portraitY = useSpring(0, { stiffness: 90, damping: 22, mass: 0.4 });

  useEffect(() => setMounted(true), []);

  const quality = isMobile ? 'low' : 'high';
  const resumeHref = `${import.meta.env.BASE_URL}resume.pdf`;
  const photoSrc = `${import.meta.env.BASE_URL}images/sumanth-cutout.png`;
  const initial = reduce ? false : 'hidden';

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-14 pt-24 sm:pt-28 lg:flex lg:min-h-[100svh] lg:items-center lg:py-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(55%_70%_at_76%_48%,rgba(74,144,194,0.12),transparent_70%),radial-gradient(48%_58%_at_77%_47%,rgba(216,182,106,0.16),transparent_70%),radial-gradient(80%_70%_at_15%_0%,rgba(255,255,255,0.035),transparent_65%)]" />
        <div className="absolute inset-0 bg-grid-fade bg-[size:64px_64px] opacity-[0.16] [mask-image:radial-gradient(70%_65%_at_55%_45%,black,transparent_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute right-[-0.04em] top-[24%] z-0 hidden select-none text-right font-display text-[clamp(7rem,15vw,17rem)] font-bold leading-[0.82] tracking-[-0.09em] text-white/[0.015] lg:block"
      >
        SUMANTH
        <span className="block">BANDLA</span>
      </span>

      <div className="container-x relative grid w-full items-center gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10 xl:gap-14">
        <div className="relative z-10 order-1">
          <div className="max-w-2xl">
            <motion.div
              variants={fade}
              custom={0}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#d7b66d]/25 bg-[#d7b66d]/[0.06] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d7b66d] shadow-[0_0_10px_2px_rgba(215,182,109,0.45)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#dfc78f]">
                Open to internships &amp; analytics work
              </span>
            </motion.div>

            <motion.p
              variants={fade}
              custom={1}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#d7b66d] sm:text-sm"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              variants={fade}
              custom={2}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mt-3 font-display text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.25rem] xl:text-[4.8rem]"
            >
              Sumanth
              <span className="mt-1 block bg-gradient-to-r from-[#f3e5bd] via-[#d7b66d] to-[#a9823f] bg-clip-text text-transparent">
                Bandla.
              </span>
            </motion.h1>

            <motion.p
              variants={fade}
              custom={3}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mt-6 max-w-lg text-sm font-medium leading-relaxed text-slate-200 sm:text-base"
            >
              B.Tech Computer Science &amp; Engineering
              <span className="block text-slate-400">(Data Science)</span>
            </motion.p>

            <motion.p
              variants={fade}
              custom={4}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mt-4 max-w-xl text-[12px] font-medium uppercase leading-relaxed tracking-[0.1em] text-[#d7b66d]/90 sm:text-[13px]"
            >
              Aspiring Data Analyst <span className="text-slate-600">|</span> Data Science Enthusiast{' '}
              <span className="text-slate-600">|</span> Technology Explorer
            </motion.p>

            <motion.blockquote
              variants={fade}
              custom={5}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mt-6 max-w-lg border-l border-[#d7b66d]/60 pl-4 font-display text-[15px] italic leading-relaxed text-slate-300 sm:text-base"
            >
              “Building Knowledge. Creating Impact. Exploring What&apos;s Next.”
            </motion.blockquote>

            <motion.div
              variants={fade}
              custom={6}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e7d4a9] via-[#d7b66d] to-[#bd934c] px-5 py-3 text-sm font-semibold text-[#17130b] shadow-[0_12px_34px_-14px_rgba(215,182,109,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-12px_rgba(215,182,109,0.7)]"
              >
                View My Projects
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d7b66d]/30 bg-white/[0.025] px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-300 hover:border-[#d7b66d]/60 hover:bg-[#d7b66d]/[0.07] hover:text-white"
              >
                Explore My Journey
              </a>
              <a
                href={resumeHref}
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-medium text-slate-300 transition-colors duration-300 hover:border-white/25 hover:text-white"
              >
                <Download size={15} aria-hidden />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              variants={fade}
              custom={7}
              initial={initial}
              animate={mounted ? 'show' : undefined}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <SocialLinks size={17} />
              <div className="hidden h-7 w-px bg-white/10 sm:block" />
              <div className="flex items-center gap-2 text-[12px] text-slate-400">
                <MapPin size={14} className="text-[#d7b66d]/80" aria-hidden />
                {PROFILE.location}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          variants={fade}
          custom={3}
          initial={initial}
          animate={mounted ? 'show' : undefined}
          onPointerMove={(event) => {
            if (event.pointerType !== 'mouse' || reduce) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            portraitX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 8);
            portraitY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 6);
          }}
          onPointerLeave={() => {
            portraitX.set(0);
            portraitY.set(0);
          }}
          className="relative order-2 mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0 lg:max-w-none"
        >
          <motion.div className="relative" style={{ x: portraitX, y: portraitY }}>
            <div className="pointer-events-none absolute inset-[-12%] z-0 opacity-40 mix-blend-screen" aria-hidden>
              <Suspense fallback={null}>
                <HeroCanvas quality={quality} paused={!pageVisible || !mounted || reduce === true} />
              </Suspense>
            </div>
            <svg
              aria-hidden
              viewBox="0 0 600 800"
              fill="none"
              className="pointer-events-none absolute inset-[-8%] z-[1] h-[116%] w-[116%] opacity-50"
            >
              <defs>
                <linearGradient id="podium-top" x1="0" x2="1" y1="0" y2="1">
                  <stop stopColor="#F5D991" stopOpacity=".22" />
                  <stop offset="1" stopColor="#101827" stopOpacity=".04" />
                </linearGradient>
              </defs>
              <path
                d="M56 190 156 112 248 168 336 94 451 152 544 84M74 402l104-96 106 64 92-112 118 68 70-60M54 624l112-94 96 76 100-102 96 74 94-72M156 112l22 194m70-138 36 202m52-276-2 196m117-138 1 190M166 530l12-224m84 300 22-140m78 38 14-216m82 292 34-218"
                stroke="#4A90C2"
                strokeOpacity=".36"
                strokeWidth="1"
              />
              <path d="m248 168 26 202m92-276-2 196m118-138 1 190" stroke="#D8B66A" strokeOpacity=".28" strokeWidth="1" />
              <path
                d="M20 654c94-52 120 34 204-1s118-8 186 5 111-5 170-54"
                stroke="#D8B66A"
                strokeOpacity=".3"
                strokeWidth="1"
              />
              <path d="M24 690 86 660l58 24-62 32Z" fill="url(#podium-top)" stroke="#D8B66A" strokeOpacity=".38" />
              <path d="M24 690v48l58 27v-49m0 49 62-32v-49" fill="#101827" fillOpacity=".3" stroke="#D8B66A" strokeOpacity=".26" />
              <path d="m438 682 52-28 68 28-54 31Z" fill="url(#podium-top)" stroke="#D8B66A" strokeOpacity=".35" />
              <path d="M438 682v42l66 30v-41m0 41 54-31v-41" fill="#101827" fillOpacity=".26" stroke="#D8B66A" strokeOpacity=".24" />
              <path d="M470 200v-31h4v31m8 0v-45h4v45m8 0v-24h4v24m8 0v-39h4v39" fill="#D8B66A" fillOpacity=".52" />
              <text x="400" y="248" fill="#D8B66A" fillOpacity=".65" fontSize="10" letterSpacing="1.8">
                DATA ANALYTICS
              </text>
              <text x="62" y="434" fill="#D8B66A" fillOpacity=".55" fontSize="10" letterSpacing="1.8">
                AI · DATA
              </text>
              {[
                [56, 190],
                [156, 112],
                [248, 168],
                [336, 94],
                [451, 152],
                [544, 84],
                [74, 402],
                [178, 306],
                [284, 370],
                [376, 258],
                [494, 326],
                [54, 624],
                [166, 530],
                [262, 606],
                [362, 504],
                [458, 578],
                [552, 506],
              ].map(([cx, cy], index) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r={index % 4 === 0 ? 3 : 2}
                  fill={index % 3 === 0 ? '#D8B66A' : '#4A90C2'}
                  fillOpacity=".75"
                />
              ))}
            </svg>
            <motion.div
              aria-hidden
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute left-1/2 top-[42%] z-[2] aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d8b66a]/35 shadow-[0_0_24px_rgba(216,182,106,0.12)]"
            >
              <span className="absolute inset-3 rounded-full border border-dashed border-[#4a90c2]/30" />
              <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#f5d991] shadow-[0_0_14px_4px_rgba(245,217,145,0.4)]" />
            </motion.div>
            <div
              className="pointer-events-none absolute inset-x-[12%] top-[12%] z-[2] aspect-square rounded-full bg-[radial-gradient(circle,rgba(216,182,106,0.20),rgba(74,144,194,0.06)_45%,transparent_72%)] blur-2xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-[8%] top-[4%] bottom-[2%] z-[2] rounded-t-[48%] border border-[#d7b66d]/20 border-b-0"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-[18%] bottom-[3%] z-[2] h-[12%] rounded-full bg-[radial-gradient(ellipse,rgba(216,182,106,0.22),transparent_72%)] blur-xl"
              aria-hidden
            />
            <img
              src={photoSrc}
              alt="Full-length portrait of Sumanth Bandla in a dark suit."
              width={768}
              height={1024}
              loading="eager"
              decoding="async"
              className="relative z-[3] block aspect-[3/4] h-auto w-full object-contain object-center drop-shadow-[0_0_12px_rgba(216,182,106,0.26)] drop-shadow-[0_24px_36px_rgba(0,0,0,0.62)] lg:mx-auto lg:max-h-[82svh] lg:max-w-full lg:w-auto"
            />
            <div className="pointer-events-none absolute inset-x-[13%] bottom-0 z-[4] h-px bg-gradient-to-r from-transparent via-[#d7b66d]/55 to-transparent" aria-hidden />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : undefined}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition-colors hover:text-[#d7b66d] lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
