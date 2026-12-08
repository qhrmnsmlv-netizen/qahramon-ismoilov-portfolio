import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { site } from '../data/site'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-white/10 py-8">
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xl font-bold tracking-tight">
            {site.initials}<span className="accent">.</span>
          </p>
          <p className="mt-1 text-xs text-white/60">
            © {new Date().getFullYear()} {site.name}. {t.footer.built}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="eyebrow transition-colors hover:text-accent">{t.footer.about}</a>
          <a href="#projects" className="eyebrow transition-colors hover:text-accent">{t.footer.projects}</a>
          <a href="#vision" className="eyebrow transition-colors hover:text-accent">{t.footer.vision}</a>
          <a href="#contact" className="inline-flex items-center gap-1.5 eyebrow transition-colors hover:text-accent">
            {t.footer.contact} <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </footer>
  )
}
