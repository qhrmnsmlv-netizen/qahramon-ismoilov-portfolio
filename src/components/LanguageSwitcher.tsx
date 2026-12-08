import { Globe2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { languages } from '../data/i18n'

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-white/15 bg-white/[0.03] p-0.5"
    >
      <Globe2 size={12} className="mx-1 hidden text-white/40 sm:block" aria-hidden="true" />
      {languages.map((item) => {
        const active = item.code === language
        return (
          <button
            key={item.code}
            type="button"
            title={item.name}
            aria-pressed={active}
            onClick={() => setLanguage(item.code)}
            className={`rounded-full px-1.5 py-1 font-display text-[0.58rem] font-semibold tracking-[0.08em] transition-colors ${
              active ? 'bg-accent text-[#101410]' : 'text-white/45 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
