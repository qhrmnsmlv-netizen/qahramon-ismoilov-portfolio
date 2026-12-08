import { useProgress } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { Move3d } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { LightingPanel } from '../components/room/LightingPanel'
import { RoomScene } from '../components/room/RoomScene'
import { loadLighting, saveLighting } from '../components/room/lightingStorage'
import { tvTargets, type TvTargetId } from '../components/room/types'
import { SectionHeading } from '../components/SectionHeading'
import { useLanguage } from '../context/LanguageContext'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

export function DigitalRoom() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [webgl] = useState(supportsWebGL)
  const [settings, setSettings] = useState(loadLighting)
  const [selected, setSelected] = useState<TvTargetId>('about')
  const [resetToken, setResetToken] = useState(0)
  const [ready, setReady] = useState(false)
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const { active, progress } = useProgress()

  const labels = useMemo(
    () => [
      t.room.navItems.about,
      t.room.navItems.skills,
      t.room.navItems.projects,
      t.room.navItems.experience,
      t.room.navItems.services,
      t.room.navItems.contact,
    ],
    [t.room.navItems],
  )

  useEffect(() => {
    saveLighting(settings)
  }, [settings])

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    const onChange = (event: MediaQueryListEvent) => setMobile(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const sections = tvTargets
      .map((target) => document.getElementById(target.id))
      .filter((element): element is HTMLElement => Boolean(element))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setSelected(visible.target.id as TvTargetId)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const navigate = useCallback(
    (id: TvTargetId) => {
      setSelected(id)
      const hash = `#${id}`
      if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
      document.getElementById(id)?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start',
      })
    },
    [reduce],
  )

  const handleReady = useCallback(() => setReady(true), [])
  const handleSave = useCallback((next: typeof settings) => {
    saveLighting(next)
  }, [])
  const handleResetView = useCallback(() => setResetToken((value) => value + 1), [])

  const showLoader = webgl && (!ready || (active && progress < 100))

  return (
    <section id="digital-room" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-veil opacity-30" />
      <div className="shell relative z-10">
        <SectionHeading
          index="04 / Interactive"
          kicker={t.room.kicker}
          title={t.room.title}
          description={t.room.description}
          aside={<span className="chip">{t.room.aside}</span>}
        />

        <div className="room-stage">
          {webgl ? (
            <RoomScene
              settings={settings}
              labels={labels}
              hint={t.room.tvHint}
              status={t.room.tvStatus}
              selected={selected}
              onNavigate={navigate}
              resetToken={resetToken}
              mobile={mobile}
              onReady={handleReady}
            />
          ) : (
            <div className="room-fallback">
              <p className="eyebrow accent">{t.room.aside}</p>
              <h3 className="display mt-3 text-3xl font-bold">{t.room.panel.webglTitle}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{t.room.panel.webglText}</p>
              <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2">
                {tvTargets.map((target, index) => (
                  <button
                    key={target.id}
                    type="button"
                    className="room-fallback-link"
                    onClick={() => navigate(target.id)}
                  >
                    <span className="accent font-display text-xs tracking-[0.14em]">0{index + 1}</span>
                    <span>{labels[index]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {webgl && (
            <LightingPanel
              settings={settings}
              panel={t.room.panel}
              onChange={setSettings}
              onSave={handleSave}
              onResetView={handleResetView}
            />
          )}

          {webgl && (
            <div className="room-stage-footer">
              <span className="inline-flex items-center gap-2">
                <Move3d size={13} className="accent" />
                {t.room.panel.drag}
              </span>
              <button type="button" className="room-reset-view" onClick={handleResetView}>
                {t.room.panel.resetView}
              </button>
            </div>
          )}

          {showLoader && (
            <div className="room-loader" role="status" aria-live="polite">
              <span className="display text-2xl font-bold tracking-tight">QI<span className="accent">.</span></span>
              <div className="mt-4 h-1 w-40 overflow-hidden rounded-full bg-white/15">
                <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${Math.max(8, progress)}%` }} />
              </div>
              <p className="eyebrow mt-3 !text-[0.55rem]">{t.room.panel.loading} · {Math.round(progress)}%</p>
            </div>
          )}
        </div>

        <div className="mt-5">
          <p className="eyebrow mb-3 !text-[0.55rem]">{t.room.panel.quickNav}</p>
          <div className="room-quick-nav">
            {tvTargets.map((target, index) => (
              <button
                key={target.id}
                type="button"
                aria-current={selected === target.id ? 'true' : undefined}
                className={`room-quick-link ${selected === target.id ? 'is-active' : ''}`}
                onClick={() => navigate(target.id)}
              >
                <span className="accent">0{index + 1}</span>
                <span>{labels[index]}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-white/35">{t.room.selectHint}</p>
        </div>
      </div>
    </section>
  )
}
