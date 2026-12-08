import { ArrowUpRight, GraduationCap, Target, Zap } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../context/LanguageContext'
import { projects, visionProjects } from '../data/projects'

export function About() {
  const { t } = useLanguage()

  const stats = [
    { value: String(projects.length).padStart(2, '0'), label: t.about.stats.projects },
    { value: '06', label: t.about.stats.directions },
    { value: '∞', label: t.about.stats.curiosity },
  ]

  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeading
          index="01"
          kicker={t.about.kicker}
          title={t.about.title}
          description={t.about.description}
        />

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="min-w-0">
            <div className="glass relative h-full overflow-hidden rounded-[26px] p-7 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-accent/15" />
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full border border-accent/10" />

              <span className="eyebrow accent">{t.about.profile}</span>
              <p className="mt-7 font-display text-xl leading-[1.5] tracking-tight text-white/90 md:text-[1.65rem]">
                {t.about.lead}
              </p>

              <div className="my-8 h-px w-full bg-white/10" />

              <p className="text-sm leading-relaxed text-muted md:text-[0.95rem]">
                {t.about.goal}
              </p>

              <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-semibold md:text-3xl">{stat.value}</p>
                    <p className="mt-1 text-[0.63rem] leading-tight tracking-wide text-white/45 uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[0.65rem] text-white/30">
                {projects.length + visionProjects.length} · {t.about.update}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal className="min-w-0" delay={0.08}>
              <div className="glass h-full rounded-[26px] p-7 md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-accent/5 text-accent">
                    <GraduationCap size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <span className="eyebrow">{t.about.education}</span>
                    <p className="font-display text-sm font-semibold">{t.about.academic}</p>
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {t.identity.university}
                </h3>
                <p className="accent mt-1 font-display text-sm">{t.identity.field}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {t.experience.timeline[1].body.split(' · ').map((subject) => (
                    <span key={subject} className="chip">{subject}</span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal className="min-w-0" delay={0.16}>
              <div className="glass h-full rounded-[26px] p-7 md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/70">
                    <Zap size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <span className="eyebrow">{t.about.focus}</span>
                    <p className="font-display text-sm font-semibold">{t.about.focusTitle}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {t.about.focusItems.map((item) => (
                    <div key={item.label} className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <span className="accent w-12 shrink-0 font-display text-[0.68rem] tracking-[0.14em] uppercase">
                        {item.label}
                      </span>
                      <span className="text-sm text-white/70">{item.text}</span>
                    </div>
                  ))}
                </div>
                <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-white/60 uppercase transition-colors hover:text-accent">
                  <Target size={14} /> {t.about.collaborate} <ArrowUpRight size={13} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
