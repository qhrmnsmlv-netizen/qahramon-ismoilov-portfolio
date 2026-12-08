export type LightZone = 'room' | 'tv' | 'desk' | 'pc'

export type ZoneSettings = {
  color: string
  intensity: number
}

export type LightingSettings = {
  enabled: boolean
  room: ZoneSettings
  tv: ZoneSettings
  desk: ZoneSettings
  pc: ZoneSettings
}

export const defaultLighting: LightingSettings = {
  enabled: true,
  room: { color: '#ff4fa3', intensity: 0.55 },
  tv: { color: '#6a5cff', intensity: 0.85 },
  desk: { color: '#35e0ff', intensity: 0.72 },
  pc: { color: '#ff8a3d', intensity: 0.78 },
}

export const lightZones: LightZone[] = ['room', 'tv', 'desk', 'pc']

export type TvTargetId = 'about' | 'skills' | 'projects' | 'experience' | 'services' | 'contact'

export const tvTargets: { id: TvTargetId; hash: string }[] = [
  { id: 'about', hash: '#about' },
  { id: 'skills', hash: '#skills' },
  { id: 'projects', hash: '#projects' },
  { id: 'experience', hash: '#experience' },
  { id: 'services', hash: '#services' },
  { id: 'contact', hash: '#contact' },
]
