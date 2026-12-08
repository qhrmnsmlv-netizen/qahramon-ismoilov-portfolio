import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin, MoveUpRight } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { site } from '../data/site'

export function Hero() {
  const { t } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -44])
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-12 pt-28 md:items-center md:pb-16 md:pt-32"
    >
      <div className="grid-veil pointer-events-none absolute inset-0 opacity-50" />
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        className="pointer-events-none absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-accent/5 blur-[120px]"
      />

      <div className="shell relative z-10 w-full">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-8 flex items-center justify-between border-b border-white/10 pb-4 font-display text-[0.6rem] tracking-[0.24em] text-white/45 uppercase md:mb-10"
        >
          <span>{t.hero.overlineLeft}</span>
          <span className="hidden sm:inline">{t.hero.overlineRight}</span>
        </motion.div>

        <div className="relative">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="hero-name relative z-10 select-none text-white"
          >
            <span className="block">{site.displayName[0]}</span>
            <span className="hero-name-outline block md:ml-[15%]">{site.displayName[1]}</span>
          </motion.h1>

          <motion.div
            style={reduce ? undefined : { y: portraitY }}
            initial={reduce ? false : { opacity: 0, scale: 0.93, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.34, ease }}
            className="float-y relative z-20 mx-auto mt-8 w-[min(72vw,290px)] md:absolute md:right-[7%] md:top-[2%] md:mx-0 md:mt-0 md:w-[clamp(250px,24vw,340px)]"
          >
            <div className="arch scan relative aspect-[4/5] overflow-hidden border border-white/20 bg-[#111111] shadow-[0_40px_100px_rgba(0,0,0,.55)]">
              <img
                src={site.portrait}
                alt={t.hero.portraitAlt}
                className="h-full w-full object-cover"
                style={{ objectPosition: '64% 45%' }}
                width="1672"
                height="941"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-3 rounded-[inherit] border border-white/10" />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[0.56rem] tracking-[0.22em] text-white/55 uppercase">
                {site.name}
              </span>
            </div>

            <div className="absolute -right-4 top-10 hidden h-24 w-24 items-center justify-center md:flex">
              <svg viewBox="0 0 100 100" className="arrow-orbit absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(112,255,112,.28)" strokeWidth="1" strokeDasharray="4 7" />
              </svg>
              <MoveUpRight size={26} className="accent" strokeWidth={1.2} />
            </div>

            <div className="glass absolute -left-8 top-[22%] hidden rounded-full px-3 py-2 md:block">
              <span className="eyebrow !text-[0.5rem]">{t.hero.identityTag}</span>
            </div>
            <div className="glass absolute -left-10 bottom-[18%] hidden rounded-full px-3 py-2 md:block">
              <span className="eyebrow !text-[0.5rem]">{t.hero.stackTag}</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-7 md:mt-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="glass max-w-2xl rounded-3xl p-6 md:p-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <span className="eyebrow accent">{t.hero.who}</span>
            </div>
            <h2 className="font-display text-lg font-semibold leading-snug tracking-tight md:text-2xl">
              {t.hero.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-[0.95rem]">
              {t.hero.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary">
                {t.hero.projectsButton} <ArrowUpRight size={15} />
              </a>
              <a href="#contact" className="btn btn-ghost">
                {t.hero.contactButton}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="hidden flex-col items-end gap-6 md:flex"
          >
            <div className="glass-soft flex items-center gap-3 rounded-full px-4 py-2.5">
              <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
              <span className="font-display text-[0.66rem] tracking-[0.12em] uppercase">{t.identity.field}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/45">
              <MapPin size={13} /> {t.identity.location}
            </div>
            <a href="#about" className="group flex flex-col items-center gap-2 text-white/45 transition-colors hover:text-accent">
              <span className="eyebrow !text-[0.53rem]">{t.hero.scroll}</span>
              <span className="relative h-12 w-px overflow-hidden bg-white/20">
                <span className="absolute inset-x-0 top-0 h-4 animate-[floatY_2.4s_ease-in-out_infinite] bg-accent" />
              </span>
              <ArrowDown size={13} />
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-y border-white/10 bg-black/20 py-3 backdrop-blur-sm">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {t.roles.map((role) => (
                <span key={`${copy}-${role}`} className="flex items-center gap-8 px-6">
                  <span className="font-display text-[0.7rem] tracking-[0.2em] text-white/55 uppercase">{role}</span>
                  <span className="accent">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
