import { useEffect, useMemo, type DependencyList } from 'react'
import * as THREE from 'three'

/** Creates a canvas texture once and disposes it when the component unmounts. */
export function useCanvasTexture<T extends THREE.Texture>(factory: () => T, deps: DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const texture = useMemo(factory, deps)
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('2D canvas context unavailable')
  return { canvas, ctx }
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + width - r, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + r)
  ctx.lineTo(x + width, y + height - r)
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  ctx.lineTo(x + r, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function finish(canvas: HTMLCanvasElement, repeat?: [number, number]) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(repeat[0], repeat[1])
  }
  return texture
}

/** Seeded pseudo-random keeps procedural textures stable between renders. */
function seeded(seed: number) {
  let value = seed
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296
    return value / 4294967296
  }
}

export function makeWoodTexture() {
  const { canvas, ctx } = createCanvas(1024, 1024)
  const random = seeded(17)
  ctx.fillStyle = '#3b2a22'
  ctx.fillRect(0, 0, 1024, 1024)

  const plankHeight = 128
  const tones = ['#6b4a38', '#75513d', '#644434', '#7d5740', '#6b4937']
  for (let row = 0; row < 8; row += 1) {
    const y = row * plankHeight
    const offset = row % 2 === 0 ? 0 : -170
    ctx.fillStyle = tones[row % tones.length]
    ctx.fillRect(0, y, 1024, plankHeight - 3)

    for (let i = 0; i < 24; i += 1) {
      const gy = y + 6 + random() * (plankHeight - 16)
      ctx.strokeStyle = `rgba(${random() > 0.5 ? '255,220,180' : '20,10,8'},${0.03 + random() * 0.07})`
      ctx.lineWidth = 0.8 + random() * 1.8
      ctx.beginPath()
      ctx.moveTo(offset, gy)
      ctx.bezierCurveTo(260 + offset, gy + random() * 8 - 4, 620 + offset, gy + random() * 8 - 4, 1024 + offset, gy)
      ctx.stroke()
    }

    if (row % 3 === 1) {
      const kx = 140 + random() * 700
      const ky = y + plankHeight * 0.55
      ctx.strokeStyle = 'rgba(18,10,7,0.3)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.ellipse(kx, ky, 18, 6, 0, 0, Math.PI * 2)
      ctx.stroke()
    }

    ctx.fillStyle = 'rgba(0,0,0,0.55)'
    ctx.fillRect(0, y + plankHeight - 3, 1024, 3)
    ctx.fillStyle = 'rgba(255,220,180,0.05)'
    ctx.fillRect(0, y + 2, 1024, 1)
  }
  return finish(canvas, [4, 3])
}

export function makeWallTexture() {
  const { canvas, ctx } = createCanvas(512, 512)
  const random = seeded(83)
  const gradient = ctx.createLinearGradient(0, 0, 0, 512)
  gradient.addColorStop(0, '#42424b')
  gradient.addColorStop(1, '#32323a')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 512, 512)

  for (let i = 0; i < 5200; i += 1) {
    const alpha = random() * 0.05
    ctx.fillStyle = random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`
    const size = random() * 2.5
    ctx.fillRect(random() * 512, random() * 512, size, size)
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.025)'
  ctx.lineWidth = 1
  for (let x = 0; x <= 512; x += 64) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 512)
    ctx.stroke()
  }
  return finish(canvas, [2, 1])
}

export function makeRugTexture() {
  const { canvas, ctx } = createCanvas(512, 512)
  ctx.fillStyle = '#171a20'
  ctx.fillRect(0, 0, 512, 512)

  ctx.strokeStyle = 'rgba(255,255,255,0.07)'
  ctx.lineWidth = 2
  roundRectPath(ctx, 24, 24, 464, 464, 26)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(255,79,163,0.18)'
  ctx.lineWidth = 4
  roundRectPath(ctx, 58, 58, 396, 396, 20)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(106,92,255,0.16)'
  ctx.lineWidth = 2
  for (let i = 0; i < 7; i += 1) {
    const p = 100 + i * 44
    ctx.beginPath()
    ctx.moveTo(p, 96)
    ctx.lineTo(416 - i * 8, p)
    ctx.stroke()
  }
  return finish(canvas)
}

export function makeGlowTexture() {
  const { canvas, ctx } = createCanvas(256, 256)
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.25, 'rgba(255,255,255,0.5)')
  gradient.addColorStop(0.6, 'rgba(255,255,255,0.12)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function makeWindowTexture() {
  const { canvas, ctx } = createCanvas(512, 700)
  const sky = ctx.createLinearGradient(0, 0, 0, 700)
  sky.addColorStop(0, '#0a1230')
  sky.addColorStop(0.55, '#142046')
  sky.addColorStop(1, '#3b2a4a')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 512, 700)

  const random = seeded(251)
  for (let i = 0; i < 90; i += 1) {
    ctx.fillStyle = `rgba(255,255,255,${0.15 + random() * 0.5})`
    const size = random() > 0.9 ? 2 : 1
    ctx.fillRect(random() * 512, random() * 330, size, size)
  }

  const buildings = [
    { x: 0, w: 78, h: 250 },
    { x: 68, w: 94, h: 330 },
    { x: 154, w: 66, h: 210 },
    { x: 212, w: 110, h: 380 },
    { x: 312, w: 78, h: 270 },
    { x: 380, w: 132, h: 340 },
  ]
  for (const building of buildings) {
    const top = 700 - building.h
    ctx.fillStyle = '#080d1e'
    ctx.fillRect(building.x, top, building.w, building.h)
    for (let wx = building.x + 8; wx < building.x + building.w - 6; wx += 14) {
      for (let wy = top + 12; wy < 690; wy += 20) {
        if (random() > 0.55) {
          ctx.fillStyle = random() > 0.35 ? 'rgba(255,196,120,0.75)' : 'rgba(120,200,255,0.55)'
          ctx.fillRect(wx, wy, 5, 8)
        }
      }
    }
  }

  const haze = ctx.createLinearGradient(0, 430, 0, 700)
  haze.addColorStop(0, 'rgba(90,110,190,0)')
  haze.addColorStop(1, 'rgba(255,120,90,0.14)')
  ctx.fillStyle = haze
  ctx.fillRect(0, 430, 512, 270)
  return finish(canvas)
}

export type TvTextureOptions = {
  labels: string[]
  selectedIndex: number
  hoveredIndex: number | null
  hint: string
  status: string
  accent: string
}

export function makeTvScreenTexture(options: TvTextureOptions) {
  const { canvas, ctx } = createCanvas(1024, 576)
  const { labels, selectedIndex, hoveredIndex, hint, status, accent } = options

  const background = ctx.createLinearGradient(0, 0, 1024, 576)
  background.addColorStop(0, '#07101d')
  background.addColorStop(0.5, '#0b1224')
  background.addColorStop(1, '#120a20')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, 1024, 576)

  ctx.strokeStyle = 'rgba(120,180,255,0.055)'
  ctx.lineWidth = 1
  for (let x = 0; x <= 1024; x += 32) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 576)
    ctx.stroke()
  }
  for (let y = 0; y <= 576; y += 32) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(1024, y)
    ctx.stroke()
  }

  const aura = ctx.createRadialGradient(512, 140, 20, 512, 140, 420)
  aura.addColorStop(0, 'rgba(106,92,255,0.22)')
  aura.addColorStop(1, 'rgba(106,92,255,0)')
  ctx.fillStyle = aura
  ctx.fillRect(0, 0, 1024, 500)

  ctx.strokeStyle = 'rgba(255,255,255,0.14)'
  ctx.lineWidth = 2
  roundRectPath(ctx, 16, 16, 992, 544, 22)
  ctx.stroke()

  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.arc(58, 44, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.82)'
  ctx.font = '600 17px "Space Grotesk", Inter, sans-serif'
  ctx.fillText('QI / SMART DISPLAY', 74, 50)

  ctx.fillStyle = 'rgba(255,255,255,0.4)'
  ctx.font = '500 15px Inter, sans-serif'
  ctx.textAlign = 'right'
  ctx.fillText(status, 966, 50)
  ctx.textAlign = 'left'

  ctx.strokeStyle = 'rgba(255,255,255,0.1)'
  ctx.beginPath()
  ctx.moveTo(52, 70)
  ctx.lineTo(972, 70)
  ctx.stroke()

  ctx.fillStyle = 'rgba(255,255,255,0.28)'
  ctx.font = '600 13px "Space Grotesk", Inter, sans-serif'
  ctx.fillText(hint.toUpperCase(), 54, 562)

  labels.slice(0, 6).forEach((label, index) => {
    const y = 150 + index * 66
    const isSelected = index === selectedIndex
    const isHovered = index === hoveredIndex

    if (isSelected || isHovered) {
      ctx.fillStyle = isSelected ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.05)'
      roundRectPath(ctx, 48, y, 928, 54, 12)
      ctx.fill()
      ctx.fillStyle = accent
      roundRectPath(ctx, 48, y, 5, 54, 3)
      ctx.fill()
      ctx.shadowColor = accent
      ctx.shadowBlur = isSelected ? 18 : 8
    } else {
      ctx.shadowBlur = 0
    }

    ctx.fillStyle = isSelected ? accent : 'rgba(255,255,255,0.35)'
    ctx.font = '600 17px "Space Grotesk", Inter, sans-serif'
    ctx.fillText(String(index + 1).padStart(2, '0'), 74, y + 34)

    ctx.fillStyle = isSelected ? '#ffffff' : isHovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.62)'
    ctx.font = `${isSelected ? 600 : 500} 25px "Space Grotesk", Inter, sans-serif`
    ctx.fillText(label.toUpperCase(), 132, y + 36)

    ctx.shadowBlur = 0
    ctx.strokeStyle = isSelected ? accent : 'rgba(255,255,255,0.16)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(916, y + 27)
    ctx.lineTo(930, y + 27)
    ctx.moveTo(924, y + 21)
    ctx.lineTo(930, y + 27)
    ctx.lineTo(924, y + 33)
    ctx.stroke()
  })

  return finish(canvas)
}

export function makeMonitorTexture(variant: number) {
  const { canvas, ctx } = createCanvas(640, 400)
  ctx.fillStyle = '#0d1117'
  ctx.fillRect(0, 0, 640, 400)
  ctx.fillStyle = '#161b22'
  ctx.fillRect(0, 0, 120, 400)
  ctx.fillStyle = '#30363d'
  for (let i = 0; i < 9; i += 1) ctx.fillRect(16, 24 + i * 30, 86, 8)

  const colors = ['#79c0ff', '#7ee787', '#d2a8ff', '#ffa657', '#ff7b72']
  const random = seeded(90 + variant)
  for (let i = 0; i < 17; i += 1) {
    const y = 28 + i * 20
    ctx.fillStyle = colors[Math.floor(random() * colors.length)]
    const width = 80 + random() * 330
    ctx.globalAlpha = 0.45 + random() * 0.45
    ctx.fillRect(142, y, width, 7)
  }
  ctx.globalAlpha = 1

  if (variant === 1) {
    ctx.strokeStyle = '#58a6ff'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(140, 340)
    for (let x = 0; x <= 480; x += 24) {
      ctx.lineTo(140 + x, 330 - Math.sin(x / 40) * 40 - random() * 12)
    }
    ctx.stroke()
  }

  if (variant === 2) {
    ctx.fillStyle = 'rgba(88,166,255,0.18)'
    for (let i = 0; i < 5; i += 1) ctx.fillRect(150 + i * 88, 300 - i * 26, 46, 70 + i * 26)
  }

  return finish(canvas)
}
