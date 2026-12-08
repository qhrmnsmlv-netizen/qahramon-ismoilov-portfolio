import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { makeGlowTexture } from './textures'
import type { LightZone, LightingSettings } from './types'

type ZoneProps = {
  zone: LightZone
  settings: LightingSettings
}

function useDampedColor(zone: LightZone, settings: LightingSettings) {
  return useMemo(() => new THREE.Color(settings[zone].color), [settings, zone])
}

function ZonePointLight({
  zone,
  settings,
  position,
  distance,
  base = 4,
}: ZoneProps & { position: [number, number, number]; distance: number; base?: number }) {
  const light = useRef<THREE.PointLight>(null)
  const target = useDampedColor(zone, settings)

  useFrame((_, delta) => {
    if (!light.current) return
    light.current.color.lerp(target, 1 - Math.exp(-delta * 5))
    const wanted = settings.enabled ? settings[zone].intensity * base : 0
    light.current.intensity = THREE.MathUtils.damp(light.current.intensity, wanted, 5, delta)
  })

  return <pointLight ref={light} position={position} distance={distance} decay={2} intensity={0} />
}

type NeonBaseProps = ZoneProps & {
  position: [number, number, number]
  rotation?: [number, number, number]
  multiplier?: number
  opacity?: number
}

function useNeonMaterial(zone: LightZone, settings: LightingSettings, multiplier: number, opacity: number) {
  const material = useRef<THREE.MeshStandardMaterial>(null)
  const target = useDampedColor(zone, settings)

  useFrame((_, delta) => {
    if (!material.current) return
    material.current.emissive.lerp(target, 1 - Math.exp(-delta * 5))
    const wanted = settings.enabled ? settings[zone].intensity * multiplier : 0.01
    material.current.emissiveIntensity = THREE.MathUtils.damp(
      material.current.emissiveIntensity,
      wanted,
      5,
      delta,
    )
    material.current.opacity = THREE.MathUtils.damp(
      material.current.opacity,
      settings.enabled ? opacity : opacity * 0.2,
      5,
      delta,
    )
  })

  return material
}

function NeonStrip({ zone, settings, position, rotation, args, multiplier = 2.2, opacity = 1 }: NeonBaseProps & { args: [number, number, number] }) {
  const material = useNeonMaterial(zone, settings, multiplier, opacity)
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <meshStandardMaterial
        ref={material}
        color="#050505"
        emissive={settings[zone].color}
        emissiveIntensity={0}
        roughness={0.3}
        metalness={0.1}
        transparent
        opacity={opacity}
        toneMapped={false}
      />
    </mesh>
  )
}

function NeonPanel({ zone, settings, position, rotation, size, multiplier = 1.2 }: NeonBaseProps & { size: [number, number] }) {
  const material = useNeonMaterial(zone, settings, multiplier, 0.92)
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshStandardMaterial
        ref={material}
        color="#050505"
        emissive={settings[zone].color}
        emissiveIntensity={0}
        side={THREE.DoubleSide}
        transparent
        opacity={0.92}
        toneMapped={false}
      />
    </mesh>
  )
}

function NeonGlow({ zone, settings, position, rotation, size, opacity = 0.55 }: NeonBaseProps & { size: [number, number]; opacity?: number }) {
  const texture = useMemo(() => makeGlowTexture(), [])
  const material = useRef<THREE.MeshBasicMaterial>(null)
  const target = useDampedColor(zone, settings)

  useEffect(() => () => texture.dispose(), [texture])

  useFrame((_, delta) => {
    if (!material.current) return
    material.current.color.lerp(target, 1 - Math.exp(-delta * 5))
    const wanted = settings.enabled ? settings[zone].intensity * opacity : 0
    material.current.opacity = THREE.MathUtils.damp(material.current.opacity, wanted, 5, delta)
  })

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshBasicMaterial
        ref={material}
        map={texture}
        color={settings[zone].color}
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  )
}

export function RoomLighting({ settings }: { settings: LightingSettings }) {
  return (
    <>
      <ambientLight intensity={0.85} color="#b9c8ff" />
      <hemisphereLight args={['#8fa9ff', '#2a1d18', 1.0]} />
      <directionalLight
        position={[-3.5, 5.5, -6]}
        intensity={2.3}
        color="#cddcff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[2, 4, 6]} intensity={0.8} color="#ffd6b0" />

      <ZonePointLight zone="room" settings={settings} position={[0, 3.4, 0]} distance={13} base={2.2} />
      <ZonePointLight zone="tv" settings={settings} position={[2.4, 3.65, -3.75]} distance={9} base={3.4} />
      <ZonePointLight zone="desk" settings={settings} position={[1.6, 0.68, -3.05]} distance={5.5} base={2.8} />
      <ZonePointLight zone="pc" settings={settings} position={[3.75, 0.5, -3.25]} distance={3.2} base={3.2} />

      {/* Room perimeter glow */}
      <NeonStrip zone="room" settings={settings} position={[0, 5.32, -4.43]} args={[11.7, 0.045, 0.045]} multiplier={1.6} />
      <NeonStrip zone="room" settings={settings} position={[5.93, 5.32, 0]} rotation={[0, -Math.PI / 2, 0]} args={[8.7, 0.045, 0.045]} multiplier={1.6} />
      <NeonStrip zone="room" settings={settings} position={[0, 0.09, -4.4]} args={[11.7, 0.03, 0.03]} multiplier={1.2} />
      <NeonStrip zone="room" settings={settings} position={[5.91, 0.09, 0]} rotation={[0, -Math.PI / 2, 0]} args={[8.7, 0.03, 0.03]} multiplier={1.2} />

      {/* TV backlight */}
      <NeonPanel zone="tv" settings={settings} position={[2.4, 3.65, -4.44]} size={[5.4, 3.35]} multiplier={0.85} />
      <NeonGlow zone="tv" settings={settings} position={[2.4, 3.65, -4.35]} size={[6.8, 4.6]} opacity={0.5} />

      {/* Desk underglow */}
      <NeonStrip zone="desk" settings={settings} position={[1.6, 0.7, -3.02]} args={[5.25, 0.035, 0.035]} multiplier={2.4} />
      <NeonStrip zone="desk" settings={settings} position={[1.6, 0.72, -4.24]} args={[5.2, 0.025, 0.025]} multiplier={1.8} />
      <NeonGlow zone="desk" settings={settings} position={[1.6, 0.45, -2.75]} rotation={[-Math.PI / 2, 0, 0]} size={[5.6, 2.2]} opacity={0.28} />

      {/* PC case RGB */}
      <NeonStrip zone="pc" settings={settings} position={[4.06, 0.5, -3.25]} args={[0.035, 0.72, 0.035]} multiplier={2.8} />
      <NeonStrip zone="pc" settings={settings} position={[4.06, 0.5, -3.05]} args={[0.035, 0.72, 0.035]} multiplier={2.8} />
      <NeonGlow zone="pc" settings={settings} position={[3.98, 0.5, -3.15]} rotation={[0, -Math.PI / 2, 0]} size={[1.5, 1.5]} opacity={0.45} />
    </>
  )
}
