'use client'

import { useEffect, useRef, useState } from 'react'

const WHATSAPP = 'https://wa.me/393513119539?text=Hola!%20Vi%20tu%20página%20y%20quiero%20el%20servicio.'

const SERVICIOS = [
  { icon: '🏗️', title: 'Estructuras Metálicas', desc: 'Techos, galpones, escaleras y estructuras a medida para uso residencial.'},
  { icon: '🚪', title: 'Rejas y Portones', desc: 'Instalación de rejas, portones corredizos, barandas y cercos.' },
  { icon: '🔧', title: 'Reparaciones', desc: 'Reparación de piezas rotas, grietas y cualquier trabajo de mantenimiento en metal.' },
  { icon: '📐', title: 'Trabajo a Medida', desc: '¿Tenés un plano o idea? Lo fabricamos. Cada proyecto es único y lo tratamos como tal.' },
]

const METODOS = [
  { num: '01', icon: '🔵', title: 'MIG', desc: 'Soldadura por hilo continuo con gas protector. Rápida, limpia y versátil para acero y aluminio.' },
  { num: '02', icon: '🟡', title: 'TIG', desc: 'Alta precisión con electrodo de tungsteno. Para trabajos finos y terminaciones impecables.' },
  { num: '03', icon: '⚡', title: 'Eléctrica', desc: 'Soldadura por electrodo revestido. Resistente y confiable para estructuras pesadas.' },
  { num: '04', icon: '🔥', title: 'Gas', desc: 'Soldadura oxiacetilénica. Perfecta para cortes, doblados y uniones en metales delgados.' },
]

const STATS = [
  { number: '100%', label: 'Trabajo personal' },
  { number: '10+', label: 'Técnicas de soldadura' },
  { number: '0', label: 'Intermediarios' },
  { number: '1', label: 'Responsable directo' },
]

const TYPEWRITER_TEXT = (
  <>
    Hola Soy un soldador independiente <br /> y me hago cargo de cada trabajo.
  </>
);


function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Home() {
  const sparksRef = useRef(null)
  const cursorRef = useRef(null)
  const cursorRingRef = useRef(null)
  const cursorGlowRef = useRef(null)
  const canvasRef = useRef(null)
  const statsRef = useRef(null)
  const contactBtnRef = useRef(null)
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    // ── CUSTOM CURSOR ──
    let ringX = 0, ringY = 0
    let glowX = 0, glowY = 0

    const onMove = (e) => {
      const { clientX: x, clientY: y } = e
      if (cursorRef.current) {
        cursorRef.current.style.left = x + 'px'
        cursorRef.current.style.top = y + 'px'
      }
      ringX += (x - ringX) * 0.55
      ringY += (y - ringY) * 0.55
      glowX += (x - glowX) * 0.55
      glowY += (y - glowY) * 0.55
    }

    const animCursor = () => {
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = ringX + 'px'
        cursorRingRef.current.style.top = ringY + 'px'
      }
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = glowX + 'px'
        cursorGlowRef.current.style.top = glowY + 'px'
      }
      requestAnimationFrame(animCursor)
    }

    window.addEventListener('mousemove', onMove)
    animCursor()

    // Cursor hover effect
    const interactives = document.querySelectorAll('a, button, [data-hover]')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (cursorRef.current) {
          cursorRef.current.style.width = '20px'
          cursorRef.current.style.height = '20px'
          cursorRef.current.style.background = 'var(--ember)'
        }
        if (cursorRingRef.current) {
          cursorRingRef.current.style.width = '55px'
          cursorRingRef.current.style.height = '55px'
          cursorRingRef.current.style.borderColor = 'rgba(255,140,0,0.8)'
        }
      })
      el.addEventListener('mouseleave', () => {
        if (cursorRef.current) {
          cursorRef.current.style.width = '12px'
          cursorRef.current.style.height = '12px'
          cursorRef.current.style.background = 'var(--fire)'
        }
        if (cursorRingRef.current) {
          cursorRingRef.current.style.width = '36px'
          cursorRingRef.current.style.height = '36px'
          cursorRingRef.current.style.borderColor = 'rgba(255,75,0,0.6)'
        }
      })
    })

    // ── PARTICLES CANVAS ──
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    let animId

    if (canvas && ctx) {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight

      const particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.1,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#FF4B00' : '#FF8C00',
        life: Math.random(),
      }))

      const animParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        particles.forEach(p => {
          p.x += p.vx
          p.y += p.vy
          p.life -= 0.003
          if (p.life <= 0 || p.y < 0) {
            p.x = Math.random() * canvas.width
            p.y = canvas.height + 10
            p.life = Math.random() * 0.8 + 0.2
            p.vx = (Math.random() - 0.5) * 0.4
            p.vy = -Math.random() * 0.5 - 0.1
          }
          ctx.save()
          ctx.globalAlpha = p.life * p.alpha
          ctx.fillStyle = p.color
          ctx.shadowBlur = 6
          ctx.shadowColor = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        })
        animId = requestAnimationFrame(animParticles)
      }

      animParticles()

      const onResize = () => {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
      window.addEventListener('resize', onResize)
    }

    // ── HERO SPARKS ──
    const container = sparksRef.current
    if (container) {
      container.innerHTML = '' // Limpia antes de rellenar para evitar duplicados
      for (let i = 0; i < 30; i++) {
        const s = document.createElement('div')
        s.className = 'spark'
        s.style.setProperty('--x', Math.random() * 90 + 5 + '%')
        s.style.setProperty('--y', Math.random() * 90 + 5 + '%')
        s.style.setProperty('--d', (2 + Math.random() * 4) + 's')
        s.style.setProperty('--delay', (Math.random() * 6) + 's')
        s.style.setProperty('--tx', (Math.random() * 100 - 50) + 'px')
        s.style.setProperty('--ty', -(40 + Math.random() * 100) + 'px')
        s.style.setProperty('--size', (1 + Math.random() * 3) + 'px')
        container.appendChild(s)
      }
    }

    // ── 3D TILT on service cards ──
    const tiltCards = document.querySelectorAll('.tilt-card')
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(5px)`
      })
      card.addEventListener('mouseleave', () => {
        card.style.transform = ''
      })
    })

    // ── SCROLL REVEAL ──
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80)
        }
      })
    }, { threshold: 0.07 })
    reveals.forEach(r => observer.observe(r))

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animId)
      observer.disconnect()
    }
  }, [])

  // Spark burst on WhatsApp click
  const handleContactClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = e.clientX - rect.left
    const cy = e.clientY - rect.top
    const id = Date.now()
    const particles = Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2
      const dist = 40 + Math.random() * 40
      return {
        bx: Math.cos(angle) * dist,
        by: Math.sin(angle) * dist,
        bd: 0.4 + Math.random() * 0.4,
      }
    })
    setBursts(b => [...b, { id, cx, cy, particles }])
    setTimeout(() => setBursts(b => b.filter(x => x.id !== id)), 1000)
  }

  return (
    <>
      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={cursorRingRef} />
      <div className="cursor-glow" ref={cursorGlowRef} />

      {/* Floating particles background */}
      <canvas id="particles-canvas" ref={canvasRef} />

      {/* ── NAV RESPONSIVO ── */}
      <nav className="nav" style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
        <div className="nav-logo">Welder<span>One</span><span className="nav-logo-dot" /></div>
        <ul className="nav-links">
          <li><a onClick={() => scrollTo('servicios')}>Servicios</a></li>
          <li><a onClick={() => scrollTo('metodos')}>Métodos</a></li>
          <li><a onClick={() => scrollTo('contacto')} className="nav-cta">Contacto</a></li>
        </ul>
      </nav>

      {/* ── HERO OPTIMIZADO PARA CELULAR ── */}
      <section 
        className="hero" 
        style={{ 
          height: '100dvh', 
          minHeight: '-webkit-fill-available', 
          width: '100%', 
          maxWidth: '100vw', 
          overflow: 'hidden', 
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px' 
        }}
      >
        <div className="hero-orb-1" /><div className="hero-orb-2" />
        <div className="hero-grid" /><div className="hero-scanline" />
        <div className="sparks" ref={sparksRef} style={{ pointerEvents: 'none' }} />

        <div 
          className="hero-content" 
          style={{ 
            width: '100%', 
            maxWidth: '600px', 
            textAlign: 'center',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div className="hero-eyebrow" style={{ maxWidth: '100%' }}>
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text" style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
              Soldadura Profesional · Italia
            </span>
          </div>

          <h1 
            className="glitch-title" 
            data-text="BIENVENIDO A WELDERONE"
            style={{ fontSize: 'clamp(1.8rem, 6vw, 3.5rem)', lineHeight: '1.2', width: '100%' }}
          >
            BIENVENIDO A WELDERONE
          </h1>

          <div className="typewriter-wrap" style={{ maxWidth: '100%', overflow: 'hidden' }}>
            <p className="typewriter" style={{ fontSize: 'clamp(0.9rem, 3vw, 1.2rem)' }}>
              {TYPEWRITER_TEXT}
            </p>
          </div>

          <div 
            className="hero-cta" 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '15px', 
              width: '100%',
              maxWidth: '320px', 
              marginTop: '25px'
            }}
          >
            <a onClick={() => scrollTo('contacto')} className="btn-fire" style={{ cursor: 'none', width: '100%' }}>
              ⚡ Necesito el servicio
            </a>
            <a onClick={() => scrollTo('servicios')} className="btn-ghost" style={{ cursor: 'none', width: '100%' }}>
              ¿Qué hago?
            </a>
          </div>
        </div>

        <div className="scroll-indicator" style={{ pointerEvents: 'none' }}>
          <div className="scroll-line" />
          <span className="scroll-text">Scroll</span>
        </div>
      </section>

      <div className="divider" />

      {/* ── SERVICIOS ── */}
      <section id="servicios" className="section-servicios">
        <div className="servicios-layout">
          <div className="servicios-left">
            <div className="section-eyebrow reveal-left">
              <div className="section-eyebrow-line" />
              <span className="section-eyebrow-text">Lo que hacemos</span>
            </div>
            <h2 className="section-title reveal-left" style={{ transitionDelay: '0.1s' }}>
              SERVICIOS <span>DE</span><br />SOLDADURA
            </h2>
            <p className="section-desc reveal-left" style={{ transitionDelay: '0.2s' }}>
              Desde estructuras industriales hasta reparaciones del hogar. Cada trabajo recibe la misma atención y precisión.
            </p>
          </div>
          <div className="servicios-right">
            {SERVICIOS.map((s, i) => (
              <div key={s.title} className="service-item tilt-card reveal-right" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="border-trace" />
                <div className="service-item-icon">{s.icon}</div>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── MÉTODOS ── */}
      <section id="metodos" className="section-metodos">
        <div className="metodos-lines">
          {[15, 45, 75].map((top, i) => (
            <div key={i} className="metodos-line" style={{ '--ltop': top + '%', '--ld': (3 + i) + 's', '--ldelay': (i * 1.3) + 's' }} />
          ))}
        </div>
        <div className="section-eyebrow reveal">
          <div className="section-eyebrow-line" />
          <span className="section-eyebrow-text">Tecnología aplicada</span>
        </div>
        <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>TRABAJO CON <span>LOS MEJORES</span><br />MÉTODOS</h2>
        <p className="section-desc reveal" style={{ transitionDelay: '0.2s' }}>Dominio completo de las técnicas más utilizadas en soldadura profesional.</p>
        <div className="metodos-grid">
          {METODOS.map((m, i) => (
            <div key={m.title} className="metodo-card tilt-card reveal-scale" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="metodo-number">{m.num}</div>
              <span className="metodo-icon">{m.icon}</span>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── STATS ── */}
      <section className="stats-band" ref={statsRef}>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div key={s.label} className="stat-item reveal-scale" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="stat-number">{s.number}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── CONTACTO ── */}
      <section id="contacto" className="section-contacto">
        <div className="contacto-ring" /><div className="contacto-ring-2" /><div className="contacto-ring-3" />
        <div className="contacto-inner">
          <div className="section-eyebrow reveal"><div className="section-eyebrow-line" /><span className="section-eyebrow-text">Hablemos</span></div>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>¿LISTO PARA<br /><span>EMPEZAR?</span></h2>
          <p className="section-desc reveal" style={{ transitionDelay: '0.2s' }}>
            Mandame un mensaje por WhatsApp para coordinar los detalles. Juntos encontramos la mejor solución en metal para lo que necesites
          </p>
          <div className="contact-btn-wrap reveal" style={{ transitionDelay: '0.3s' }}>
            <a
              href={WHATSAPP}
              className="contact-btn"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleContactClick}
              ref={contactBtnRef}
              style={{ cursor: 'none' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contactame
            </a>
            {bursts.map(burst => (
              <div key={burst.id} className="spark-burst" style={{ left: burst.cx, top: burst.cy }}>
                {burst.particles.map((p, i) => (
                  <div key={i} className="burst-particle" style={{
                    '--bx': p.bx + 'px', '--by': p.by + 'px', '--bd': p.bd + 's',
                    background: i % 2 === 0 ? '#FF4B00' : '#FFD000'
                  }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-logo">Welder<span>One</span></div>
        <p>© 2026 WelderOne · Todos los derechos reservados</p>
      </footer>
    </>
  )
}