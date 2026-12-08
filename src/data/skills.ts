/**
 * SKILLS — EDIT HERE
 * Labels and hints are translated in src/data/i18n.ts.
 * Add confirmed numbers to skillLevels to show percentages.
 * Empty by default: no invented proficiency levels.
 */

export type SkillId =
  | 'python'
  | 'javascript'
  | 'html'
  | 'css'
  | 'react'
  | 'frontend'
  | 'responsive'
  | 'pythonAutomation'
  | 'telegramBots'
  | 'api'
  | 'networks'
  | 'tcpip'
  | 'cisco'
  | 'signal'
  | 'arduino'
  | 'iot'
  | 'microprocessors'
  | 'matlab'
  | 'speech'
  | 'tts'
  | 'aiIntegration'

export type SkillGroupId = 'programming' | 'development' | 'automation' | 'telecom' | 'engineering' | 'ai'

export type SkillGroup = {
  id: SkillGroupId
  skills: readonly SkillId[]
}

export const skillGroups: readonly SkillGroup[] = [
  { id: 'programming', skills: ['python', 'javascript', 'html', 'css'] },
  { id: 'development', skills: ['react', 'frontend', 'responsive'] },
  { id: 'automation', skills: ['pythonAutomation', 'telegramBots', 'api'] },
  { id: 'telecom', skills: ['networks', 'tcpip', 'cisco', 'signal'] },
  { id: 'engineering', skills: ['arduino', 'iot', 'microprocessors', 'matlab'] },
  { id: 'ai', skills: ['speech', 'tts', 'aiIntegration'] },
]

/** Example: { python: 80, react: 65 }. Only confirmed values should be added. */
export const skillLevels: Partial<Record<SkillId, number>> = {}
