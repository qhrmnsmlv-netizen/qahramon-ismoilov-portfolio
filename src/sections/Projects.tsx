import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { ProjectDialog } from '../components/ProjectDialog'
import { ProjectPreview } from '../components/ProjectPreview'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLanguage } from '../context/LanguageContext'
import { projects, type Project } from '../data/projects'

export function Projects() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHeading
          index="03"
          kicker={t.projects.kicker}
          title={t.projects.title}
          description={t.projects.description}
          aside={<span className="eyebrow">{t.projects.aside}</span>}
        />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => {
            const content = t.projectItems[project.id as keyof typeof t.projectItems]
            return (
              <Reveal
                key={project.id}
                className="min-w-0"
                delay={(index % 2) * 0.07}
              >
                <article
                  className={`glass lift h-full rounded-[26px] p-5 md:p-6 ${
                    index === 0 ? 'lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-8' : ''
                  }`}
                >
                  <div className={index === 0 ? 'h-full min-h-[240px]' : ''}>
                    <ProjectPreview kind={project.preview} />
                  </div>

                  <div className="flex flex-col pt-6 lg:pt-0">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <span className="eyebrow accent">{t.common.project} {project.number}</span>
                      <span className="chip !text-[0.58rem]">{content.status}</span>
                    </div>

                    <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                      {content.title}
                    </h3>
                    <p className="accent mt-1 font-display text-sm tracking-wide">{content.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{content.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="chip !text-[0.56rem]">
                          {t.tech[tech as keyof typeof t.tech]}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap gap-3 pt-7">
                      <button type="button" onClick={() => setSelected(project)} className="btn btn-primary">
                        {t.common.viewDetails} <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="min-w-0">
          <p className="mt-8 text-center text-xs text-white/35">{t.projects.note}</p>
        </Reveal>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
