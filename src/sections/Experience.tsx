import { BookOpen, CircuitBoard, Network, University } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLanguage } from '../context/LanguageContext'

const icons = [University, BookOpen, CircuitBoard, Network]

export function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeading
          index="05"
          kicker={t.experience.kicker}
          title={t.experience.title}
          description={t.experience.description}
        />

        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal className="min-w-0">
            <div className="glass sticky top-28 h-full overflow-hidden rounded-[26px] p-7 md:p-9">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-accent/15" />
              <span className="eyebrow accent">{t.experience.academicHome}</span>
              <div className="mt-8 font-display text-6xl font-bold tracking-tighter text-white/10">
                FSTU
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-snug">
                {t.identity.university}
              </h3>
              <p className="accent mt-2 font-display text-sm">{t.identity.field}</p>
              <div className="hairline my-7" />
              <p className="text-sm leading-relaxed text-muted">
                {t.experience.academicNote}
              </p>
              <p className="mt-6 text-[0.65rem] leading-relaxed text-white/30">
                {t.experience.omitted}
              </p>
            </div>
          </Reveal>

          <div className="relative pl-8 md:pl-10">
            <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-white/15 md:left-[11px]" />
            <div className="space-y-4">
              {t.experience.timeline.map((item, index) => {
                const Icon = icons[index]
                return (
                  <Reveal className="min-w-0" key={item.title} delay={index * 0.07}>
                    <div className="glass lift relative rounded-[22px] p-6 md:p-7">
                      <span className="absolute -left-[29px] top-7 grid h-4 w-4 place-items-center rounded-full border border-accent/60 bg-[#202020] md:-left-[37px] md:h-6 md:w-6">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/60">
                          <Icon size={16} strokeWidth={1.6} />
                        </span>
                        <span className="eyebrow accent !text-[0.56rem]">{item.period}</span>
                      </div>
                      <h4 className="font-display text-lg font-semibold leading-snug md:text-xl">
                        {item.title}
                      </h4>
                      <p className="accent mt-1 text-[0.78rem]">{item.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
