/**
 * PROJECT STRUCTURE — EDIT HERE
 * All project words are translated centrally in src/data/i18n.ts.
 * No repository, live URL or screenshot is added until it is real.
 */

export type PreviewKind = 'voice' | 'bot' | 'iot' | 'network' | 'matlab' | 'cloud' | 'ai'

export type ProjectStatus = 'personal' | 'concept' | 'academic' | 'experimental' | 'planned'

export type Project = {
  id: string
  number: string
  status: ProjectStatus
  preview: PreviewKind
  tech: readonly string[]
}

type ProjectList = readonly Project[]

export const projects: ProjectList = [
  {
    id: 'alisa',
    number: '01',
    status: 'personal',
    preview: 'voice',
    tech: ['windows', 'speech', 'voice', 'desktopAutomation'],
  },
  {
    id: 'qiSlayd',
    number: '02',
    status: 'concept',
    preview: 'bot',
    tech: ['telegram', 'documentGeneration', 'automation'],
  },
  {
    id: 'network',
    number: '03',
    status: 'academic',
    preview: 'network',
    tech: ['cisco', 'lan', 'dhcp', 'vpn'],
  },
  {
    id: 'matlab',
    number: '04',
    status: 'academic',
    preview: 'matlab',
    tech: ['matlab', 'simulation', 'signalViz'],
  },
  {
    id: 'iot',
    number: '05',
    status: 'experimental',
    preview: 'iot',
    tech: ['arduino', 'sensors', 'electronics'],
  },
]

export const visionProjects: ProjectList = [
  {
    id: 'alisa2',
    number: '01',
    status: 'planned',
    preview: 'voice',
    tech: ['ai', 'speech', 'automation'],
  },
  {
    id: 'qiCloud',
    number: '02',
    status: 'planned',
    preview: 'cloud',
    tech: ['cloud', 'web', 'automation'],
  },
  {
    id: 'smartIot',
    number: '03',
    status: 'planned',
    preview: 'iot',
    tech: ['devices', 'iot', 'automation'],
  },
  {
    id: 'aiWeb',
    number: '04',
    status: 'planned',
    preview: 'ai',
    tech: ['web', 'ai'],
  },
  {
    id: 'telecom',
    number: '05',
    status: 'planned',
    preview: 'network',
    tech: ['telecom', 'lan', 'iot'],
  },
]
