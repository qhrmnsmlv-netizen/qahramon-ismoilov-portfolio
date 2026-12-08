import { makeWallTexture, makeWindowTexture, makeWoodTexture, useCanvasTexture } from './textures'

function Frame({ position, size, color }: { position: [number, number, number]; size: [number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.12, size[1] + 0.12, 0.08]} />
        <meshStandardMaterial color="#111114" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={size} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[size[0] * 0.7, 0.012]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

export function RoomShell() {
  const wood = useCanvasTexture(() => makeWoodTexture(), [])
  const wall = useCanvasTexture(() => makeWallTexture(), [])
  const night = useCanvasTexture(() => makeWindowTexture(), [])

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 9]} />
        <meshStandardMaterial map={wood} bumpMap={wood} bumpScale={0.015} roughness={0.78} metalness={0.02} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 2.75, -4.5]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={wall} roughness={0.94} />
      </mesh>
      <mesh position={[6, 2.75, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 5.5]} />
        <meshStandardMaterial map={wall} roughness={0.94} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[0, 0.13, -4.44]} castShadow>
        <boxGeometry args={[11.9, 0.26, 0.12]} />
        <meshStandardMaterial color="#1b1b20" roughness={0.6} />
      </mesh>
      <mesh position={[5.94, 0.13, 0]} castShadow>
        <boxGeometry args={[0.12, 0.26, 8.9]} />
        <meshStandardMaterial color="#1b1b20" roughness={0.6} />
      </mesh>
      <mesh position={[0, 5.36, -4.44]}>
        <boxGeometry args={[11.9, 0.16, 0.14]} />
        <meshStandardMaterial color="#151519" roughness={0.7} />
      </mesh>

      {/* Window */}
      <group position={[-3.65, 2.85, -4.42]}>
        <mesh castShadow>
          <boxGeometry args={[3.5, 3.0, 0.12]} />
          <meshStandardMaterial color="#0d0e13" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[3.28, 2.78]} />
          <meshBasicMaterial map={night} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.1]} castShadow>
          <boxGeometry args={[0.1, 2.82, 0.06]} />
          <meshStandardMaterial color="#0b0c10" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.1]} castShadow>
          <boxGeometry args={[3.32, 0.1, 0.06]} />
          <meshStandardMaterial color="#0b0c10" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, -1.6, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[3.75, 0.14, 0.45]} />
          <meshStandardMaterial color="#3b2c24" roughness={0.7} />
        </mesh>
      </group>

      {/* Wall art */}
      <Frame position={[-1.55, 3.45, -4.38]} size={[0.9, 1.15]} color="#2d2350" />
      <Frame position={[-0.6, 3.45, -4.38]} size={[0.9, 1.15]} color="#3a2030" />
      <group position={[5.91, 3.5, 2.7]} rotation={[0, -Math.PI / 2, 0]}>
        <Frame position={[0, 0, 0]} size={[1.0, 1.3]} color="#1e3446" />
      </group>
    </group>
  )
}
