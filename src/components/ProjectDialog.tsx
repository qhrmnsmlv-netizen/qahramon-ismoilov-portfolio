import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { visionProjects, type Project } from '../data/projects'

type ProjectDialogProps = {
  project: Project | null
  onClose: () => void
}

type ProjectCopy = {
  title: string
  subtitle: string
  description: string
  status: string
  highlights: readonly string[]
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const { t } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!project) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  const planned = visionProjects.some((item) => item.id === project?.id)
  const copy: ProjectCopy | null = project
    ? planned
      ? t.visionItems[project.id as keyof typeof t.visionItems]
      : t.projectItems[project.id as keyof typeof t.projectItems]
    : null

  return (
    <AnimatePresence>
      {project && copy && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="glass my-auto w-full max-w-2xl rounded-3xl p-6 md:p-10"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-8 flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow accent mb-3">{t.common.project} {project.number} / {copy.status}</p>
                <h3 id="project-dialog-title" className="display text-4xl font-bold md:text-5xl">
                  {copy.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{copy.subtitle}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t.common.closeDetails}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-accent hover:text-accent"
              >
                <X size={17} />
              </button>
            </div>

            <p className="text-[0.95rem] leading-relaxed text-white/75">{copy.description}</p>

            <div className="mt-8">
              <p className="eyebrow mb-4">{t.common.highlights}</p>
              <ul className="space-y-3">
                {copy.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/70">
                    <span className="accent mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span key={item} className="chip">{t.tech[item as keyof typeof t.tech]}</span>
              ))}
            </div>

            <div className="mt-9 border-t border-white/10 pt-7">
              <p className="text-xs text-white/40">{t.common.publicLinksNote}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
