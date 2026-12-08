import { defaultLighting, lightZones, type LightingSettings } from './types'

const STORAGE_KEY = 'qahramon-digital-room-lighting-v1'

const HEX = /^#[0-9a-f]{6}$/i

function clamp(value: unknown, fallback: number) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(1, Math.max(0, value))
    : fallback
}

function validColor(value: unknown, fallback: string) {
  return typeof value === 'string' && HEX.test(value) ? value : fallback
}

export function loadLighting(): LightingSettings {
  const result: LightingSettings = {
    enabled: defaultLighting.enabled,
    room: { ...defaultLighting.room },
    tv: { ...defaultLighting.tv },
    desk: { ...defaultLighting.desk },
    pc: { ...defaultLighting.pc },
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return result
    const parsed = JSON.parse(raw) as Partial<LightingSettings>
    if (typeof parsed.enabled === 'boolean') result.enabled = parsed.enabled
    for (const zone of lightZones) {
      const stored = parsed[zone]
      if (!stored) continue
      result[zone] = {
        color: validColor(stored.color, defaultLighting[zone].color),
        intensity: clamp(stored.intensity, defaultLighting[zone].intensity),
      }
    }
  } catch {
    // Storage can be unavailable or contain invalid JSON — defaults are safe.
  }

  return result
}

export function saveLighting(settings: LightingSettings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}

export function clearStoredLighting() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors; in-memory state still resets.
  }
}
