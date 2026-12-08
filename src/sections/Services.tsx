import { Bot, Cpu, Globe2, Send, Sparkles, Wrench } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLanguage } from '../context/LanguageContext'

const icons = [Globe2, Send, Wrench, Sparkles, Cpu, Bot]

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="section">
      <div className="shell">
        <SectionHeading
          index="07"
          kicker={t.services.kicker}
          title={t.services.title}
          description={t.services.description}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, index) => {
            const Icon = icons[index]
            return (
              <Reveal className="min-w-0" key={service.title} delay={(index % 3) * 0.06}>
                <article className="glass lift group relative h-full overflow-hidden rounded-[24px] p-7">
                  <span className="pointer-events-none absolute -right-10 -top-10 font-display text-[7rem] font-bold leading-none text-white/[0.035] transition-colors group-hover:text-accent/10">
                    0{index + 1}
                  </span>
                  <div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl border border-accent/25 bg-accent/5 text-accent transition-transform duration-500 group-hover:rotate-6">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className="chip !text-[0.55rem]">{tag}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
