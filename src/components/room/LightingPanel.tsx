import { ChevronDown, Focus, Lightbulb, Power, RotateCcw, Save, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'
import type { Translation } from '../../data/i18n'
import { defaultLighting, lightZones, type LightZone, type LightingSettings } from './types'

type PanelText = Translation['room']['panel']

type Props = {
  settings: LightingSettings
  panel: PanelText
  onChange: (next: LightingSettings) => void
  onSave: (settings: LightingSettings) => void
  onResetView: () => void
}

function ZoneControl({
  zone,
  title,
  valueLabel,
  settings,
  onChange,
}: {
  zone: LightZone
  title: string
  valueLabel: string
  settings: LightingSettings
  onChange: (next: LightingSettings) => void
}) {
  const zoneSettings = settings[zone]
  const style = { '--range-color': zoneSettings.color } as CSSProperties

  return (
    <div className="room-zone">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="font-display text-[0.6rem] font-semibold tracking-[0.16em] text-white/75 uppercase">{title}</span>
        <label className="room-swatch" style={{ backgroundColor: zoneSettings.color }} title={title}>
          <input
            type="color"
            value={zoneSettings.color}
            aria-label={`${title} color`}
            onChange={(event) =>
              onChange({
                ...settings,
                [zone]: { ...zoneSettings, color: event.target.value },
              })
            }
          />
        </label>
      </div>
      <input
        className="room-range"
        style={style}
        type="range"
        min={0}
        max={100}
        value={Math.round(zoneSettings.intensity * 100)}
        aria-label={valueLabel}
        onChange={(event) =>
          onChange({
            ...settings,
            [zone]: { ...zoneSettings, intensity: Number(event.target.value) / 100 },
          })
        }
      />
      <div className="mt-1 flex items-center justify-between text-[0.56rem] tracking-[0.08em] text-white/35">
        <span>{valueLabel}</span>
        <span className="font-display tabular-nums text-white/55">{Math.round(zoneSettings.intensity * 100)}%</span>
      </div>
    </div>
  )
}

export function LightingPanel({ settings, panel, onChange, onSave, onResetView }: Props) {
  const [collapsed, setCollapsed] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 1800)
    return () => window.clearTimeout(timer)
  }, [saved])

  const zoneLabels: Record<LightZone, { title: string; value: string }> = {
    room: { title: panel.room, value: panel.roomBrightness },
    tv: { title: panel.tv, value: panel.tvIntensity },
    desk: { title: panel.desk, value: panel.deskIntensity },
    pc: { title: panel.pc, value: panel.pcIntensity },
  }

  const togglePower = () => onChange({ ...settings, enabled: !settings.enabled })

  const applyDefault = () => {
    const next: LightingSettings = {
      enabled: defaultLighting.enabled,
      room: { ...defaultLighting.room },
      tv: { ...defaultLighting.tv },
      desk: { ...defaultLighting.desk },
      pc: { ...defaultLighting.pc },
    }
    onChange(next)
    return next
  }

  if (collapsed) {
    return (
      <div className="room-panel room-panel-collapsed" aria-label={panel.expand}>
        <button type="button" className="flex flex-1 items-center gap-2 px-3 py-2.5 text-left" onClick={() => setCollapsed(false)}>
          <Lightbulb size={15} className="accent" />
          <span className="font-display text-[0.6rem] font-semibold tracking-[0.14em] uppercase">{panel.expand}</span>
          <ChevronDown size={14} className="ml-auto rotate-180 text-white/50" />
        </button>
        <button
          type="button"
          className="room-power-icon"
          aria-label={settings.enabled ? panel.off : panel.on}
          aria-pressed={settings.enabled}
          onClick={togglePower}
        >
          <Power size={14} />
        </button>
      </div>
    )
  }

  return (
    <div className="room-panel" aria-label={panel.title}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/12 bg-white/5">
            <SlidersHorizontal size={15} className="accent" />
          </span>
          <div>
            <p className="font-display text-[0.66rem] font-bold tracking-[0.16em] text-white uppercase">{panel.title}</p>
            <p className="mt-0.5 text-[0.6rem] text-white/40">{panel.subtitle}</p>
          </div>
        </div>
        <button type="button" className="room-icon-button" aria-label={panel.collapse} onClick={() => setCollapsed(true)}>
          <ChevronDown size={15} />
        </button>
      </div>

      <button
        type="button"
        className={`room-power ${settings.enabled ? 'is-on' : ''}`}
        onClick={togglePower}
        aria-pressed={settings.enabled}
      >
        <Power size={14} />
        <span>{panel.main}</span>
        <span className="ml-auto font-display tracking-[0.12em]">{settings.enabled ? panel.on : panel.off}</span>
      </button>

      <div className="mt-4 space-y-4">
        {lightZones.map((zone) => (
          <ZoneControl
            key={zone}
            zone={zone}
            title={zoneLabels[zone].title}
            valueLabel={zoneLabels[zone].value}
            settings={settings}
            onChange={onChange}
          />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" className="room-button" onClick={applyDefault}>
          <Sparkles size={13} /> {panel.defaultPreset}
        </button>
        <button
          type="button"
          className="room-button"
          onClick={() => {
            onSave(applyDefault())
            setSaved(true)
          }}
        >
          <RotateCcw size={13} /> {panel.resetAll}
        </button>
        <button type="button" className="room-button" onClick={onResetView}>
          <Focus size={13} /> {panel.resetView}
        </button>
        <button
          type="button"
          className={`room-button ${saved ? 'is-saved' : ''}`}
          onClick={() => {
            onSave(settings)
            setSaved(true)
          }}
        >
          <Save size={13} /> {saved ? panel.saved : panel.save}
        </button>
      </div>
    </div>
  )
}
