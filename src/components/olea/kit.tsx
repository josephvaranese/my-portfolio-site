/* ==========================================================================
   Shared kit for the page sections (layout and motion adapted from the
   open-source "Olea" landing page template).
   Every section keeps its own prefixed CSS; this file holds the hooks,
   brand tokens and small pieces they all share.
   ========================================================================== */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/* ---------- brand tokens (360 Research Partners design system) ---------- */
export const T = {
  ink: '#1c2b2e',
  muted: '#4d5e62',
  line: '#d3dcd8',
  s50: '#fbfaf7',
  s100: '#f5f3ee',
  s200: '#e8efec',
  s300: '#d9e6e2',
  brand: '#2e6b66',
  deep: '#183d3b',
  mid: '#5a948b',
  light: '#8fbab1',
  soft: '#cde2dc',
  accent: '#8e5634', // clay: once per view
  accentSoft: '#f0dfd0',
}
export const SANS = "'DM Sans Variable','DM Sans',Arial,sans-serif"
export const SERIF = "'Source Serif 4 Variable','Source Serif 4',Georgia,serif"
export const EASE = 'cubic-bezier(.16,1,.3,1)'

/* ---------- hooks ---------- */

// useLayoutEffect warns during server rendering; this runs it only in the browser.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Width of a section's own wrapper. Starts at the design width so server HTML and first client render match. */
export function useSectionWidth<T extends HTMLElement>(initial = 1440) {
  const ref = useRef<T>(null)
  const [w, setW] = useState(initial)
  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const on = () => setW(el.clientWidth)
    on()
    const ro = new ResizeObserver(on)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

/** Viewport height (the hero fills exactly one screen on desktop and tablet). */
export function useViewportHeight(initial = 900) {
  const [h, setH] = useState(initial)
  useIsoLayoutEffect(() => {
    const on = () => setH(window.innerHeight)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return h
}

export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

export const at = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  position: 'absolute', left, top, width, height,
})

/** Builds the scroll-reveal wrapper for a section prefix. */
export function createReveal(P: string) {
  return function Reveal({ children, delay = 0, style, className = '' }: { children: ReactNode; delay?: number; style?: CSSProperties; className?: string }) {
    const [ref, v] = useInView<HTMLDivElement>()
    return (
      <div ref={ref} data-anim className={`${P}-rv ${v ? 'is-visible' : ''} ${className}`} style={{ ...style, transitionDelay: v ? `${delay}ms` : '0ms' }}>
        {children}
      </div>
    )
  }
}

/** Counts 0 → target while active, resets when the section leaves. */
export function CountUp({ to, suffix = '', active, duration = 1600 }: { to: number; suffix?: string; active: boolean; duration?: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) { setN(0); return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, to, duration])
  return <>{n}{suffix}</>
}

export function Arrow({ P, size = 16 }: { P: string; size?: number }) {
  return (
    <svg className={`${P}-arrow`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

/** Pill button with icon box. Hover: fill sweeps in, label rolls, lift. tone "light" for dark backgrounds. */
export function ArrowButton({ P, label, href, tone = 'dark' }: { P: string; label: string; href: string; tone?: 'light' | 'dark' }) {
  return (
    <a href={href} className={`${P}-btn ${P}-btn--${tone}`}>
      <span className={`${P}-btn__fill`} />
      <span className={`${P}-btn__label`}><span data-t={label}>{label}</span></span>
      <span className={`${P}-btn__icon`}><Arrow P={P} /></span>
    </a>
  )
}

/** The 360 mark: a hub with six nodes on a ring. One node in clay. */
export function RingMark({ size = 34, color = 'currentColor', accent = T.accent, spin = false }: { size?: number; color?: string; accent?: string; spin?: boolean }) {
  const nodes = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2
    return { x: 17 + 12 * Math.cos(a), y: 17 + 12 * Math.sin(a) }
  })
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" fill="none" aria-hidden>
      <g className={spin ? 'kit-spin' : undefined} style={{ transformOrigin: '17px 17px' }}>
        <circle cx="17" cy="17" r="12" stroke={color} strokeWidth={1.2} opacity={0.7} />
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i === 1 ? 2.6 : 2} fill={i === 1 ? accent : color} />
        ))}
      </g>
      <circle cx="17" cy="17" r="5" fill={color} />
    </svg>
  )
}

/**
 * Image or video slot. With no `src` it shows a labeled placeholder so the missing asset is obvious.
 * Add the file path in src/data/site.ts (media) and it renders the real image or video instead.
 */
export function Media({ src, alt = '', label, size, tone = 'light', className, style, position = 'center' }: {
  src?: string; alt?: string; label: string; size: string; tone?: 'light' | 'dark'; className?: string; style?: CSSProperties; position?: string
}) {
  const fill: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: position }
  if (src) {
    return /\.(mp4|webm)$/i.test(src)
      ? <video className={className} src={src} autoPlay muted loop playsInline style={{ ...fill, ...style }} />
      : <img className={className} src={src} alt={alt} style={{ ...fill, ...style }} />
  }
  const dark = tone === 'dark'
  return (
    <div className={className} role="img" aria-label={`Placeholder: ${label}`} style={{
      ...fill,
      background: dark
        ? `repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 2px, transparent 2px 22px), linear-gradient(160deg, ${T.brand} 0%, ${T.deep} 70%)`
        : `repeating-linear-gradient(135deg, rgba(24,61,59,.05) 0 2px, transparent 2px 22px), linear-gradient(160deg, ${T.s200} 0%, ${T.s300} 100%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
    }}>
      <span style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '10px 16px', borderRadius: 10,
        border: `1px dashed ${dark ? 'rgba(255,255,255,.35)' : 'rgba(24,61,59,.3)'}`,
        background: dark ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.5)',
        color: dark ? 'rgba(255,255,255,.8)' : T.muted, font: `500 11px/1.3 ${SANS}`, letterSpacing: '.04em', textTransform: 'uppercase', textAlign: 'center',
      }}>
        <span>Image placeholder · {label}</span>
        <span style={{ opacity: 0.75, letterSpacing: '.02em' }}>{size}</span>
      </span>
    </div>
  )
}

/** Reset, reveal, eyebrow line and button styles shared by every section. */
export function baseCss(P: string) {
  return `
.${P}-root{display:block;width:100%;font-family:${SANS};color:${T.ink};line-height:1.5;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;overflow-x:clip}
.${P}-root :where(*,*::before,*::after){box-sizing:border-box;border:0 solid currentColor}
.${P}-root :where(h1,h2,h3,h4,p,figure,blockquote,ul,ol){margin:0;padding:0}
.${P}-root :where(h1,h2,h3,h4){font-size:inherit;font-weight:inherit;font-family:inherit;color:inherit}
.${P}-root :where(a){color:inherit;text-decoration:inherit}
.${P}-root :where(button,input){font:inherit;color:inherit;line-height:inherit;margin:0;padding:0;background:transparent;-webkit-appearance:none;appearance:none}
.${P}-root :where(button,[role=button]){cursor:pointer}
.${P}-root :where(img,svg,video){display:block;vertical-align:middle}
.${P}-root :where(ul){list-style:none}
.${P}-rv{opacity:0;transform:translateY(64px) scale(.96);filter:blur(12px);transition:opacity 1.1s ${EASE},transform 1.1s ${EASE},filter 1.1s ${EASE}}
.${P}-rv.is-visible{opacity:1;transform:none;filter:none}
.${P}-line{transform:scaleX(0);transform-origin:left;transition:transform 1.4s ${EASE}}
.${P}-line.is-on{transform:scaleX(1)}
.${P}-btn{position:relative;display:inline-flex;align-items:center;gap:40px;height:44px;padding:5px 5px 5px 18px;border:0;border-radius:12px;overflow:hidden;isolation:isolate;cursor:pointer;transition:transform .45s ${EASE},box-shadow .45s;white-space:nowrap;flex:none}
.${P}-btn__fill{position:absolute;inset:0;transform:scaleX(0);transform-origin:left;transition:transform .55s ${EASE};z-index:-1}
.${P}-btn__label{position:relative;display:block;height:17px;overflow:hidden;font:500 14px/120% ${SANS};transition:color .4s}
.${P}-btn__label>span{display:block;transition:transform .5s ${EASE}}
.${P}-btn__label>span::after{content:attr(data-t);position:absolute;left:0;top:100%}
.${P}-btn__icon{display:flex;align-items:center;justify-content:center;width:40px;height:34px;border-radius:9px;transition:background .4s,color .4s}
.${P}-btn--dark{background:${T.deep};color:#fff}.${P}-btn--dark .${P}-btn__fill{background:${T.soft}}.${P}-btn--dark .${P}-btn__icon{background:#fff;color:${T.deep}}
.${P}-btn--dark:hover .${P}-btn__label{color:${T.ink}}.${P}-btn--dark:hover .${P}-btn__icon{background:${T.deep};color:#fff}
.${P}-btn--light{background:#fff;color:${T.ink}}.${P}-btn--light .${P}-btn__fill{background:${T.brand}}.${P}-btn--light .${P}-btn__icon{background:${T.deep};color:#fff}
.${P}-btn--light:hover .${P}-btn__label{color:#fff}.${P}-btn--light:hover .${P}-btn__icon{background:#fff;color:${T.deep}}
.${P}-arrow{transition:transform .45s ${EASE}}
.${P}-btn:hover{transform:translateY(-3px);box-shadow:0 14px 30px -12px rgba(24,61,59,.45)}
.${P}-btn:hover .${P}-btn__fill{transform:scaleX(1)}
.${P}-btn:hover .${P}-btn__label>span{transform:translateY(-100%)}
.${P}-btn:hover .${P}-arrow{transform:translateX(2px) rotate(-45deg)}
.${P}-btn:active{transform:translateY(-1px) scale(.97)}
.${P}-root :focus-visible{outline:2px solid ${T.brand};outline-offset:3px}
.${P}-eyebrow{font:500 11px/120% ${SANS};letter-spacing:.06em;text-transform:uppercase;color:${T.brand}}
.${P}-idx{font:500 11px/120% ${SANS};letter-spacing:.06em;text-transform:uppercase;color:${T.muted}}
.${P}-body{font:400 15px/155% ${SANS}}
.${P}-h2{font:500 52px/110% ${SERIF};letter-spacing:-.015em;color:${T.ink}}
.kit-spin{animation:kit-spin 40s linear infinite}
@keyframes kit-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.${P}-rv,.${P}-line{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}.kit-spin{animation:none}}
`
}

/** Thin rule that draws in, with the section label and index under it. */
export function Eyebrow({ P, active, label, index, dark = false }: { P: string; active: boolean; label: string; index: string; dark?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-anim className={`${P}-line ${active ? 'is-on' : ''}`} style={{ height: 1, background: dark ? 'rgba(255,255,255,0.16)' : T.line }} />
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className={`${P}-eyebrow`} style={dark ? { color: T.soft } : undefined}>{label}</span>
        <span className={`${P}-idx`} style={dark ? { color: 'rgba(255,255,255,.6)' } : undefined}>{index}</span>
      </div>
    </div>
  )
}
