import { Center, RoundedBox, Text3D } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { makeTvScreenTexture, useCanvasTexture } from './textures'
import { tvTargets, type LightingSettings, type TvTargetId } from './types'

const ACCENT = '#7df9ff'
const FONT = '/fonts/helvetiker_bold.typeface.json'
const SCREEN: [number, number] = [4.6, 2.55]

function rowY(index: number) {
  // Matches the row centres drawn by makeTvScreenTexture.
  return 1.275 - ((177 + index * 66) / 576) * SCREEN[1]
}

type TelevisionProps = {
  settings: LightingSettings
  labels: string[]
  hint: string
  status: string
  selected: TvTargetId
  onNavigate: (id: TvTargetId) => void
}

export function Television({ settings, labels, hint, status, selected, onNavigate }: TelevisionProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const textGroup = useRef<THREE.Group>(null)
  const marker = useRef<THREE.Mesh>(null)

  const selectedIndex = Math.max(
    0,
    tvTargets.findIndex((target) => target.id === selected),
  )

  const texture = useCanvasTexture(
    () =>
      makeTvScreenTexture({
        labels,
        selectedIndex,
        hoveredIndex: hovered,
        hint,
        status,
        accent: ACCENT,
      }),
    [labels, selectedIndex, hovered, hint, status],
  )

  useEffect(() => {
    return () => {
      document.body.style.cursor = ''
    }
  }, [])

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime
    if (textGroup.current) {
      textGroup.current.rotation.y = Math.sin(time * 0.65) * 0.42
      textGroup.current.rotation.z = Math.sin(time * 0.42) * 0.025
      textGroup.current.position.y = 0.79 + Math.sin(time * 1.1) * 0.022
    }
    if (marker.current) {
      marker.current.position.y = THREE.MathUtils.damp(marker.current.position.y, rowY(selectedIndex), 7, delta)
      const pulse = 0.05 + Math.sin(time * 3) * 0.008
      marker.current.scale.setScalar(pulse / 0.05)
    }
  })

  return (
    <group position={[2.4, 3.65, -4.25]}>
      {/* Wall bracket */}
      <mesh position={[0, 0, -0.14]} castShadow>
        <boxGeometry args={[1.2, 0.55, 0.12]} />
        <meshStandardMaterial color="#101116" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* TV body */}
      <RoundedBox args={[4.92, 2.92, 0.17]} radius={0.11} smoothness={4} castShadow>
        <meshStandardMaterial color="#08090c" metalness={0.55} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0, 0.089]}>
        <planeGeometry args={[SCREEN[0], SCREEN[1]]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.47, 0.09]}>
        <boxGeometry args={[0.34, 0.012, 0.01]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.55} toneMapped={false} />
      </mesh>

      {/* Rotating 3D surname */}
      <group ref={textGroup} position={[0, 0.79, 0.16]}>
        <Center>
          <Text3D
            font={FONT}
            size={0.4}
            height={0.075}
            bevelEnabled
            bevelThickness={0.012}
            bevelSize={0.009}
            bevelSegments={2}
            curveSegments={6}
          >
            ISMOILOV
            <meshStandardMaterial
              color="#ffffff"
              emissive={ACCENT}
              emissiveIntensity={0.7 + settings.tv.intensity * 0.5}
              metalness={0.45}
              roughness={0.18}
              toneMapped={false}
            />
          </Text3D>
        </Center>
      </group>

      {/* Animated selection marker */}
      <mesh ref={marker} position={[2.04, rowY(selectedIndex), 0.105]}>
        <sphereGeometry args={[0.05, 14, 12]} />
        <meshBasicMaterial color={ACCENT} toneMapped={false} />
      </mesh>

      {/* Invisible hit areas for the six destinations */}
      {tvTargets.map((target, index) => (
        <mesh
          key={target.id}
          position={[0, rowY(index), 0.115]}
          onPointerOver={(event) => {
            event.stopPropagation()
            setHovered(index)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHovered(null)
            document.body.style.cursor = ''
          }}
          onClick={(event) => {
            event.stopPropagation()
            onNavigate(target.id)
          }}
        >
          <planeGeometry args={[4.4, 0.3]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}
