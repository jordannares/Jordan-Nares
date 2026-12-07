import { useEffect, useRef, useState } from "react"

import { motion, useReducedMotion } from "motion/react"

import * as THREE from "three"

import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Check,
  ExternalLink,
  Menu,
  X,
} from "lucide-react"

import ParticlePortrait from "./ParticlePortrait.tsx"

const heroTitleLines = [
  ["UI/UX", "DEVELOPER", "&"],

  ["WEB", "DESIGNER"],
]

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

function DottedPlane() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current

    if (!mount) return

    const canvas = document.createElement("canvas")

    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl")

    if (!context) return

    let renderer: THREE.WebGLRenderer

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,

        context,

        alpha: true,

        antialias: false,

        powerPreference: "low-power",
      })
    } catch {
      return
    }

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)

    camera.position.z = 6

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))

    renderer.setClearColor(0x000000, 0)

    mount.appendChild(renderer.domElement)

    const points: number[] = []

    for (let y = -2.3; y <= 2.3; y += 0.44) {
      for (let x = -2.3; x <= 2.3; x += 0.44) points.push(x, y, 0)
    }

    const geometry = new THREE.BufferGeometry()

    geometry.setAttribute(
      "position",

      new THREE.Float32BufferAttribute(points, 3),
    )

    const material = new THREE.PointsMaterial({
      color: 0xe9e9ed,

      size: 0.075,

      sizeAttenuation: true,
    })

    const plane = new THREE.Points(geometry, material)

    plane.rotation.z = -0.18

    scene.add(plane)

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect()

      renderer.setSize(width, height)

      camera.aspect = width / height

      camera.updateProjectionMatrix()
    }

    resize()

    let frame = 0

    let isVisible = true

    let isPageVisible = !document.hidden

    let lastRender = 0

    const animate = (time: number) => {
      frame = 0

      if (!isVisible || !isPageVisible) return

      if (time - lastRender >= 1000 / 30) {
        plane.rotation.z -= 0.00035

        renderer.render(scene, camera)

        lastRender = time
      }

      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)

    window.addEventListener("resize", resize)

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting

        if (isVisible && isPageVisible && !frame) {
          frame = requestAnimationFrame(animate)
        }
      },

      { rootMargin: "100px" },
    )

    visibilityObserver.observe(mount)

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden

      if (isPageVisible && isVisible && !frame) {
        frame = requestAnimationFrame(animate)
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      cancelAnimationFrame(frame)

      window.removeEventListener("resize", resize)

      document.removeEventListener("visibilitychange", onVisibilityChange)

      visibilityObserver.disconnect()

      geometry.dispose()

      material.dispose()

      renderer.dispose()

      renderer.domElement.remove()
    }
  }, [])

  return <div className="dot-plane" ref={mountRef} aria-hidden="true" />
}

const mainNavigation = [
  { section: "work", label: "Works", href: "#work" },
  { section: "about", label: "About me", href: "#about" },
  { section: "services", label: "Services", href: "#services" },
  { section: "contact", label: "Contact me", href: "#contact" },
] as const

type MainNavigationSection = typeof mainNavigation[number]["section"]

export default function Header() {
  const [open, setOpen] = useState(false)

  const [activeNav, setActiveNav] = useState<MainNavigationSection>("work")

  const shouldReduceMotion = useReducedMotion()

  const handleNavigationClick = (section: MainNavigationSection) => {
    setActiveNav(section)

    setOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <a className="logo" href="#top" aria-label="Jordan Nares home">
          Jordan <span>Nares</span>
        </a>
        <div className="nav-shell">
          <nav
            className={open ? "nav-links is-open" : "nav-links"}
            aria-label="Main navigation"
          >
            {mainNavigation.map(({ section, label, href }) => (
              <a
                key={section}
                className={activeNav === section ? "active" : undefined}
                href={href}
                onClick={() => handleNavigationClick(section)}
                aria-current={activeNav === section ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="social-links">
            <a
              href="https://www.behance.net/jordannare4f81"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
            >
              Bē
            </a>
            <a
              href="https://www.instagram.com/designar21/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/jordan-nares-55084810a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>
          </div>
          <a className="hire-button" href="mailto:jordannares21@gmail.com">
            Hire me <ExternalLink size={17} />
          </a>
          <button
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="works">
        <motion.div
          className="feature-card"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="code-icon">
            <Braces size={26} />
          </span>
          <span>
            <strong>Design + Code</strong>
            <small>One thoughtful process</small>
          </span>
          <Check className="check" size={28} />
        </motion.div>

        <div className="portrait-wrap">
          <ParticlePortrait />
        </div>

        <motion.div
          className="availability"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <i /> &#123; AVAILABLE TO WORK &#125;
        </motion.div>

        <motion.div
          className="art-mark"
          whileHover={{ scale: 1.04, rotate: -2 }}
        >
          <DottedPlane />
          <div className="art-label">
            <b>*</b>
            <span>
              Design
              <br />
              Meets
              <br />
              Details
            </span>
          </div>
        </motion.div>

        <div className="intro gs-reveal">
          Hey, I’m <span>Jordan.</span>
        </div>
        <h1 className="hero-title" aria-label="UI/UX DEVELOPER & WEB DESIGNER">
          {heroTitleLines.map((line, lineIndex) => (
            <span
              className="hero-title-line"
              aria-hidden="true"
              key={lineIndex}
            >
              {line.map((word, wordIndex) => {
                const wordIndexInTitle =
                  lineIndex === 0 ? wordIndex : wordIndex + 3

                return (
                  <span className="hero-title-word" key={word}>
                    <motion.span
                      className="hero-title-word-inner"
                      initial={shouldReduceMotion ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.8,

                        delay: shouldReduceMotion
                          ? 0
                          : 0.35 + wordIndexInTitle * 0.1,

                        ease: "easeOut",
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        <div className="hero-copy">
          <p className="gs-reveal">
            I create intuitive, thoughtful web experiences by
            <br className="desktop-break" />
            combining user-centered design with clean, modern
            <br className="desktop-break" />
            code.
          </p>
          <div className="hero-actions gs-reveal">
            <motion.a
              whileHover={{ x: 3 }}
              href="#work"
              className="primary-action"
            >
              Explore my work <ArrowUpRight size={19} />
            </motion.a>
            <motion.a
              whileHover={{ x: 3 }}
              href="#about"
              className="secondary-action"
            >
              A little about me <ArrowDownRight size={19} />
            </motion.a>
          </div>
        </div>

        <div className="location gs-reveal">
          <span /> BASED IN ALBAY, PHILIPPINES
        </div>
      </section>
    </>
  )
}
