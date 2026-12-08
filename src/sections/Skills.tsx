import { motion, useReducedMotion } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../context/LanguageContext'
import { skillGroups, skillLevels, type SkillId } from '../data/skills'

export function Skills() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const totalSkills = skillGroups.reduce((sum, group) => sum + group.skills.length, 0)

  return (
    <section id="skills" className="section">
      <div className="shell">
        <SectionHeading
          index="02"
          kicker={t.skills.kicker}
          title={t.skills.title}
          description={t.skills.description}
          aside={<span className="eyebrow">{String(skillGroups.length).padStart(2, '0')} / {totalSkills}</span>}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const copy = t.skillGroups[group.id]
            const labels = copy.skills as unknown as Partial<Record<SkillId, string>>
            return (
              <Reveal key={group.id} className="min-w-0" delay={groupIndex * 0.06}>
                <div className="glass lift h-full rounded-[22px] p-6 md:p-7">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <span className="eyebrow accent">0{groupIndex + 1} / {copy.hint}</span>
                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{copy.title}</h3>
                    </div>
                    <span className="font-display text-xs text-white/30">
                      {String(group.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {group.skills.map((skill, skillIndex) => {
                      const level = skillLevels[skill]
                      return (
                        <div key={skill}>
                          <div className="mb-2 flex items-baseline justify-between gap-3">
                            <span className="text-[0.82rem] text-white/80">{labels[skill] ?? skill}</span>
                            {level !== undefined && (
                              <span className="font-display text-[0.65rem] text-white/35">{level}%</span>
                            )}
                          </div>
                          {level !== undefined && (
                            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                className="h-full rounded-full bg-accent"
                                initial={reduce ? false : { width: 0 }}
                                whileInView={reduce ? undefined : { width: `${level}%` }}
                                viewport={{ once: true }}
                                transition={{
                                  duration: 0.9,
                                  delay: groupIndex * 0.05 + skillIndex * 0.035,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                style={reduce ? { width: `${level}%` } : undefined}
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            )
          })}

          <Reveal className="min-w-0" delay={0.3}>
            <div className="glass relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[22px] border-dashed p-7">
              <div className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-44 rounded-full bg-accent/10 blur-3xl" />
              <span className="eyebrow accent">{t.skills.always}</span>
              <p className="relative font-display text-2xl leading-tight font-semibold tracking-tight md:text-3xl">
                {t.skills.alwaysLead} <span className="accent">{t.skills.alwaysAccent}</span> {t.skills.alwaysTail}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/55">{t.skills.note}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
