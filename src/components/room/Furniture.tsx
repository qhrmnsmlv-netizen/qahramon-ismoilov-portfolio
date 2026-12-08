import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { makeMonitorTexture, makeRugTexture, useCanvasTexture } from './textures'

const metal = '#3b3f48'
const dark = '#121319'

function Monitor({
  position,
  size,
  variant,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number]
  size: [number, number]
  variant: number
  rotation?: [number, number, number]
}) {
  const texture = useCanvasTexture(() => makeMonitorTexture(variant), [variant])
  const [width, height] = size

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[width + 0.09, height + 0.09, 0.07]} radius={0.035} smoothness={3} castShadow>
        <meshStandardMaterial color={dark} roughness={0.35} metalness={0.55} />
      </RoundedBox>
      <mesh position={[0, 0, 0.041]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.16, -0.01]} castShadow>
        <boxGeometry args={[0.09, 0.32, 0.09]} />
        <meshStandardMaterial color={metal} roughness={0.3} metalness={0.75} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.32, 0]} castShadow>
        <boxGeometry args={[width * 0.32, 0.025, 0.28]} />
        <meshStandardMaterial color={metal} roughness={0.3} metalness={0.75} />
      </mesh>
    </group>
  )
}

function DeskSetup() {
  const keys = useMemo(
    () =>
      Array.from({ length: 21 }, (_, index) => ({
        x: -0.4 + (index % 10) * 0.088,
        z: -0.07 + Math.floor(index / 10) * 0.085,
      })),
    [],
  )

  return (
    <group position={[1.6, 0, -3.6]}>
      {/* Desk top and frame */}
      <RoundedBox args={[5.5, 0.1, 1.35]} radius={0.03} smoothness={3} position={[0, 0.78, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3b2a22" roughness={0.65} metalness={0.08} />
      </RoundedBox>
      {[-2.5, 2.5].flatMap((x) =>
        [-0.52, 0.52].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.38, z]} castShadow>
            <boxGeometry args={[0.075, 0.72, 0.075]} />
            <meshStandardMaterial color={metal} roughness={0.32} metalness={0.8} />
          </mesh>
        )),
      )}
      <mesh position={[0, 0.28, -0.52]}>
        <boxGeometry args={[5.0, 0.05, 0.05]} />
        <meshStandardMaterial color={metal} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Monitors */}
      <Monitor position={[-1.55, 1.53, -0.3]} size={[1.42, 0.86]} variant={1} rotation={[0, 0.16, 0]} />
      <Monitor position={[0, 1.65, -0.33]} size={[1.9, 1.06]} variant={0} />
      <Monitor position={[1.55, 1.53, -0.3]} size={[1.42, 0.86]} variant={2} rotation={[0, -0.16, 0]} />

      {/* Keyboard, mouse, pad */}
      <mesh position={[0.05, 0.838, 0.34]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.18, 0.42]} />
        <meshStandardMaterial color="#0a0b0f" roughness={0.85} />
      </mesh>
      <RoundedBox args={[0.98, 0.035, 0.32]} radius={0.015} position={[0.02, 0.855, 0.34]} castShadow>
        <meshStandardMaterial color="#1a1c22" roughness={0.55} />
      </RoundedBox>
      {keys.map((key, index) => (
        <mesh key={index} position={[key.x + 0.02, 0.878, key.z + 0.34]}>
          <boxGeometry args={[0.07, 0.008, 0.062]} />
          <meshStandardMaterial color={index % 7 === 0 ? '#3f8cff' : '#292c34'} emissive={index % 7 === 0 ? '#3f8cff' : '#000000'} emissiveIntensity={index % 7 === 0 ? 0.6 : 0} />
        </mesh>
      ))}
      <mesh position={[0.78, 0.88, 0.36]} scale={[1, 0.55, 1.4]} castShadow>
        <sphereGeometry args={[0.085, 18, 12]} />
        <meshStandardMaterial color="#22252c" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0.78, 0.93, 0.36]}>
        <boxGeometry args={[0.008, 0.01, 0.035]} />
        <meshBasicMaterial color="#70ff70" />
      </mesh>

      {/* Headphones */}
      <group position={[-1.02, 0.93, 0.36]} rotation={[0, 0, -0.12]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.16, 0.025, 10, 32, Math.PI]} />
          <meshStandardMaterial color="#20222a" roughness={0.4} metalness={0.4} />
        </mesh>
        {[-0.16, 0.16].map((x) => (
          <RoundedBox key={x} args={[0.1, 0.17, 0.11]} radius={0.04} position={[x, -0.02, 0]} castShadow>
            <meshStandardMaterial color="#14151a" roughness={0.5} />
          </RoundedBox>
        ))}
      </group>

      {/* PC tower */}
      <group position={[2.2, 0, 0.05]}>
        <RoundedBox args={[0.52, 0.95, 0.92]} radius={0.04} position={[0, 0.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#15161b" roughness={0.35} metalness={0.65} />
        </RoundedBox>
        <mesh position={[0, 0.5, 0.465]}>
          <planeGeometry args={[0.42, 0.78]} />
          <meshStandardMaterial color="#080a0f" roughness={0.15} metalness={0.6} transparent opacity={0.92} />
        </mesh>
        {[0.22, -0.12].map((y) => (
          <mesh key={y} position={[0, 0.5 + y, 0.475]}>
            <torusGeometry args={[0.13, 0.014, 8, 28]} />
            <meshStandardMaterial color="#5ce1ff" emissive="#5ce1ff" emissiveIntensity={1.2} toneMapped={false} />
          </mesh>
        ))}
        <mesh position={[0, 0.11, 0.47]}>
          <planeGeometry args={[0.3, 0.02]} />
          <meshBasicMaterial color="#70ff70" toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function GamingChair() {
  return (
    <group position={[1.25, 0, -1.75]}>
      <mesh position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.43, 0.46, 0.1, 20]} />
        <meshStandardMaterial color="#101115" roughness={0.4} metalness={0.6} />
      </mesh>
      {Array.from({ length: 5 }, (_, index) => {
        const angle = (index / 5) * Math.PI * 2
        return (
          <mesh key={index} position={[Math.cos(angle) * 0.44, 0.045, Math.sin(angle) * 0.44]} rotation={[0, -angle, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.09, 12]} />
            <meshStandardMaterial color="#0c0d10" roughness={0.7} />
          </mesh>
        )
      })}
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.5, 14]} />
        <meshStandardMaterial color={metal} metalness={0.8} roughness={0.25} />
      </mesh>
      <RoundedBox args={[0.88, 0.16, 0.82]} radius={0.07} position={[0, 0.6, 0]} castShadow>
        <meshStandardMaterial color="#17181d" roughness={0.65} />
      </RoundedBox>
      <RoundedBox args={[0.88, 1.12, 0.18]} radius={0.09} position={[0, 1.23, 0.38]} rotation={[0.12, 0, 0]} castShadow>
        <meshStandardMaterial color="#1b1c22" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.56, 0.3, 0.19]} radius={0.08} position={[0, 1.86, 0.46]} rotation={[0.12, 0, 0]} castShadow>
        <meshStandardMaterial color="#17181d" roughness={0.6} />
      </RoundedBox>
      {[-0.54, 0.54].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.85, 0.12]} castShadow>
            <boxGeometry args={[0.08, 0.36, 0.08]} />
            <meshStandardMaterial color={metal} metalness={0.7} roughness={0.3} />
          </mesh>
          <RoundedBox args={[0.12, 0.06, 0.34]} radius={0.025} position={[x, 1.02, 0.12]} castShadow>
            <meshStandardMaterial color="#101115" roughness={0.5} />
          </RoundedBox>
        </group>
      ))}
      <mesh position={[0, 1.25, 0.48]} rotation={[0.12, 0, 0]}>
        <planeGeometry args={[0.035, 0.86]} />
        <meshBasicMaterial color="#70ff70" transparent opacity={0.75} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Sofa() {
  return (
    <group position={[-4.15, 0, 1.0]} rotation={[0, Math.PI / 2, 0]}>
      <RoundedBox args={[2.85, 0.32, 1.08]} radius={0.09} position={[0, 0.3, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#25262d" roughness={0.85} />
      </RoundedBox>
      {[-0.92, 0, 0.92].map((x) => (
        <RoundedBox key={x} args={[0.88, 0.2, 0.88]} radius={0.07} position={[x, 0.55, 0.06]} castShadow>
          <meshStandardMaterial color="#2e2f37" roughness={0.9} />
        </RoundedBox>
      ))}
      <RoundedBox args={[2.85, 0.86, 0.24]} radius={0.09} position={[0, 0.86, -0.46]} rotation={[-0.06, 0, 0]} castShadow>
        <meshStandardMaterial color="#292a31" roughness={0.88} />
      </RoundedBox>
      {[-1.43, 1.43].map((x) => (
        <RoundedBox key={x} args={[0.26, 0.62, 1.08]} radius={0.08} position={[x, 0.58, 0]} castShadow>
          <meshStandardMaterial color="#26272e" roughness={0.85} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.42, 0.42, 0.14]} radius={0.07} position={[-0.85, 0.82, -0.22]} rotation={[0.18, 0.2, -0.12]} castShadow>
        <meshStandardMaterial color="#ff4fa3" emissive="#ff4fa3" emissiveIntensity={0.12} roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[0.4, 0.4, 0.14]} radius={0.07} position={[0.86, 0.82, -0.22]} rotation={[0.16, -0.18, 0.1]} castShadow>
        <meshStandardMaterial color="#6a5cff" emissive="#6a5cff" emissiveIntensity={0.12} roughness={0.8} />
      </RoundedBox>
      {[-1.15, 1.15].flatMap((x) =>
        [-0.38, 0.38].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.08, z]} castShadow>
            <cylinderGeometry args={[0.045, 0.055, 0.16, 10]} />
            <meshStandardMaterial color="#14151a" metalness={0.6} roughness={0.35} />
          </mesh>
        )),
      )}
    </group>
  )
}

function CoffeeTable() {
  return (
    <group position={[-1.85, 0, 1.0]}>
      <RoundedBox args={[1.65, 0.07, 0.95]} radius={0.025} position={[0, 0.46, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#4a3226" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.24, 0]}>
        <boxGeometry args={[1.45, 0.035, 0.78]} />
        <meshStandardMaterial color="#1b1c21" roughness={0.5} metalness={0.5} />
      </mesh>
      {[-0.72, 0.72].flatMap((x) =>
        [-0.38, 0.38].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.23, z]} castShadow>
            <boxGeometry args={[0.045, 0.44, 0.045]} />
            <meshStandardMaterial color={metal} metalness={0.8} roughness={0.3} />
          </mesh>
        )),
      )}
      <mesh position={[-0.42, 0.53, 0]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.3]} />
        <meshStandardMaterial color="#6a5cff" roughness={0.7} />
      </mesh>
      <mesh position={[-0.42, 0.59, 0]} castShadow>
        <boxGeometry args={[0.38, 0.035, 0.28]} />
        <meshStandardMaterial color="#d8d8d8" roughness={0.8} />
      </mesh>
      <group position={[0.48, 0.5, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.13, 0.1, 0.18, 16]} />
          <meshStandardMaterial color="#b56b52" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.16, 0]}>
          <sphereGeometry args={[0.12, 12, 10]} />
          <meshStandardMaterial color="#2e7d5b" roughness={0.85} />
        </mesh>
      </group>
    </group>
  )
}

function Bookshelf() {
  const books = useMemo(() => {
    const palette = ['#7c3aed', '#2563eb', '#dc2626', '#059669', '#d97706', '#be185d', '#334155']
    return Array.from({ length: 5 }, (_, shelf) => {
      let cursor = -1.02
      const items = []
      let index = 0
      while (cursor < 1.0 && index < 16) {
        const width = 0.055 + ((index * 7 + shelf * 3) % 5) * 0.012
        const height = 0.34 + ((index * 3 + shelf) % 5) * 0.045
        items.push({
          x: cursor + width / 2,
          width,
          height,
          color: palette[(index + shelf * 2) % palette.length],
          lean: index % 9 === 8 ? 0.12 : 0,
        })
        cursor += width + 0.012
        index += 1
      }
      return items
    })
  }, [])

  return (
    <group position={[-4.7, 0, -3.55]}>
      <mesh position={[0, 1.7, -0.18]}>
        <boxGeometry args={[2.2, 3.4, 0.05]} />
        <meshStandardMaterial color="#151319" roughness={0.9} />
      </mesh>
      {[-1.12, 1.12].map((x) => (
        <mesh key={x} position={[x, 1.7, 0]} castShadow>
          <boxGeometry args={[0.08, 3.4, 0.42]} />
          <meshStandardMaterial color="#2c211c" roughness={0.7} />
        </mesh>
      ))}
      {[0.08, 0.62, 1.18, 1.74, 2.3, 2.86, 3.35].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.07, 0.42]} />
          <meshStandardMaterial color="#382920" roughness={0.68} />
        </mesh>
      ))}
      {books.slice(0, 5).flatMap((shelf, shelfIndex) =>
        shelf.map((book, index) => (
          <mesh
            key={`${shelfIndex}-${index}`}
            position={[book.x, 0.68 + shelfIndex * 0.56 + book.height / 2, 0.04]}
            rotation={[0, 0, book.lean]}
            castShadow
          >
            <boxGeometry args={[book.width, book.height, 0.26]} />
            <meshStandardMaterial color={book.color} roughness={0.75} />
          </mesh>
        )),
      )}
      {/* Decorations */}
      <group position={[0.7, 0.68, 0.04]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.11, 0.2, 14]} />
          <meshStandardMaterial color="#b56b52" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshStandardMaterial color="#2e7d5b" roughness={0.9} />
        </mesh>
      </group>
      <group position={[-0.7, 2.98, 0.02]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.18, 0.22, 16]} />
          <meshStandardMaterial color="#c9a227" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.11, 14, 12]} />
          <meshStandardMaterial color="#e8c85a" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </group>
  )
}

function Guitar() {
  const strings = useMemo(() => [-0.03, -0.018, -0.006, 0.006, 0.018, 0.03], [])
  return (
    <group position={[-2.55, 0, -4.05]} rotation={[0, 0.22, -0.1]}>
      <mesh position={[0, 0.68, 0]} scale={[0.95, 1.12, 0.32]} castShadow>
        <sphereGeometry args={[0.45, 24, 18]} />
        <meshStandardMaterial color="#a9602e" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.02, 0]} scale={[0.78, 0.85, 0.3]} castShadow>
        <sphereGeometry args={[0.42, 24, 18]} />
        <meshStandardMaterial color="#a9602e" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.75, 0.145]}>
        <circleGeometry args={[0.13, 24]} />
        <meshStandardMaterial color="#14100d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.43, 0.145]}>
        <boxGeometry args={[0.3, 0.04, 0.015]} />
        <meshStandardMaterial color="#3b2418" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.72, 0.02]} castShadow>
        <boxGeometry args={[0.12, 1.35, 0.075]} />
        <meshStandardMaterial color="#3b2418" roughness={0.55} />
      </mesh>
      <mesh position={[0, 2.45, 0.02]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[0.2, 0.3, 0.075]} />
        <meshStandardMaterial color="#2a1a12" roughness={0.5} />
      </mesh>
      {strings.map((x) => (
        <mesh key={x} position={[x, 1.35, 0.065]}>
          <boxGeometry args={[0.004, 1.85, 0.004]} />
          <meshBasicMaterial color="#d8d8d8" transparent opacity={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, -0.12]} rotation={[0, 0, 0.16]}>
        <cylinderGeometry args={[0.018, 0.018, 1.5, 8]} />
        <meshStandardMaterial color="#22242a" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}

function Plant({ position, scale = 1, phase = 0 }: { position: [number, number, number]; scale?: number; phase?: number }) {
  const group = useRef<THREE.Group>(null)
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, index) => ({
        angle: (index / 9) * Math.PI * 2,
        y: 0.35 + (index % 5) * 0.16,
        length: 0.3 + (index % 3) * 0.06,
      })),
    [],
  )

  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.7 + phase) * 0.018
  })

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.16, 0.26, 18]} />
        <meshStandardMaterial color="#8c5b45" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.02, 18]} />
        <meshStandardMaterial color="#1a1512" roughness={1} />
      </mesh>
      {leaves.map((leaf, index) => (
        <group key={index} rotation={[0, leaf.angle, 0]}>
          <mesh position={[0, leaf.y, leaf.length * 0.45]} rotation={[-0.5, 0, 0]} scale={[0.11, 0.035, leaf.length]} castShadow>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color={index % 2 ? '#2e7d5b' : '#3f9c6d'} roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function FloorLamp() {
  return (
    <group position={[-5.15, 0, 3.0]}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.3, 0.08, 20]} />
        <meshStandardMaterial color="#17181d" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.0, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.9, 12]} />
        <meshStandardMaterial color={metal} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.98, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.34, 0.34, 20, 1, true]} />
        <meshStandardMaterial color="#e8d6b0" emissive="#ffb86b" emissiveIntensity={0.35} side={THREE.DoubleSide} roughness={0.8} />
      </mesh>
      <pointLight position={[0, 1.85, 0]} color="#ffb86b" intensity={0.45} distance={4} decay={2} />
    </group>
  )
}

export function Furniture() {
  const rug = useCanvasTexture(() => makeRugTexture(), [])

  return (
    <group>
      <mesh position={[-2.75, 0.014, 1.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.2, 3.2]} />
        <meshStandardMaterial map={rug} roughness={0.95} />
      </mesh>
      <DeskSetup />
      <GamingChair />
      <Sofa />
      <CoffeeTable />
      <Bookshelf />
      <Guitar />
      <Plant position={[4.65, 0, 2.5]} scale={1.35} phase={0} />
      <Plant position={[-4.7, 3.4, -3.5]} scale={0.55} phase={1.7} />
      <FloorLamp />
    </group>
  )
}
