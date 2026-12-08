import { Sparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../context/LanguageContext'

export function CreativeDNA() {
  const { t } = useLanguage()

  return (
    <section className="section py-0 md:py-0">
      <div className="shell">
        <Reveal className="min-w-0">
          <div className="glass relative overflow-hidden rounded-[30px] p-7 md:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/[0.07] blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full border border-white/5" />

            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="eyebrow accent">{t.creative.eyebrow}</span>
                <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)] font-bold">{t.creative.title}</h2>
              </div>
              <div className="flex items-center gap-3 text-white/45">
                <Sparkles size={16} className="accent" strokeWidth={1.6} />
                <span className="eyebrow">{t.creative.how}</span>
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {t.creative.traits.map((trait, index) => (
                <div
                  key={trait.verb}
                  className="group flex flex-col gap-2 py-5 transition-colors duration-300 md:flex-row md:items-baseline md:gap-8 md:py-6"
                >
                  <span className="eyebrow w-10 shrink-0 !text-[0.56rem]">0{index + 1}</span>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-white/30 transition-colors duration-300 group-hover:text-accent md:min-w-[13ch] md:text-5xl lg:text-6xl">
                    {trait.verb}
                  </h3>
                  <p className="font-display text-lg tracking-tight text-white/75 transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
                    {trait.object}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
