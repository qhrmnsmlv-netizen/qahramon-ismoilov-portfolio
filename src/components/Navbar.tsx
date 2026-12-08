import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { site } from '../data/site'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const reduce = useReducedMotion()

  const links = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.room, href: '#digital-room' },
    { label: t.nav.vision, href: '#vision' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.contact, href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -62% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-[#202020]/85 backdrop-blur-xl' : ''
      }`}
    >
      <nav className="shell flex h-[74px] items-center justify-between gap-3" aria-label={t.nav.aria}>
        <a href="#home" className="group flex items-center gap-3">
          <span className="display text-2xl font-bold leading-none">
            {site.initials}<span className="accent">.</span>
          </span>
          <span className="hidden h-8 w-px bg-white/20 sm:block" />
          <span className="eyebrow hidden !text-[0.57rem] sm:block">{t.nav.portfolio}</span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const id = link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-full px-2.5 py-2 font-display text-[0.66rem] font-medium tracking-[0.1em] uppercase transition-colors ${
                  active === id ? 'text-accent' : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full border border-accent/25 bg-accent/5"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-display text-[0.68rem] font-semibold tracking-[0.12em] uppercase transition-colors hover:border-accent hover:text-accent md:inline-flex"
          >
            {t.nav.letsTalk} <ArrowUpRight size={14} />
          </a>
          <LanguageSwitcher />
          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 lg:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="glass overflow-hidden border-x-0 border-b-0 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="shell flex flex-col py-6">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-display text-lg uppercase tracking-tight text-white/80 transition-colors hover:text-accent"
                >
                  <span>{link.label}</span>
                  <span className="eyebrow">0{index + 1}</span>
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-7">
                {t.nav.startConversation} <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
