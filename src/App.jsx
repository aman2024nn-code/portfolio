import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Menu, Moon, Sun, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'Portfolio Website',
    type: 'Web design / Development',
    tone: 'lavender',
    visual: 'folio',
    description: 'A personal space for selected work, ideas, and experiments.',
  },
  {
    title: 'Landing Page Design',
    type: 'Interface / Responsive',
    tone: 'blue',
    visual: 'landing',
    description: 'A focused landing page built around clear content and simple interactions.',
  },
  {
    title: 'Mini JavaScript Project',
    type: 'JavaScript / Interaction',
    tone: 'orange',
    visual: 'javascript',
    description: 'A small browser experiment exploring the details of interaction.',
  },
]

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git & GitHub', 'Java', 'PostgreSQL', 'Python']
const skillDetails = [
  'Semantic markup and clear document structure.',
  'Responsive layouts, visual styling, and motion.',
  'Browser logic and interactive behavior.',
  'Reusable components and state-driven interfaces.',
  'Version control and collaborative workflows.',
  'Object-oriented programming fundamentals.',
  'Relational data and SQL queries.',
  'Scripting and general-purpose programming.',
]
const skillBookColors = ['yellow', 'blue', 'green', 'red', 'pink', 'blue', 'green', 'cream']
const navItems = ['About', 'Work', 'Skills', 'Contact']
const uiSoundNotes = {
  click: [{ frequency: 520, start: 0, duration: 0.075, volume: 0.028 }],
  hover: [{ frequency: 760, start: 0, duration: 0.055, volume: 0.016 }],
  transition: [
    { frequency: 440, start: 0, duration: 0.16, volume: 0.022 },
    { frequency: 554, start: 0.055, duration: 0.17, volume: 0.018 },
    { frequency: 659, start: 0.11, duration: 0.19, volume: 0.014 },
  ],
}

function playUiSound(audioContextRef, sound) {
  const AudioContextConstructor = window.AudioContext ?? window.webkitAudioContext
  if (!AudioContextConstructor) return

  const context = audioContextRef.current ?? (audioContextRef.current = new AudioContextConstructor())
  const schedule = () => {
    const now = context.currentTime
    uiSoundNotes[sound].forEach(({ frequency, start, duration, volume }) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      const noteStart = now + start
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency, noteStart)
      gain.gain.setValueAtTime(0.0001, noteStart)
      gain.gain.exponentialRampToValueAtTime(volume, noteStart + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + duration)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(noteStart)
      oscillator.stop(noteStart + duration)
    })
  }

  if (context.state === 'suspended') {
    context.resume().then(schedule, () => {})
  } else {
    schedule()
  }
}

function useScrollScenes() {
  const root = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      if (prefersReducedMotion) return

      const heroCards = gsap.utils.toArray('.orbit-card')
      gsap.set(heroCards, { transformOrigin: '50% 50%' })
      const orbit = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      orbit
        .to('.orbit-card--one', { x: '-22vw', y: '-11vh', rotation: -13, scale: 0.9 }, 0)
        .to('.orbit-card--two', { x: '21vw', y: '-6vh', rotation: 12, scale: 0.92 }, 0)
        .to('.orbit-card--three', { x: '-11vw', y: '22vh', rotation: 8, scale: 0.87 }, 0)
        .to('.orbit-card--four', { x: '13vw', y: '20vh', rotation: -9, scale: 0.9 }, 0)
        .to('.hero-focus', {
          scale: () => {
            const focus = document.querySelector('.hero-focus')
            return Math.max(window.innerWidth / focus.offsetWidth, window.innerHeight / focus.offsetHeight) * 1.08
          },
          x: () => {
            const stage = document.querySelector('.orbit-stage').getBoundingClientRect()
            return window.innerWidth / 2 - (stage.left + stage.width / 2)
          },
          y: () => {
            const stage = document.querySelector('.orbit-stage').getBoundingClientRect()
            return window.innerHeight / 2 - (stage.top + stage.height / 2)
          },
          borderRadius: '2px',
          duration: 0.65,
        }, 0.2)
        .to('.orbit-card', { autoAlpha: 0, scale: 0.68, duration: 0.35 }, 0.64)
        .to('.hero-copy', { yPercent: -18, autoAlpha: 0, duration: 0.3 }, 0.58)

      gsap.utils.toArray('.project-row').forEach((row, index) => {
        const card = row.querySelector('.project-visual')
        gsap.fromTo(card,
          { xPercent: index % 2 === 0 ? -13 : 13, rotate: index % 2 === 0 ? -3 : 3 },
          {
            xPercent: 0,
            rotate: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'center center',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        )
        gsap.to(card, {
          y: (projects.length - index - 1) * -18,
          scale: 1 - (projects.length - index - 1) * 0.035,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top top+=100',
            end: 'bottom top+=100',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      })

      gsap.fromTo('.lens-card',
        { yPercent: 105, rotate: -7 },
        {
          yPercent: -125,
          rotate: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.lens-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        },
      )
      gsap.to('.lens-card--back', {
        yPercent: -155,
        rotate: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.lens-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
      })

      gsap.fromTo('.about-copy span', { filter: 'blur(10px)', letterSpacing: '0.12em', autoAlpha: 0.2 }, {
        filter: 'blur(0px)',
        letterSpacing: '0em',
        autoAlpha: 1,
        stagger: 0.025,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.about-copy', start: 'top 78%', once: true },
      })
      gsap.fromTo('.section-heading', { letterSpacing: '0.16em' }, {
        letterSpacing: '0em',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work-section', start: 'top 80%', once: true },
      })
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    const scrollKey = `portfolio-scroll:${window.location.pathname}${window.location.search}`
    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    let restoreScheduled = false
    const saveScroll = () => {
      sessionStorage.setItem(scrollKey, String(window.scrollY))
    }
    const restoreScroll = () => {
      const savedPosition = sessionStorage.getItem(scrollKey)
      if (savedPosition === null) {
        refresh()
        return
      }
      if (restoreScheduled) return
      restoreScheduled = true
      const scrollY = Number(savedPosition)
      requestAnimationFrame(() => requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        window.scrollTo(0, scrollY)
        ScrollTrigger.update()
        sessionStorage.removeItem(scrollKey)
      }))
    }
    const fontsReady = document.fonts?.ready
    fontsReady?.then(refresh)
    window.addEventListener('pagehide', saveScroll)
    window.addEventListener('load', restoreScroll)
    window.addEventListener('pageshow', restoreScroll)
    restoreScroll()

    return () => {
      window.removeEventListener('pagehide', saveScroll)
      window.removeEventListener('load', restoreScroll)
      window.removeEventListener('pageshow', restoreScroll)
      window.history.scrollRestoration = previousScrollRestoration
      context.revert()
    }
  }, [])

  return root
}

function usePrismScene(containerRef) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let cancelled = false
    let cleanup
    import('three').then((THREE) => {
      if (cancelled) return

      let renderer
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      } catch (error) {
        console.error('Unable to initialize the prismatic canvas.', error)
        container.dataset.fallback = 'true'
        return
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
      renderer.setSize(container.clientWidth, container.clientHeight)
      container.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
      const uniforms = {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      }
      const material = new THREE.ShaderMaterial({
        transparent: true,
        uniforms,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          precision highp float;
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uResolution;

          void main() {
            vec2 uv = vUv;
            float aspect = uResolution.x / max(uResolution.y, 1.0);
            vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
            p.x += sin(p.y * 3.5 + uTime * 0.22) * 0.025;
            float r = length(p);
            float lens = 1.0 - smoothstep(0.05, 0.55, abs(r - 0.32));
            float inner = 1.0 - smoothstep(0.08, 0.34, r);
            float bands = sin(r * 62.0 - atan(p.y, p.x) * 2.0 + uTime * 0.6);
            vec3 pink = vec3(0.937, 0.537, 0.651);
            vec3 yellow = vec3(0.906, 0.867, 0.184);
            vec3 green = vec3(0.169, 0.710, 0.271);
            vec3 red = vec3(0.941, 0.188, 0.196);
            vec3 blue = vec3(0.353, 0.525, 0.859);
            float phase = fract(r * 1.15 + bands * 0.18 + uTime * 0.025);
            vec3 spectrum = phase < 0.2 ? mix(pink, yellow, phase * 5.0)
              : phase < 0.4 ? mix(yellow, green, (phase - 0.2) * 5.0)
              : phase < 0.6 ? mix(green, blue, (phase - 0.4) * 5.0)
              : phase < 0.8 ? mix(blue, red, (phase - 0.6) * 5.0)
              : mix(red, pink, (phase - 0.8) * 5.0);
            float edge = (1.0 - smoothstep(0.25, 0.8, r)) * 0.18;
            vec3 color = spectrum * (lens * 0.42 + inner * 0.1) + pink * edge;
            float alpha = (lens * 0.72 + inner * 0.12 + edge) * (1.0 - smoothstep(0.22, 0.78, r));
            gl_FragColor = vec4(color, alpha);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      })
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
      scene.add(plane)

      const clock = new THREE.Clock()
      let animationFrame
      const render = () => {
        uniforms.uTime.value = clock.getElapsedTime()
        renderer.render(scene, camera)
        animationFrame = requestAnimationFrame(render)
      }
      render()
      const resizeObserver = new ResizeObserver(() => {
        renderer.setSize(container.clientWidth, container.clientHeight)
        uniforms.uResolution.value.set(container.clientWidth, container.clientHeight)
      })
      resizeObserver.observe(container)

      cleanup = () => {
        cancelAnimationFrame(animationFrame)
        resizeObserver.disconnect()
        plane.geometry.dispose()
        material.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    }).catch((error) => {
      if (cancelled) return
      console.error('Unable to load Three.js for the prismatic canvas.', error)
      container.dataset.fallback = 'true'
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [containerRef])
}

function MagneticLink({ href, children, className = '', target, rel }) {
  const button = useRef(null)
  useEffect(() => {
    const element = button.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const move = (event) => {
      const rect = element.getBoundingClientRect()
      gsap.to(element, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.14,
        y: (event.clientY - rect.top - rect.height / 2) * 0.18,
        duration: 0.35,
        ease: 'power3.out',
      })
    }
    const reset = () => gsap.to(element, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' })
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
      gsap.killTweensOf(element)
    }
  }, [])

  return <a ref={button} className={className} href={href} target={target} rel={rel}>{children}</a>
}

function ThemeToggle({ isLight, onToggle }) {
  return (
    <button
      className={`theme-toggle${isLight ? ' is-light' : ''}`}
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
      onClick={(event) => onToggle(event.currentTarget)}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <Moon className="theme-toggle__symbol" size={12} />
        <Sun className="theme-toggle__symbol" size={12} />
        <span className="theme-toggle__thumb">
          {isLight ? <Sun size={12} /> : <Moon size={12} />}
        </span>
      </span>
    </button>
  )
}

function createInkMask(centerX, centerY, radiusAt) {
  const pointCount = 40
  return Array.from({ length: pointCount }, (_, index) => {
    const angle = (index / pointCount) * Math.PI * 2
    const radius = radiusAt(angle)
    const x = centerX + Math.cos(angle) * radius
    const y = centerY + Math.sin(angle) * radius
    return `${x.toFixed(2)}px ${y.toFixed(2)}px`
  }).join(', ')
}

function App() {
  const root = useScrollScenes()
  const lensCanvas = useRef(null)
  const audioContext = useRef(null)
  const lastSkillHoverAt = useRef(-Infinity)
  const navTransitionSequence = useRef(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightMode, setLightMode] = useState(false)
  const [activeSkill, setActiveSkill] = useState(0)
  const [skillCardOpen, setSkillCardOpen] = useState(false)
  usePrismScene(lensCanvas)

  const cycleSkill = (direction) => setActiveSkill((current) => (current + direction + skills.length) % skills.length)
  const selectSkill = (index) => {
    setActiveSkill(index)
    setSkillCardOpen(true)
  }

  const playClickSound = (event) => {
    if (!(event.target instanceof Element)) return
    const control = event.target.closest('a, button')
    if (!control || control.classList.contains('wordmark') || control.classList.contains('theme-toggle') || control.closest('.main-nav')) return

    const isInPageLink = control.getAttribute('href')?.startsWith('#')
    playUiSound(audioContext, isInPageLink ? 'transition' : 'click')
  }

  const navigateFromNav = (event, item) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(item.toLowerCase())
    if (!target) return

    playUiSound(audioContext, 'transition')
    event.preventDefault()
    const hash = `#${target.id}`
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const transitionRect = event.currentTarget.getBoundingClientRect()
    const scrollToTarget = (behavior) => {
      if (target.id === 'home') {
        window.scrollTo({ top: 0, behavior })
        ScrollTrigger.update()
        return
      }
      target.scrollIntoView({ behavior, block: 'start' })
    }

    if (!document.startViewTransition || prefersReducedMotion) {
      setMenuOpen(false)
      if (window.location.hash !== hash) window.history.pushState(null, '', hash)
      scrollToTarget(prefersReducedMotion ? 'instant' : 'smooth')
      return
    }

    const root = document.documentElement
    const boxWidth = Math.min(82, root.clientWidth)
    const boxHeight = 54
    const left = Math.max(0, Math.min(root.clientWidth - boxWidth, transitionRect.left + transitionRect.width / 2 - boxWidth / 2))
    const top = Math.max(0, Math.min(window.innerHeight - boxHeight, transitionRect.top + transitionRect.height / 2 - boxHeight / 2))
    root.style.setProperty('--nav-open-top', `${top}px`)
    root.style.setProperty('--nav-open-right', `${root.clientWidth - left - boxWidth}px`)
    root.style.setProperty('--nav-open-bottom', `${window.innerHeight - top - boxHeight}px`)
    root.style.setProperty('--nav-open-left', `${left}px`)
    root.dataset.pageTransition = 'navigation'

    const transitionId = ++navTransitionSequence.current
    const clearTransitionMode = () => {
      if (transitionId === navTransitionSequence.current) delete root.dataset.pageTransition
    }
    const transition = document.startViewTransition(() => {
      setMenuOpen(false)
      if (window.location.hash !== hash) window.history.pushState(null, '', hash)
      scrollToTarget('instant')
    })
    transition.finished.then(clearTransitionMode, clearTransitionMode)
  }

  const toggleTheme = (origin) => {
    playUiSound(audioContext, 'transition')
    const nextMode = !lightMode
    const trigger = origin?.currentTarget ?? origin
    const rect = trigger?.getBoundingClientRect()
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    const farthestCorner = Math.max(
      Math.hypot(centerX, centerY),
      Math.hypot(window.innerWidth - centerX, centerY),
      Math.hypot(centerX, window.innerHeight - centerY),
      Math.hypot(window.innerWidth - centerX, window.innerHeight - centerY),
    )
    document.documentElement.style.setProperty('--ink-wipe-start', createInkMask(
      centerX,
      centerY,
      (angle) => 2 + Math.sin(angle * 5) * 1.1 + Math.cos(angle * 9) * 0.6,
    ))
    document.documentElement.style.setProperty('--ink-wipe-end', createInkMask(
      centerX,
      centerY,
      (angle) => farthestCorner * (1.22 + Math.sin(angle * 5 + 0.4) * 0.1 + Math.cos(angle * 9) * 0.045),
    ))
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => setLightMode(nextMode))
    } else {
      setLightMode(nextMode)
    }
  }

  return (
    <main ref={root} className={lightMode ? 'light-theme' : ''} onClickCapture={playClickSound}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Aman Pandey home" onClick={(event) => navigateFromNav(event, 'Home')}>AP<span>.</span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={(event) => navigateFromNav(event, item)}>{item}</a>)}
        </nav>
        <a className="availability" href="https://www.linkedin.com/in/aman-pandey-64b88737a" target="_blank" rel="noreferrer">Find me on LinkedIn</a>
        <ThemeToggle isLight={lightMode} onToggle={toggleTheme} />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-line" />Frontend developer           <span className="kicker-location">HTML / CSS / JavaScript</span></div>
          <h1>I make the<br /><span className="hero-word">web feel</span> <span className="hero-outline">right.</span></h1>
          <p>Hi, I’m Aman. I build clean, responsive interfaces with care for the small details.</p>
          <div className="hero-actions">
            <MagneticLink className="button button-light" href="#work">Explore my work <ArrowDown size={16} /></MagneticLink>
            <a className="text-link" href="#about">A little about me <span className="squiggle" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="orbit-stage" aria-hidden="true">
          <div className="orbit-guide orbit-guide--one" />
          <div className="orbit-guide orbit-guide--two" />
          <div className="orbit-card orbit-card--one mini-window mini-window--one"><span>HTML</span><b>&lt;/&gt;</b></div>
          <div className="orbit-card orbit-card--two mini-window mini-window--two"><span>CSS</span><b>#</b></div>
          <div className="orbit-card orbit-card--three mini-window mini-window--three"><span>JAVASCRIPT</span><b>{'{ }'}</b></div>
          <div className="orbit-card orbit-card--four mini-window mini-window--four"><span>REACT</span><b>◌</b></div>
          <div className="hero-focus">
            <span className="focus-caption">PORTFOLIO / 2026</span>
            <span className="focus-mark">A<span>.</span></span>
            <span className="focus-caption focus-caption--bottom">DESIGN & DEVELOPMENT</span>
          </div>
          <span className="orbit-note">Ideas in motion <span>↗</span></span>
        </div>
        <div className="hero-foot"><span>Scroll to explore</span><span className="hero-foot-line" /><span>Work / About / Contact</span></div>
      </section>

      <section className="about-section" id="about">
        <div className="about-side"><span className="eyebrow">A bit about me</span></div>
        <div className="about-copy">
          <h2 className="section-heading">Curious by nature.<br />Thoughtful by design.</h2>
          <p><span>I’m a frontend-focused web developer who enjoys turning ideas into clean and usable interfaces.</span> <span>I work mainly with HTML, CSS, and JavaScript, and I care about structured, readable, maintainable code.</span> <span>Right now, I’m strengthening my fundamentals through projects and a deeper understanding of modern web layouts and responsiveness.</span></p>
          <a className="arrow-link" href="#skills">What I work with <ArrowUpRight size={16} /></a>
        </div>
        <div className="about-decoration" aria-hidden="true"><div className="about-ring" /><span>AP</span></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-topline"><span className="eyebrow">A few things I’ve made</span><span className="side-index">SELECTED WORK / 2026</span></div>
        <div className="work-heading"><h2 className="section-heading">Selected<br />work<span className="heading-period">.</span></h2><p>Small steps, useful outcomes.<br />A selection of personal projects.</p></div>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-row project-row--${project.tone}`} style={{ zIndex: index + 1 }} key={project.visual}>
              <div className="project-meta"><div><h3>{project.title}</h3><span>{project.type}</span></div><ArrowUpRight size={17} className="project-arrow" /></div>
              <div className={`project-visual project-visual--${project.visual}`}>
                <div className="project-window">
                  <div className="window-top"><span className="window-dots"><i /><i /><i /></span><span>aman / {project.visual}</span><span>— □ ×</span></div>
                  {project.visual === 'folio' && <div className="folio-preview"><span>AMAN PANDEY <b>AP.</b></span><strong>Interfaces<br />with intent.</strong><div className="folio-lines"><i /><i /><i /></div><div className="folio-swatch" /></div>}
                  {project.visual === 'landing' && <div className="landing-preview"><div className="landing-orb" /><span>FORM / FUNCTION</span><strong>Make room<br />for ideas.</strong><i>Discover more ↗</i></div>}
                  {project.visual === 'javascript' && <div className="code-preview"><span>const <b>goodIdeas</b> = () =&gt; {'{'}</span><span className="code-indent">buildSomethingUseful();</span><span className="code-indent">learnSomethingNew();</span><span>{'}'}</span><b className="code-cursor">_</b></div>}
                </div>
                <span className="visual-caption">{project.description}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lens-section" aria-label="Creative coding experiment">
        <div className="lens-copy"><span className="lens-label">Built with curiosity</span><h2>Color shifts,<br />and perspective follows.</h2><p>A little experiment in shape, color, and code. Scroll through and watch it shift.</p></div>
        <div className="lens-stage">
          <div className="lens-canvas" ref={lensCanvas} aria-hidden="true" />
          <div className="lens-card lens-card--back"><span>LIGHT / 01</span><b>Color<br />in motion.</b><i>Three.js / Shader study</i></div>
          <div className="lens-card lens-card--front"><span>FORM / 02</span><b>Find a new<br />perspective.</b><i>Refraction, reimagined</i></div>
          <span className="lens-cross lens-cross--one">+</span><span className="lens-cross lens-cross--two">+</span>
        </div>
        <div className="lens-footer"><span>PRISMATIC STUDY</span><span>SCROLL TO DISTORT <ArrowDown size={14} /></span></div>
      </section>

      <section className="skills-section" id="skills">
        <div className="skills-top"><span className="skills-label">Tools I reach for</span><span className="side-index">A GROWING TOOLKIT</span></div>
        <div className="skills-content">
          <h2>Good work<br />starts with <span>good tools.</span></h2>
          <div
            className={`skill-library${skillCardOpen ? ' is-open' : ''}`}
            onPointerLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) setSkillCardOpen(false)
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) setSkillCardOpen(false)
            }}
          >
            <article id="skill-detail-card" className="skill-card" aria-hidden={!skillCardOpen}>
              <span className="skill-card-index">SKILL / {String(activeSkill + 1).padStart(2, '0')}</span>
              <h3 key={skills[activeSkill]}>{skills[activeSkill]}</h3>
              <p aria-live="polite">{skillDetails[activeSkill]}</p>
              <div className="skill-controls">
                <button onClick={() => cycleSkill(-1)} aria-label="Previous skill">←</button>
                <button onClick={() => cycleSkill(1)} aria-label="Next skill">→</button>
              </div>
            </article>
            <div className="skill-bookshelf" role="group" aria-label="Browse skills">
              {skills.map((skill, index) => (
                <button
                  key={skill}
                  className={`skill-book skill-book--${skillBookColors[index]}${index === activeSkill ? ' is-active' : ''}`}
                  style={{ '--book-height': `${156 + (index % 4) * 10}px` }}
                  aria-label={`Show ${skill} skill`}
                  aria-controls="skill-detail-card"
                  aria-pressed={index === activeSkill}
                  onPointerEnter={() => {
                    selectSkill(index)
                    if (performance.now() - lastSkillHoverAt.current >= 90) {
                      lastSkillHoverAt.current = performance.now()
                      playUiSound(audioContext, 'hover')
                    }
                  }}
                  onFocus={() => selectSkill(index)}
                  onClick={() => selectSkill(index)}
                >
                  <span>{skill}</span>
                </button>
              ))}
              <div className="skill-shelf" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-top"><span className="contact-label">Have something in mind?</span><span className="side-index">LET’S TALK</span></div>
        <h2>Let’s make<br />something <span>matter.</span></h2>
        <div className="contact-bottom"><p>Always glad to connect, exchange ideas, and work on something thoughtful.</p><MagneticLink className="button button-light contact-button" href="https://www.linkedin.com/in/aman-pandey-64b88737a" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></MagneticLink></div>
      </section>

      <footer className="site-footer">
        <a className="footer-name" href="#home">Aman Pandey<span>.</span></a>
        <span className="footer-note">Frontend developer — building clean web experiences.</span>
        <div className="social-links">
          <a href="https://github.com/aman2024nn-code" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/aman-pandey-64b88737a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="https://www.instagram.com/0_aman_pandey0" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
        </div>
        <span className="copyright">© 2026 Aman Pandey</span>
      </footer>
    </main>
  )
}

export default App
