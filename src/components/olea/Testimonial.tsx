/* ==========================================================================
   06 · WHY PARTNER WITH US
   Auto-playing slider (pauses on hover, swipe on mobile) through the investigator benefits,
   with a counted summary row underneath. No testimonials yet: slots are marked for later.
   ========================================================================== */
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { piValue, services, phases, onboarding, media } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, CountUp, Eyebrow, Media } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'Why partner with us', index: '[ 05 ]' }
const HEADING = ['What changes when', 'you partner with us']
const SCORE = { value: '360°', of: 'end to end', note: 'One partner from study identification to closeout.' }
const SLIDES = piValue.map((v, i) => ({ ...v, num: String(i + 1).padStart(2, '0'), image: media.why[i] ?? '' }))
const STATS = [
  { to: services.length, suffix: '', text: 'service areas, from study acquisition to finance' },
  { to: phases.length, suffix: '', text: 'trial phases, each with a clear role for you and for us' },
  { to: onboarding.length, suffix: '', text: 'onboarding steps, done in about four weeks' },
]
const AUTOPLAY_MS = 7000

/* ---------- section kit ---------- */
const P = 'story'
const FRAME_W = 1440
const FRAME_H = 996
const Reveal = createReveal(P)

function ArrowIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg className={`${P}-arrow`} width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ transform: dir === 'left' ? 'scaleX(-1)' : undefined }}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

const CSS = `
${baseCss(P)}
.${P}-slide{transition:opacity .9s ${EASE},transform 1.2s ${EASE}}
.${P}-img{opacity:0;transform:scale(1.08)}
.${P}-img.is-on{opacity:1;transform:none}
.${P}-txt{opacity:0;transform:translateY(24px);pointer-events:none}
.${P}-txt.is-on{opacity:1;transform:none;pointer-events:auto;transition-delay:.15s}
.${P}-nav{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;box-sizing:border-box;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);color:#fff;cursor:pointer;transition:background .35s,color .35s,transform .35s}
.${P}-nav:hover{background:${T.soft};color:${T.ink};border-color:${T.soft};transform:translateY(-2px)}
.${P}-nav:active{transform:scale(.94)}
.${P}-body{color:#fff}
.${P}-cap{font:400 12px/140% ${SANS};color:rgba(255,255,255,.75)}
.${P}-hero{font:500 64px/100% ${SERIF};letter-spacing:-.02em;color:#fff;font-variant-numeric:tabular-nums}
.${P}-progress{position:absolute;left:0;bottom:0;height:2px;background:${T.soft};transform-origin:left}
@keyframes ${P}-prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.${P}-slide{transition:none}.${P}-progress{display:none}}
`

/* ---------- slider state (shared desktop/mobile) ---------- */
function useSlider(count: number) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI((x) => (x + 1) % count), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [i, paused, count])
  return { i, setPaused, prev: () => setI((x) => (x - 1 + count) % count), next: () => setI((x) => (x + 1) % count) }
}

/* ---------- shared pieces ---------- */
function Score({ size = 84 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Reveal delay={100} style={{ display: 'flex', alignItems: 'baseline', gap: 12, paddingTop: 24 }}>
        <span style={{ font: `500 ${size}px/100% ${SERIF}`, letterSpacing: '-0.03em', color: T.soft }}>{SCORE.value}</span>
        <span style={{ font: `400 20px/126% ${SERIF}`, color: '#fff' }}>{SCORE.of}</span>
      </Reveal>
      <Reveal delay={240}><span className={`${P}-body`}>{SCORE.note}</span></Reveal>
    </div>
  )
}
function Arrows({ i, prev, next }: { i: number; prev: () => void; next: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <button className={`${P}-nav`} onClick={prev} aria-label="Previous benefit"><ArrowIcon dir="left" /></button>
      <button className={`${P}-nav`} onClick={next} aria-label="Next benefit"><ArrowIcon dir="right" /></button>
      <span className={`${P}-body`} style={{ marginLeft: 8, fontVariantNumeric: 'tabular-nums' }} aria-live="polite">{i + 1} / {SLIDES.length}</span>
    </div>
  )
}
function SlideImages({ i, style, paused }: { i: number; style: CSSProperties; paused: boolean }) {
  return (
    <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', background: '#10302e', ...style }}>
      {SLIDES.map((sl, k) => (
        <Media key={sl.title} src={sl.image} label={`Slide ${k + 1}: ${sl.title}`} size="680 × 880" tone="dark" className={`${P}-slide ${P}-img ${k === i ? 'is-on' : ''}`} />
      ))}
      <span key={i} className={`${P}-progress`} style={{ width: '100%', animation: `${P}-prog ${AUTOPLAY_MS}ms linear both`, animationPlayState: paused ? 'paused' : 'running' }} />
    </div>
  )
}
function SlideTexts({ i, titleSize = 40, height }: { i: number; titleSize?: number; height: number }) {
  return (
    <div style={{ position: 'relative', height }}>
      {SLIDES.map((sl, k) => (
        <div key={sl.title} className={`${P}-slide ${P}-txt ${k === i ? 'is-on' : ''}`} aria-hidden={k !== i} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', border: `1px solid ${T.light}`, color: T.soft, font: `400 13px/1 ${SANS}` }}>{sl.num}</span>
          <p style={{ margin: 0, font: `500 ${titleSize}px/116% ${SERIF}`, letterSpacing: '-0.015em', color: '#fff' }}>{sl.title}</p>
          <p style={{ margin: 0, font: `400 ${Math.round(titleSize * 0.5)}px/150% ${SANS}`, color: 'rgba(255,255,255,.85)', maxWidth: 440 }}>{sl.body}</p>
          {/* TODO: add a short partner quote here once you have one you can publish. */}
        </div>
      ))}
    </div>
  )
}
function Stat({ s, active, style, numSize = 64 }: { s: (typeof STATS)[number]; active: boolean; style?: CSSProperties; numSize?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, ...style }}>
      <span className={`${P}-hero`} style={{ fontSize: numSize }}><CountUp to={s.to} suffix={s.suffix} active={active} /></span>
      <span className={`${P}-body`}>{s.text}</span>
    </div>
  )
}

/* ---------- desktop: 1440 × 996 artboard ---------- */
function TestimonialDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.2)
  const { i, prev, next, setPaused } = useSlider(SLIDES.length)
  const [hover, setHover] = useState(false)
  return (
    <section style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: T.deep }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={at(64, 120, 1312, 30)}><Eyebrow P={P} active={active} dark {...EYEBROW} /></div>

        {/* summary */}
        <div style={{ ...at(64, 222, 380, 440), display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h2 style={{ margin: 0, width: 380, font: `500 36px/118% ${SERIF}`, letterSpacing: '-0.01em', color: '#fff' }}>
              {HEADING.map((l, k) => <Reveal key={l} delay={k * 100}>{l}</Reveal>)}
            </h2>
            <Score />
          </div>
          <Reveal delay={320}><Arrows i={i} prev={prev} next={next} /></Reveal>
        </div>

        {/* slide */}
        <div onMouseEnter={() => { setPaused(true); setHover(true) }} onMouseLeave={() => { setPaused(false); setHover(false) }}>
          <Reveal delay={150} style={at(504, 222, 340, 440)}>
            <SlideImages i={i} paused={hover} style={{ width: 340, height: 440 }} />
          </Reveal>
          <div style={at(892, 262, 484, 360)}>
            <SlideTexts i={i} height={360} />
          </div>
        </div>

        {/* stats */}
        <div style={{ ...at(64, 734, 1312, 142), borderTop: '1px solid rgba(255,255,255,0.16)', display: 'flex', boxSizing: 'border-box' }}>
          {STATS.map((st, k) => (
            <Stat key={st.text} s={st} active={active} style={{ flex: 1, paddingTop: 40, paddingLeft: k ? 40 : 0, paddingRight: 24, borderLeft: k ? '1px solid rgba(255,255,255,0.16)' : undefined }} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- mobile ---------- */
function TestimonialMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.05)
  const { i, prev, next } = useSlider(SLIDES.length)
  const touchX = useRef<number | null>(null)
  return (
    <section ref={ref} style={{ background: T.deep, padding: '72px 20px' }}>
      <Eyebrow P={P} active={active} dark {...EYEBROW} />
      <h2 style={{ margin: '40px 0 0', font: `500 30px/118% ${SERIF}`, letterSpacing: '-0.01em', color: '#fff' }}>
        <Reveal>{HEADING.join(' ')}</Reveal>
      </h2>
      <Score size={68} />
      <div
        style={{ marginTop: 40 }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
          touchX.current = null
        }}
      >
        <SlideImages i={i} paused={false} style={{ width: '100%', aspectRatio: '340 / 400' }} />
        <div style={{ marginTop: 28 }}><SlideTexts i={i} titleSize={28} height={230} /></div>
        <div style={{ marginTop: 8 }}><Arrows i={i} prev={prev} next={next} /></div>
      </div>
      <div style={{ marginTop: 48, borderTop: '1px solid rgba(255,255,255,0.16)' }}>
        {STATS.map((st, k) => (
          <Stat key={st.text} s={st} active={active} numSize={52} style={{ padding: '28px 0', borderTop: k ? '1px solid rgba(255,255,255,0.16)' : undefined }} />
        ))}
      </div>
    </section>
  )
}

export default function Testimonial() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="why" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <TestimonialDesktop width={width} /> : <TestimonialMobile />}
    </div>
  )
}
