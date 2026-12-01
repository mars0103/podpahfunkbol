import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Câmera/troféu por posição de scroll (0..1) — interpolado entre keyframes.
const KEYS = [
  { p: 0.0, x: 0, y: -2.0, z: 12.5, scale: 0.8, spin: 0 },
  { p: 0.22, x: -2.7, y: -1.5, z: 10, scale: 1, spin: 2.2 },
  { p: 0.5, x: 2.7, y: -1.5, z: 10, scale: 1, spin: 5 },
  { p: 0.75, x: -2.5, y: -1.4, z: 9.5, scale: 1.05, spin: 8 },
  { p: 1.0, x: 0, y: -1.0, z: 9.5, scale: 1.1, spin: 11 },
]

function sample(progress) {
  let a = KEYS[0]
  let b = KEYS[KEYS.length - 1]
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (progress >= KEYS[i].p && progress <= KEYS[i + 1].p) {
      a = KEYS[i]
      b = KEYS[i + 1]
      break
    }
  }
  const t = b.p === a.p ? 0 : (progress - a.p) / (b.p - a.p)
  const e = t * t * (3 - 2 * t)
  const out = {}
  for (const k of ['x', 'y', 'z', 'scale', 'spin']) out[k] = a[k] + (b[k] - a[k]) * e
  return out
}

function buildTrophy() {
  const group = new THREE.Group()
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc928, metalness: 1, roughness: 0.18 })
  const goldDark = new THREE.MeshStandardMaterial({ color: 0xc58a00, metalness: 1, roughness: 0.32 })
  const marble = new THREE.MeshStandardMaterial({ color: 0x1b0b2e, metalness: 0.4, roughness: 0.25 })
  const pink = new THREE.MeshStandardMaterial({ color: 0xef1789, metalness: 0.6, roughness: 0.3, emissive: 0x44002a })

  // Pedestal
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.4, 0.55, 64), marble)
  base.position.y = 0.275
  group.add(base)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.33, 0.05, 16, 80), pink)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.5
  group.add(ring)

  // Taça (lathe)
  const profile = [
    [0.001, 0.55], [0.75, 0.55], [0.75, 0.68], [0.5, 0.82], [0.22, 0.98], [0.17, 1.5],
    [0.34, 1.66], [0.22, 1.82], [0.6, 1.92], [0.9, 2.25], [1.1, 2.75], [1.16, 3.3],
    [1.08, 3.32], [1.04, 3.2], [0.84, 2.7], [0.001, 2.35],
  ].map(([r, y]) => new THREE.Vector2(r, y))
  const cupMat = gold.clone()
  cupMat.side = THREE.DoubleSide
  const cup = new THREE.Mesh(new THREE.LatheGeometry(profile, 96), cupMat)
  group.add(cup)

  // Alças
  for (const side of [-1, 1]) {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 20, 48, Math.PI), goldDark)
    handle.rotation.z = side === 1 ? -Math.PI / 2 : Math.PI / 2
    handle.position.set(side * 1.0, 2.7, 0)
    group.add(handle)
  }

  // Coroa flutuando sobre a taça
  const crown = new THREE.Group()
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.48, 0.28, 48, 1, true), cupMat)
  crown.add(band)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.55, 16), gold)
    spike.position.set(Math.cos(a) * 0.5, 0.4, Math.sin(a) * 0.5)
    crown.add(spike)
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), pink)
    tip.position.set(Math.cos(a) * 0.5, 0.72, Math.sin(a) * 0.5)
    crown.add(tip)
  }
  crown.position.y = 4.0
  crown.userData.isCrown = true
  group.add(crown)

  return group
}

export default function TrophyScene({ wrapRef }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    const wrap = wrapRef.current
    if (!mount || !wrap) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return undefined
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    scene.add(new THREE.AmbientLight(0xffffff, 0.25))
    const rim = new THREE.DirectionalLight(0xffd759, 2.2)
    rim.position.set(-4, 6, -5)
    scene.add(rim)
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(4, 8, 6)
    scene.add(key)
    const magenta = new THREE.PointLight(0xef1789, 40, 20)
    magenta.position.set(3, 1, 3)
    scene.add(magenta)

    const trophy = buildTrophy()
    scene.add(trophy)
    const crown = trophy.children.find((c) => c.userData.isCrown)

    // Confete + brilho
    const COUNT = 260
    const confettiGeo = new THREE.PlaneGeometry(0.12, 0.2)
    const confettiMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
    const confetti = new THREE.InstancedMesh(confettiGeo, confettiMat, COUNT)
    const palette = [0xffd759, 0xef1789, 0x7c3bd1, 0xffffff].map((c) => new THREE.Color(c))
    const data = []
    const dummy = new THREE.Object3D()
    for (let i = 0; i < COUNT; i++) {
      data.push({
        x: (Math.random() - 0.5) * 16,
        y: Math.random() * 14 - 4,
        z: (Math.random() - 0.5) * 8 - 1,
        s: 0.4 + Math.random() * 0.9,
        r: Math.random() * 6,
        rs: 0.6 + Math.random() * 2,
        fall: 0.35 + Math.random() * 0.7,
      })
      confetti.setColorAt(i, palette[i % palette.length])
    }
    scene.add(confetti)

    let width = 1
    let height = 1
    function resize() {
      width = mount.clientWidth
      height = mount.clientHeight
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: 0, y: 0 }
    function onMove(e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)

    const cur = sample(0)
    let progress = 0
    let raf = 0
    let last = performance.now()
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(wrap)

    function readProgress() {
      const rect = wrap.getBoundingClientRect()
      const max = rect.height - window.innerHeight
      progress = max > 0 ? Math.min(1, Math.max(0, -rect.top / max)) : 0
    }

    function frame(now) {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      readProgress()
      const target = sample(progress)
      // x é deslocado em telas estreitas para o troféu ficar atrás do texto
      const narrow = width < 760
      const k = 1 - Math.pow(0.001, dt)
      cur.x += ((narrow ? 0 : target.x) - cur.x) * k
      cur.y += ((narrow ? target.y + 1.2 : target.y) - cur.y) * k
      cur.z += ((narrow ? target.z + 3 : target.z) - cur.z) * k
      cur.scale += (target.scale - cur.scale) * k
      cur.spin += (target.spin - cur.spin) * k

      const t = now / 1000
      trophy.position.set(cur.x, cur.y + Math.sin(t * 1.2) * 0.08, 0)
      trophy.scale.setScalar(cur.scale)
      trophy.rotation.y = reduced ? 0.5 : cur.spin + t * 0.25
      if (crown) {
        crown.rotation.y = t * 0.9
        crown.position.y = 4.0 + Math.sin(t * 2) * 0.08
      }
      camera.position.set(mouse.x * 0.6, 1.2 - mouse.y * 0.3, cur.z)
      camera.lookAt(cur.x * 0.15, 0.4, 0)
      magenta.position.x = 3 + Math.sin(t) * 2

      for (let i = 0; i < COUNT; i++) {
        const d = data[i]
        if (!reduced) d.y -= d.fall * dt
        if (d.y < -6) d.y = 9
        d.r += d.rs * dt
        dummy.position.set(d.x, d.y, d.z)
        dummy.rotation.set(d.r, d.r * 0.7, d.r * 0.4)
        dummy.scale.setScalar(d.s)
        dummy.updateMatrix()
        confetti.setMatrixAt(i, dummy.matrix)
      }
      confetti.instanceMatrix.needsUpdate = true

      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) o.material.dispose?.()
      })
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [wrapRef])

  return <div className="camp-canvas" ref={mountRef} aria-hidden="true" />
}
