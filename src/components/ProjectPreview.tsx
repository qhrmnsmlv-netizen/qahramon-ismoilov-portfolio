import type { ReactNode } from 'react'
import { useLanguage } from '../context/LanguageContext'
import type { PreviewKind } from '../data/projects'

const wave = [14, 26, 42, 58, 30, 70, 46, 20, 62, 36, 52, 24, 44, 16, 32, 12]
const sine = Array.from({ length: 80 }, (_, i) => {
  const x = i * 6
  const y = 70 - Math.sin(i / 5) * 34 - Math.sin(i / 13) * 9
  return `${x},${y.toFixed(1)}`
}).join(' ')

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="scan relative h-full min-h-[230px] overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-5">
      <div className="grid-veil pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
          </div>
          <span className="truncate font-display text-[0.58rem] tracking-[0.2em] text-white/40">
            {label}
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

export function ProjectPreview({ kind }: { kind: PreviewKind }) {
  const { t } = useLanguage()
  const p = t.preview

  if (kind === 'voice') {
    return (
      <Frame label={p.voice}>
        <div className="flex flex-1 flex-col items-center justify-center gap-6">
          <div className="relative grid h-20 w-20 place-items-center rounded-full border border-accent/40 bg-accent/5">
            <span className="absolute inset-2 rounded-full border border-accent/20" />
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="9" y="2.5" width="6" height="12" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
            </svg>
          </div>
          <div className="flex h-14 w-full max-w-[260px] items-end justify-center gap-1">
            {wave.map((h, i) => (
              <span
                key={i}
                className={`w-1.5 rounded-full ${i % 3 === 0 ? 'bg-accent/80' : 'bg-white/25'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <span className="chip !py-1 !text-[0.55rem]">UZ</span>
            <span className="chip !py-1 !text-[0.55rem]">RU</span>
            <span className="chip !py-1 !text-[0.55rem]">TTS</span>
          </div>
        </div>
      </Frame>
    )
  }

  if (kind === 'bot') {
    return (
      <Frame label={p.bot}>
        <div className="flex flex-1 flex-col justify-center gap-3">
          <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm border border-accent/25 bg-accent/10 px-3.5 py-2.5 text-[0.72rem] text-white/85">
            {p.botCommand}
          </div>
          <div className="mr-auto max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3.5 py-2.5 text-[0.72rem] text-white/70">
            {p.botGenerating}
          </div>
          <div className="mx-auto mt-1 w-full max-w-[240px] rounded-lg border border-white/10 bg-[#181818] p-3">
            <div className="mb-2 h-1.5 w-2/3 rounded-full bg-accent/70" />
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded-full bg-white/15" />
              <div className="h-1 w-4/5 rounded-full bg-white/15" />
              <div className="h-1 w-3/5 rounded-full bg-white/15" />
            </div>
            <div className="mt-3 flex gap-1">
              <span className="h-5 w-8 rounded-sm bg-accent/20" />
              <span className="h-5 w-8 rounded-sm bg-white/10" />
              <span className="h-5 w-8 rounded-sm bg-white/10" />
            </div>
          </div>
        </div>
      </Frame>
    )
  }

  if (kind === 'iot') {
    return (
      <Frame label={p.iot}>
        <div className="relative flex flex-1 items-center justify-center">
          <svg viewBox="0 0 300 170" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            <path d="M20 40H110V85H180V30H280" stroke="rgba(112,255,112,.45)" strokeWidth="1.5" />
            <path d="M20 120H90V85M90 85V145H210V85M210 85H280V130" stroke="rgba(255,255,255,.18)" strokeWidth="1.5" />
            {[[20, 40], [110, 85], [180, 30], [280, 30], [20, 120], [210, 145], [280, 130]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4" fill={i % 2 ? '#70ff70' : '#fff'} fillOpacity={i % 2 ? 0.9 : 0.5} />
            ))}
          </svg>
          <div className="glass-soft relative z-10 rounded-xl px-4 py-3 text-center">
            <p className="eyebrow !text-[0.5rem]">{p.sensor}</p>
            <p className="font-display text-2xl font-semibold text-white">24.6<span className="accent">°</span></p>
            <p className="text-[0.6rem] text-white/45">{p.temperature}</p>
          </div>
        </div>
      </Frame>
    )
  }

  if (kind === 'network') {
    return (
      <Frame label={p.network}>
        <div className="relative flex flex-1 items-center justify-center">
          <svg viewBox="0 0 300 170" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            <path d="M150 25 55 85 150 145 245 85Z M55 85H245M150 25V145" stroke="rgba(255,255,255,.16)" strokeWidth="1.2" />
            <path d="M55 85 150 25 245 85 150 145Z" stroke="rgba(112,255,112,.38)" strokeWidth="1.5" />
            {[[150, 25], [55, 85], [245, 85], [150, 145], [150, 85]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="10" fill="#191919" stroke={i === 4 ? '#70ff70' : 'rgba(255,255,255,.4)'} />
                <circle cx={x} cy={y} r="3" fill={i === 4 ? '#70ff70' : '#fff'} fillOpacity=".8" />
              </g>
            ))}
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2">
            <span className="chip !py-1 !text-[0.5rem]">LAN</span>
            <span className="chip !py-1 !text-[0.5rem]">DHCP</span>
            <span className="chip !py-1 !text-[0.5rem]">VPN</span>
          </div>
        </div>
      </Frame>
    )
  }

  if (kind === 'cloud') {
    return (
      <Frame label={p.cloud}>
        <div className="flex flex-1 flex-col items-center justify-center gap-5">
          <svg viewBox="0 0 120 70" className="h-20 w-40" fill="none" aria-hidden="true">
            <path d="M32 57c-11 0-19-8-19-18s8-18 19-18c3-10 12-17 23-17 13 0 23 9 25 21 9 1 16 8 16 17 0 8-7 15-16 15H32Z" stroke="rgba(112,255,112,.5)" strokeWidth="1.5" />
            <path d="M32 39h56M42 27h36M48 51h24" stroke="rgba(255,255,255,.25)" strokeWidth="1.2" />
          </svg>
          <p className="text-center font-display text-[0.7rem] tracking-[0.12em] text-white/55">{p.cloudText}</p>
        </div>
      </Frame>
    )
  }

  if (kind === 'ai') {
    return (
      <Frame label={p.ai}>
        <div className="flex flex-1 flex-col items-center justify-center gap-5">
          <div className="relative grid h-20 w-20 place-items-center rounded-full border border-accent/40 bg-accent/5">
            <span className="absolute inset-2 rounded-full border border-dashed border-accent/25" />
            <span className="font-display text-2xl font-bold text-accent">AI</span>
          </div>
          <p className="text-center font-display text-[0.7rem] tracking-[0.12em] text-white/55">{p.aiText}</p>
        </div>
      </Frame>
    )
  }

  return (
    <Frame label={p.matlab}>
      <div className="relative flex flex-1 flex-col justify-center">
        <svg viewBox="0 0 480 145" className="h-28 w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="sig" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#70ff70" stopOpacity=".25" />
              <stop offset="50%" stopColor="#70ff70" />
              <stop offset="100%" stopColor="#70ff70" stopOpacity=".25" />
            </linearGradient>
          </defs>
          <polyline points={sine} fill="none" stroke="url(#sig)" strokeWidth="2" />
        </svg>
        <div className="mt-3 flex items-center justify-between font-display text-[0.58rem] tracking-[0.14em] text-white/35">
          <span>{p.signalFormula}</span>
          <span className="accent">{p.sampleRate}</span>
        </div>
      </div>
    </Frame>
  )
}
