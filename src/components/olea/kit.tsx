/* ==========================================================================
   Shared kit for the page sections (layout and motion adapted from the
   open-source "Olea" landing page template).
   Every section keeps its own prefixed CSS; this file holds the hooks,
   brand tokens and small pieces they all share.
   ========================================================================== */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type JSX } from 'react'
import { flushSync } from 'react-dom'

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
export function RingMark({ size = 34, color = 'currentColor', accent = T.accent, spin = false, label }: { size?: number; color?: string; accent?: string; spin?: boolean; label?: string }) {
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
      <circle cx="17" cy="17" r={label ? 8.6 : 5} fill={color} />
      {label && (
        <text x="17" y="17" textAnchor="middle" dominantBaseline="central" fill={T.deep} style={{ font: `600 6.4px ${SERIF}`, letterSpacing: '-0.02em' }}>{label}</text>
      )}
    </svg>
  )
}

/**
 * Image or video slot. With no `src` it shows a labeled placeholder so the missing asset is obvious.
 * Add the file path in src/data/site.ts (media) and it renders the real image or video instead.
 */
export function Media({ src, alt = '', label, size, tone = 'light', className, style, position = 'center', tagStyle }: {
  src?: string; alt?: string; label: string; size: string; tone?: 'light' | 'dark'; className?: string; style?: CSSProperties; position?: string; tagStyle?: CSSProperties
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
      ...fill, overflow: 'hidden',
      background: dark
        ? `linear-gradient(160deg, ${T.brand} 0%, ${T.deep} 75%)`
        : `linear-gradient(160deg, ${T.s200} 0%, ${T.s300} 100%)`,
      ...style,
    }}>
      {/* soft drifting light, so the slot reads as a finished surface until the real asset arrives */}
      <span aria-hidden className="kit-glow" style={{ position: 'absolute', inset: '-30%', background: dark
        ? 'radial-gradient(40% 35% at 30% 30%, rgba(143,186,177,.38), transparent 70%), radial-gradient(35% 30% at 75% 70%, rgba(205,226,220,.22), transparent 70%)'
        : 'radial-gradient(40% 35% at 30% 30%, rgba(255,255,255,.75), transparent 70%), radial-gradient(35% 30% at 75% 70%, rgba(143,186,177,.35), transparent 70%)' }} />
      <span style={{
        position: 'absolute', left: 16, bottom: 16, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 999,
        background: dark ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.7)', backdropFilter: 'blur(6px)',
        color: dark ? 'rgba(255,255,255,.85)' : T.muted, font: `500 10px/1.2 ${SANS}`, letterSpacing: '.04em', textTransform: 'uppercase', whiteSpace: 'nowrap', maxWidth: 'calc(100% - 32px)', overflow: 'hidden', textOverflow: 'ellipsis', ...tagStyle,
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M21 16l-5-5-8 8" /></svg>
        {label} · {size}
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
.kit-glow{animation:kit-drift 18s ease-in-out infinite alternate}
@keyframes kit-drift{from{transform:translate(-4%,-3%) scale(1)}to{transform:translate(5%,4%) scale(1.08)}}
@keyframes kit-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.${P}-rv,.${P}-line{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}.kit-spin,.kit-glow{animation:none}}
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

/* ==========================================================================
   Bento system: shared section spacing, 12-column grid, tiles and expandable tiles.
   Sections render <style>{BENTO_CSS}</style>; duplicates are harmless.
   ========================================================================== */
export const BENTO_CSS = `
.b-sec{padding:clamp(112px,12vw,184px) clamp(20px,4.45vw,64px)}
.b-wrap{max-width:1312px;margin:0 auto}
.b-head{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:48px;align-items:end;margin:64px 0 80px}
.b-h2{margin:0;font:500 clamp(38px,4.3vw,62px)/1.06 ${SERIF};letter-spacing:-.02em;color:inherit}
.b-lead{margin:0;font:400 17px/1.65 ${SANS};color:${T.muted};max-width:440px;justify-self:end}
.b-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;grid-auto-flow:row dense}
.b-tile{position:relative;border-radius:28px;padding:clamp(26px,2.6vw,40px);overflow:hidden;display:flex;flex-direction:column;gap:24px;min-width:0;transition:box-shadow .6s ${EASE},transform .6s ${EASE}}
.b-tile.is-media{padding:0;min-height:320px}
.b-tile:hover{box-shadow:0 28px 48px -34px rgba(24,61,59,.5)}
.b-linen{background:${T.s100};color:${T.ink}}
.b-paper{background:#fff;color:${T.ink}}
.b-mist{background:${T.s200};color:${T.ink}}
.b-sage{background:${T.s300};color:${T.ink}}
.b-soft{background:${T.soft};color:${T.ink}}
.b-deep{background:${T.deep};color:#fff}
.b-brand{background:${T.brand};color:#fff}
.b-dark-ink{color:#fff}
.b-label{font:500 11px/1.3 ${SANS};letter-spacing:.06em;text-transform:uppercase;color:${T.brand}}
.b-deep .b-label,.b-brand .b-label{color:${T.soft}}
.b-title{margin:0;font:500 clamp(24px,2.1vw,30px)/1.18 ${SERIF};letter-spacing:-.01em}
.b-text{margin:0;font:400 16px/1.65 ${SANS};color:${T.muted};max-width:560px}
.b-deep .b-text,.b-brand .b-text{color:rgba(255,255,255,.82)}
.b-num{font:500 clamp(64px,6vw,88px)/1 ${SERIF};letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.b-badge{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid ${T.light};font:400 12px/1 ${SANS};flex:none}
.b-deep .b-badge,.b-brand .b-badge{border-color:rgba(255,255,255,.4)}
.b-x{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid ${T.light};flex:none;transition:transform .5s ${EASE},background .35s,color .35s,border-color .35s}
.b-deep .b-x,.b-brand .b-x{border-color:rgba(255,255,255,.45)}
.b-toggle{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:flex-start;justify-content:space-between;gap:20px;width:100%}
.b-toggle:focus-visible{outline:2px solid ${T.brand};outline-offset:6px;border-radius:12px}
.b-toggle:hover .b-x{background:${T.deep};border-color:${T.deep};color:#fff;transform:rotate(90deg)}
.b-deep .b-toggle:hover .b-x,.b-brand .b-toggle:hover .b-x{background:#fff;border-color:#fff;color:${T.deep}}
.is-open>.b-toggle .b-x,.is-open .b-toggle .b-x{transform:rotate(45deg)}
.b-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .7s ${EASE}}
.b-acc>div{overflow:hidden;min-height:0}
.is-open>.b-acc{grid-template-rows:1fr}
.b-acc .b-in{opacity:0;transform:translateY(12px);transition:opacity .4s,transform .6s ${EASE}}
.is-open>.b-acc .b-in{opacity:1;transform:none;transition-delay:.15s}
.b-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.b-list li{display:flex;gap:12px;align-items:baseline;font:400 15px/1.55 ${SANS}}
.b-list li::before{content:'';flex:none;width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.55;transform:translateY(-2px)}
.b-chip{display:inline-block;padding:9px 16px;border-radius:999px;background:#fff;color:${T.ink};font:400 13px/1.45 ${SANS};white-space:nowrap}
@media (max-width:900px){.b-head{grid-template-columns:1fr;gap:24px;margin:48px 0 56px}.b-lead{justify-self:start}.b-grid{grid-template-columns:repeat(6,minmax(0,1fr))}.b-grid>*{grid-column:span 6!important;grid-row:auto!important}.b-grid>.b-half{grid-column:span 3!important}}
@media (max-width:560px){.b-grid{gap:16px}.b-grid>.b-half{grid-column:span 6!important}}
@media (prefers-reduced-motion:reduce){.b-acc,.b-acc .b-in,.b-x,.b-tile{transition:none!important}::view-transition-group(*){animation:none!important}}
::view-transition-group(*){animation-duration:.6s;animation-timing-function:${EASE}}
`

/** Single-open expand state. Uses the View Transitions API (when available) so the bento grid morphs as tiles resize. */
export function useExpand<K extends string | number>(initial: K | null = null) {
  const [open, setOpen] = useState<K | null>(initial)
  const toggle = (k: K) => {
    const next = open === k ? null : k
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (doc.startViewTransition && !reduce) doc.startViewTransition(() => flushSync(() => setOpen(next)))
    else setOpen(next)
  }
  return [open, toggle] as const
}

export function PlusIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

/**
 * Bento tile that opens to show more. `head` is always visible (inside the toggle button);
 * `children` show when open. `span`/`openSpan` are grid-column spans on the 12-column grid.
 */
export function ExpandTile({ id, open, onToggle, tone = 'linen', span, openSpan, rows, head, children, top, className = '', style }: {
  id: string; open: boolean; onToggle: () => void; tone?: string; span: number; openSpan?: number; rows?: number
  head: ReactNode; children: ReactNode; top?: ReactNode; className?: string; style?: CSSProperties
}) {
  const panel = `${id}-more`
  return (
    <div className={`b-tile b-${tone} ${open ? 'is-open' : ''} ${className}`} style={{ gridColumn: `span ${open && openSpan ? openSpan : span}`, gridRow: rows ? `span ${rows}` : undefined, viewTransitionName: id, ...style } as CSSProperties}>
      {top}
      <button className="b-toggle" onClick={onToggle} aria-expanded={open} aria-controls={panel}>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0, flex: 1 }}>{head}</span>
        <span className="b-x"><PlusIcon /></span>
      </button>
      <div className="b-acc" id={panel} role="region">
        <div><div className="b-in" style={{ paddingTop: 4 }}>{children}</div></div>
      </div>
    </div>
  )
}

/** Section label + heading + lead paragraph, with the drawn rule above. */
export function SectionHead({ P, active, label, index, heading, lead, dark = false, Reveal }: {
  P: string; active: boolean; label: string; index: string; heading: string[]; lead?: string; dark?: boolean
  Reveal: (p: { children: ReactNode; delay?: number; style?: CSSProperties; className?: string }) => JSX.Element
}) {
  return (
    <>
      <Eyebrow P={P} active={active} label={label} index={index} dark={dark} />
      <div className="b-head">
        <h2 className="b-h2">{heading.map((l, i) => <Reveal key={l} delay={i * 120}>{l}</Reveal>)}</h2>
        {lead && <Reveal delay={240} className="b-lead" style={dark ? { color: 'rgba(255,255,255,.8)' } : undefined}>{lead}</Reveal>}
      </div>
    </>
  )
}
