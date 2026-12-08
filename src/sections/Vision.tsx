import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { ProjectDialog } from '../components/ProjectDialog'
import { ProjectPreview } from '../components/ProjectPreview'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLanguage } from '../context/LanguageContext'
import { visionProjects, type Project } from '../data/projects'

export function Vision() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="vision" className="section">
      <div className="shell">
        <SectionHeading
          index="04"
          kicker={t.vision.kicker}
          title={t.vision.title}
          description={t.vision.description}
          aside={<span className="eyebrow">{t.vision.aside}</span>}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visionProjects.map((project, index) => {
            const content = t.visionItems[project.id as keyof typeof t.visionItems]
            return (
              <Reveal
                key={project.id}
                className="min-w-0"
                delay={(index % 3) * 0.06}
              >
                <article
                  className={`glass lift relative flex h-full flex-col overflow-hidden rounded-[26px] p-5 md:p-6 ${
                    index === 0 ? 'xl:col-span-2' : ''
                  }`}
                >
                  <span className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-dashed border-accent/15" />
                  <div className={index === 0 ? 'min-h-[220px]' : ''}>
                    <ProjectPreview kind={project.preview} />
                  </div>

                  <div className="flex flex-1 flex-col pt-6">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <span className="eyebrow accent">{t.common.project} {project.number}</span>
                      <span className="chip !text-[0.58rem]">{content.status}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                      {content.title}
                    </h3>
                    <p className="accent mt-1 font-display text-xs tracking-wide">{content.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{content.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="chip !text-[0.56rem]">
                          {t.tech[tech as keyof typeof t.tech]}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                      <button type="button" onClick={() => setSelected(project)} className="btn btn-primary">
                        {t.common.viewDetails} <ArrowUpRight size={15} />
                      </button>
                      <Sparkles size={16} className="text-white/25" aria-hidden="true" />
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="min-w-0">
          <p className="mt-8 text-center text-xs text-white/35">{t.vision.note}</p>
        </Reveal>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
