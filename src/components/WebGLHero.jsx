import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Link } from 'react-router-dom'
import './WebGLHero.css'

export default function WebGLHero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000)
    camera.position.z = 6

    // Warm-toned particle field
    const count = 2200
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
      scales[i] = Math.random()
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const mat = new THREE.PointsMaterial({
      color: new THREE.Color('#d96b3a'),
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // Floating geometric ring as accent
    const ringGeo = new THREE.TorusGeometry(2.8, 0.012, 8, 80)
    const ringMat = new THREE.MeshBasicMaterial({ color: '#d96b3a', transparent: true, opacity: 0.18 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 5
    scene.add(ring)

    const ring2Geo = new THREE.TorusGeometry(4.2, 0.008, 8, 80)
    const ring2 = new THREE.Mesh(ring2Geo, new THREE.MeshBasicMaterial({ color: '#3d5c3a', transparent: true, opacity: 0.10 }))
    ring2.rotation.x = Math.PI / 3
    ring2.rotation.y = Math.PI / 6
    scene.add(ring2)

    let animId
    const clock = new THREE.Clock()

    const tick = () => {
      animId = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()
      points.rotation.y = t * 0.04
      points.rotation.x = t * 0.015
      ring.rotation.z = t * 0.06
      ring2.rotation.z = -t * 0.04
      renderer.render(scene, camera)
    }
    tick()

    const onResize = () => {
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-overlay" />

      <div className="hero-content container">
        <div className="hero-badge">
          <span className="badge-dot" />
          Trusted by 50,000+ homeowners
        </div>

        <h1 className="hero-h1">
          Your Home,<br />
          <em>Perfectly Serviced</em>
        </h1>

        <p className="hero-sub">
          Book verified plumbers, electricians, cleaners, massagers & more — in minutes. Same-day availability.
        </p>

        <div className="hero-search">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="What service do you need?" />
          <Link to="/services" className="btn btn-primary search-btn">Search</Link>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-n">12K+</span>
            <span className="stat-l">Professionals</span>
          </div>
          <div className="stat-sep" />
          <div className="stat">
            <span className="stat-n">50K+</span>
            <span className="stat-l">Jobs Completed</span>
          </div>
          <div className="stat-sep" />
          <div className="stat">
            <span className="stat-n">4.9★</span>
            <span className="stat-l">Avg Rating</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll to explore</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  )
}
