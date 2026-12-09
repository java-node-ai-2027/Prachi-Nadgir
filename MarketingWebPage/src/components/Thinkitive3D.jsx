import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { FontLoader } from 'three/addons/loaders/FontLoader.js'
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import logoImg from '../assets/images/logo.png'

const FONT_URL = '/fonts/helvetiker_bold.typeface.json'
const WORD = 'Thinkitive'
const GREEN_INDEX = 2 // the brand's green "i"

// Rotation is clamped so the logo can never turn past its front face
// (no mirrored back, never upside-down).
const MAX_YAW = 1.15
const MAX_PITCH = 0.35
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

/** Builds the scene inside `host`; returns a cleanup function. */
function buildScene(host, font, onFirstDrag) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTexture

  const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 100)
  camera.position.set(0, 0, 11)
  scene.add(new THREE.AmbientLight(0xffffff, 0.8))
  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(4, 5, 6)
  scene.add(key)
  const fill = new THREE.PointLight(0xa9d04a, 60, 30)
  fill.position.set(-5, -1, 4)
  scene.add(fill)

  // one extruded mesh per letter so the "i" can be green, like the brand mark
  const size = 1
  const scale = size / font.data.resolution
  const blue = new THREE.MeshStandardMaterial({ color: 0x3579be, metalness: 0.35, roughness: 0.32 })
  const green = new THREE.MeshStandardMaterial({ color: 0xa9d04a, metalness: 0.3, roughness: 0.35 })
  const group = new THREE.Group()
  const geometries = []
  let x = 0
  let greenX = 0
  ;[...WORD].forEach((ch, idx) => {
    const advance = font.data.glyphs[ch].ha * scale
    const geo = new TextGeometry(ch, {
      font,
      size,
      depth: 0.28,
      curveSegments: 8,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
    })
    geometries.push(geo)
    const mesh = new THREE.Mesh(geo, idx === GREEN_INDEX ? green : blue)
    mesh.position.x = x
    group.add(mesh)
    if (idx === GREEN_INDEX) greenX = x + advance / 2
    x += advance + 0.04
  })
  const dotGeo = new THREE.SphereGeometry(0.2, 32, 32)
  geometries.push(dotGeo)
  const dot = new THREE.Mesh(dotGeo, green)
  dot.position.set(greenX, 1.38, 0.14)
  group.add(dot)

  const box = new THREE.Box3().setFromObject(group)
  const center = box.getCenter(new THREE.Vector3())
  group.children.forEach((m) => {
    m.position.x -= center.x
    m.position.y -= center.y
  })
  const holder = new THREE.Group()
  holder.add(group)
  scene.add(holder)

  const fit = () => {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const halfWidth = (box.max.x - box.min.x) / 2
    camera.position.z = (halfWidth * 1.1) / (Math.tan(THREE.MathUtils.degToRad(16)) * camera.aspect)
  }
  const resizeObserver = new ResizeObserver(fit)
  resizeObserver.observe(host)
  fit()

  let visible = true
  const visibilityObserver = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
  })
  visibilityObserver.observe(host)

  // drag to rotate (clamped), eases back to a gentle sway when released
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const startedAt = performance.now()
  const elapsed = () => (performance.now() - startedAt) / 1000
  let yaw = 0
  let pitch = 0.08
  let dragging = false
  let lastX = 0
  let lastY = 0
  let idleAt = 0

  const onDown = (e) => {
    dragging = true
    lastX = e.clientX
    lastY = e.clientY
    host.setPointerCapture(e.pointerId)
    host.classList.add('is-dragging')
    onFirstDrag()
  }
  const onMove = (e) => {
    if (!dragging) return
    yaw = clamp(yaw + (e.clientX - lastX) * 0.012, -MAX_YAW, MAX_YAW)
    pitch = clamp(pitch + (e.clientY - lastY) * 0.008, -MAX_PITCH, MAX_PITCH)
    lastX = e.clientX
    lastY = e.clientY
  }
  const onUp = () => {
    dragging = false
    host.classList.remove('is-dragging')
    idleAt = elapsed()
  }
  host.addEventListener('pointerdown', onDown)
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerup', onUp)
  host.addEventListener('pointercancel', onUp)

  renderer.setAnimationLoop(() => {
    if (!visible) return
    const t = elapsed()
    if (!dragging && t - idleAt > 1.2) {
      const auto = reduceMotion ? 0 : Math.sin(t * 0.7) * 0.75
      yaw += (auto - yaw) * 0.04
      pitch += (0.08 - pitch) * 0.04
    }
    group.rotation.y = yaw
    holder.rotation.x = pitch
    holder.position.y = reduceMotion ? 0 : Math.sin(t * 1.2) * 0.1
    renderer.render(scene, camera)
  })

  return () => {
    renderer.setAnimationLoop(null)
    resizeObserver.disconnect()
    visibilityObserver.disconnect()
    host.removeEventListener('pointerdown', onDown)
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerup', onUp)
    host.removeEventListener('pointercancel', onUp)
    geometries.forEach((g) => g.dispose())
    blue.dispose()
    green.dispose()
    envTexture.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}

export default function Thinkitive3D() {
  const hostRef = useRef(null)
  const [failed, setFailed] = useState(false)
  const [hintGone, setHintGone] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined
    let disposed = false
    let cleanup = () => {}

    new FontLoader().load(
      FONT_URL,
      (font) => {
        if (disposed) return
        try {
          cleanup = buildScene(host, font, () => setHintGone(true))
        } catch (err) {
          console.warn('WebGL unavailable, showing static logo', err)
          setFailed(true)
        }
      },
      undefined,
      () => {
        if (!disposed) setFailed(true)
      },
    )

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className="logo3d"
      aria-label="Interactive 3D Thinkitive logo — drag to rotate"
    >
      {failed && (
        <div className="logo3d-fallback absolute inset-0 grid place-items-center [perspective:800px]">
          <span>
            <img src={logoImg} alt="Thinkitive" className="w-[260px]" />
          </span>
        </div>
      )}
      <div className={`logo3d-hint ${hintGone ? 'is-gone' : ''}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-lime)" strokeWidth="2.2">
          <path d="M8 3l-5 5 5 5M16 3l5 5-5 5M3 8h18" />
        </svg>
        Drag to rotate
      </div>
    </div>
  )
}
