import { ContactShadows, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, type ComponentRef } from 'react'
import * as THREE from 'three'
import { Furniture } from './Furniture'
import { RoomLighting } from './Lighting'
import { RoomShell } from './RoomShell'
import { Television } from './Television'
import type { LightingSettings, TvTargetId } from './types'

type Props = {
  settings: LightingSettings
  labels: string[]
  hint: string
  status: string
  selected: TvTargetId
  onNavigate: (id: TvTargetId) => void
  resetToken: number
  mobile: boolean
  onReady: () => void
}

function CameraRig({ resetToken, mobile }: { resetToken: number; mobile: boolean }) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const { camera } = useThree()
  const lookAt = useMemo(() => new THREE.Vector3(0, 1.5, -0.2), [])
  const home = useMemo(
    () => (mobile ? new THREE.Vector3(-9.6, 7.8, 11.8) : new THREE.Vector3(-7.4, 6.1, 9.4)),
    [mobile],
  )
  const animating = useRef(false)

  useEffect(() => {
    camera.position.copy(home)
    camera.lookAt(lookAt)
    if (controls.current) {
      controls.current.target.copy(lookAt)
      controls.current.update()
    }
  }, [camera, home, lookAt])

  useEffect(() => {
    if (resetToken > 0) animating.current = true
  }, [resetToken])

  useFrame((_, delta) => {
    if (!animating.current || !controls.current) return
    const factor = 1 - Math.exp(-delta * 4.5)
    camera.position.lerp(home, factor)
    controls.current.target.lerp(lookAt, factor)
    controls.current.update()
    if (camera.position.distanceTo(home) < 0.03) {
      camera.position.copy(home)
      controls.current.target.copy(lookAt)
      controls.current.update()
      animating.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={7}
      maxDistance={19}
      minPolarAngle={0.55}
      maxPolarAngle={1.42}
      minAzimuthAngle={-1.15}
      maxAzimuthAngle={0.3}
    />
  )
}

export function RoomScene({ settings, labels, hint, status, selected, onNavigate, resetToken, mobile, onReady }: Props) {
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{
        fov: mobile ? 56 : 42,
        near: 0.1,
        far: 80,
        position: mobile ? [-9.6, 7.8, 11.8] : [-7.4, 6.1, 9.4],
      }}
      onCreated={({ gl }) => {
        gl.setClearColor('#0a0b0f')
        gl.toneMappingExposure = 1.8
        onReady()
      }}
    >
      <color attach="background" args={['#0a0b0f']} />
      <fog attach="fog" args={['#0a0b0f', 19, 36]} />

      <Suspense fallback={null}>
        <RoomShell />
        <Furniture />
        <Television settings={settings} labels={labels} hint={hint} status={status} selected={selected} onNavigate={onNavigate} />
        <RoomLighting settings={settings} />
        <ContactShadows
          position={[0, 0.02, 0]}
          scale={14}
          resolution={512}
          blur={2.5}
          far={4.5}
          opacity={0.3}
          color="#000000"
          frames={1}
        />
      </Suspense>

      <CameraRig resetToken={resetToken} mobile={mobile} />
    </Canvas>
  )
}
