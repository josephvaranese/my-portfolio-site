/* ==========================================================================
   05 · OUR VALUES
   A vision card with the 360 ring, and six value cards. The audience chips dim the values
   that matter less to that audience.
   ========================================================================== */
import { useState, type CSSProperties } from 'react'
import { site, values, valueAudiences, cta } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, Eyebrow, RingMark } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'Our values', index: '[ 04 ]' }
const HEADING = ['The values behind', 'every study we run']
const LINK = { label: 'Work with us', href: cta.href }
const FILTERS = ['All', 'Investigators', 'Sponsors', 'Patients'] as const
type Filter = (typeof FILTERS)[number]
const VISION = { label: 'Our vision', text: site.vision, cta: { label: cta.label, href: cta.href } }
const CARDS = values.map((v, i) => ({ ...v, num: String(i + 1).padStart(2, '0'), tags: valueAudiences[v.title] ?? [] }))

/* ---------- section kit ---------- */
const P = 'form'
const FRAME_W = 1440
const FRAME_H = 1191
const Reveal = createReveal(P)

function ArrowUpRight() {
  return (
    <svg className={`${P}-arrow`} width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  )
}

const CSS = `
${baseCss(P)}
.${P}-chip{padding:9px 16px;border-radius:10px;border:0;background:${T.s100};color:${T.ink};font:400 13px/145% ${SANS};cursor:pointer;white-space:nowrap;transition:background .35s,color .35s,transform .35s}
.${P}-chip:hover{background:${T.s300};transform:translateY(-2px)}
.${P}-chip.is-active{background:${T.deep};color:#fff}
.${P}-card{transition:opacity .5s,filter .5s,transform .6s ${EASE},box-shadow .6s}
.${P}-card.is-dim{opacity:.35;filter:grayscale(.7)}
.${P}-card:not(.is-dim):hover{transform:translateY(-4px);box-shadow:0 26px 44px -30px rgba(24,61,59,.45)}
.${P}-ring{transition:transform 1.2s ${EASE}}
.${P}-card:hover .${P}-ring{transform:rotate(30deg) scale(1.04)}
.${P}-shadow{transition:transform .8s ${EASE},opacity .8s}
.${P}-card:hover .${P}-shadow{transform:scaleX(.8);opacity:.6}
.${P}-badge{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:1px solid ${T.light};font:400 12px/1 ${SANS};color:${T.brand};transition:background .35s,color .35s,transform .5s ${EASE}}
.${P}-card:not(.is-dim):hover .${P}-badge{background:${T.deep};border-color:${T.deep};color:#fff;transform:rotate(-8deg)}
.${P}-go{display:flex;justify-content:space-between;align-items:center;padding:0 6px 0 20px;border-radius:14px;border:0;background:#fff;color:${T.ink};font:500 14px/120% ${SANS};cursor:pointer;overflow:hidden;position:relative;isolation:isolate;transition:transform .45s ${EASE},box-shadow .45s,color .4s}
.${P}-go::before{content:'';position:absolute;inset:0;background:${T.soft};transform:scaleX(0);transform-origin:left;transition:transform .55s ${EASE};z-index:-1}
.${P}-go:hover{transform:translateY(-3px);box-shadow:0 14px 30px -12px rgba(0,0,0,.5)}
.${P}-go:hover::before{transform:scaleX(1)}
.${P}-go__icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:10px;background:${T.deep};color:#fff;transition:transform .45s ${EASE}}
.${P}-go:hover .${P}-go__icon{transform:rotate(-8deg) scale(1.05)}
.${P}-link{position:relative;display:inline-flex;align-items:center;gap:6px;font:500 14px/120% ${SANS};color:${T.ink}}
.${P}-link::after{content:'';position:absolute;left:0;right:22px;bottom:-4px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .45s ${EASE}}
.${P}-link:hover::after{transform:scaleX(1)}
.${P}-link:hover .${P}-arrow{transform:translate(2px,-2px) rotate(45deg)}
.${P}-micro{font:500 10px/120% ${SANS};letter-spacing:.06em;text-transform:uppercase}
.${P}-h4{font:500 24px/124% ${SERIF};letter-spacing:-.005em;color:${T.ink}}
.${P}-small{font:400 14px/150% ${SANS};color:${T.muted}}
`

/* ---------- shared pieces ---------- */
function FilterChips({ value, onChange, wrap }: { value: Filter; onChange: (f: Filter) => void; wrap?: boolean }) {
  return (
    <div role="group" aria-label="Show values that matter most to" style={{ display: 'flex', gap: 6, flexWrap: wrap ? 'wrap' : 'nowrap', alignItems: 'center' }}>
      {FILTERS.map((f, i) => (
        <Reveal key={f} delay={i * 60}>
          <button aria-pressed={value === f} className={`${P}-chip ${value === f ? 'is-active' : ''}`} onClick={() => onChange(f)}>{f === 'All' ? 'All values' : `For ${f.toLowerCase()}`}</button>
        </Reveal>
      ))}
    </div>
  )
}
const isDim = (tags: string[], f: Filter) => f !== 'All' && !tags.includes(f)

function VisionCard({ style }: { style: CSSProperties }) {
  return (
    <div className={`${P}-card`} style={{ position: 'relative', background: T.deep, color: '#fff', borderRadius: 28, overflow: 'hidden', ...style }}>
      <span className={`${P}-micro`} style={{ position: 'absolute', left: 28, top: 28, padding: '6px 10px', borderRadius: 8, background: 'rgba(255,255,255,.12)', color: T.soft }}>{VISION.label}</span>
      <p style={{ position: 'absolute', left: 28, right: 28, top: 72, margin: 0, font: `500 28px/124% ${SERIF}`, letterSpacing: '-0.01em' }}>{VISION.text}</p>
      <div className={`${P}-shadow`} style={{ position: 'absolute', left: 'calc(50% - 90px)', top: 500, width: 180, height: 18, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', filter: 'blur(6px)' }} />
      <div className={`${P}-ring`} style={{ position: 'absolute', left: 'calc(50% - 110px)', top: 270 }}>
        <RingMark size={220} color={T.soft} spin />
      </div>
      <span aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: 362, textAlign: 'center', font: `500 30px/1 ${SERIF}`, color: T.deep }}>360</span>
      <a href={VISION.cta.href} className={`${P}-go`} style={{ position: 'absolute', left: 16, right: 16, bottom: 16, height: 56 }}>
        <span>{VISION.cta.label}</span>
        <span className={`${P}-go__icon`}><ArrowUpRight /></span>
      </a>
    </div>
  )
}
function ValueCard({ card, filter, style }: { card: (typeof CARDS)[number]; filter: Filter; style?: CSSProperties }) {
  return (
    <div className={`${P}-card ${isDim(card.tags, filter) ? 'is-dim' : ''}`} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20, background: T.s100, borderRadius: 24, padding: 24, height: 298, ...style }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span className={`${P}-badge`}>{card.num}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className={`${P}-h4`}>{card.title}</span>
        <span className={`${P}-small`}>{card.body}</span>
        <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6, paddingTop: 6 }}>
          {card.tags.map((t) => (
            <span key={t} className={`${P}-micro`} style={{ padding: '5px 8px', borderRadius: 6, background: '#fff', color: T.brand }}>{t}</span>
          ))}
        </span>
      </div>
    </div>
  )
}

/* ---------- desktop: 1440 × 1191 artboard ---------- */
function FormulasDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.2)
  const [filter, setFilter] = useState<Filter>('All')
  const colW = (868 - 2 * 24) / 3
  return (
    <section style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: '#fff' }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={at(64, 120, 1312, 30)}><Eyebrow P={P} active={active} {...EYEBROW} /></div>
        <div style={{ ...at(64, 198, 1312, 120), display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h2 className={`${P}-h2`} style={{ margin: 0, width: 760 }}>
            {HEADING.map((l, i) => <Reveal key={l} delay={i * 120}>{l}</Reveal>)}
          </h2>
          <Reveal delay={240}><a href={LINK.href} className={`${P}-link`}>{LINK.label}<ArrowUpRight /></a></Reveal>
        </div>
        <div style={at(64, 366, 900, 37)}><FilterChips value={filter} onChange={setFilter} /></div>

        <Reveal style={at(64, 451, 420, 620)}>
          <VisionCard style={{ width: 420, height: 620 }} />
        </Reveal>
        <div style={at(508, 451, 868, 620)}>
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={100 + i * 90} style={at((i % 3) * (colW + 24), Math.floor(i / 3) * 322, colW)}>
              <ValueCard card={card} filter={filter} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- mobile ---------- */
function FormulasMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.05)
  const [filter, setFilter] = useState<Filter>('All')
  return (
    <section ref={ref} style={{ background: '#fff', padding: '72px 20px' }}>
      <Eyebrow P={P} active={active} {...EYEBROW} />
      <h2 className={`${P}-h2`} style={{ margin: '40px 0 16px', fontSize: 36 }}>
        <Reveal>{HEADING.join(' ')}</Reveal>
      </h2>
      <Reveal delay={100}><a href={LINK.href} className={`${P}-link`}>{LINK.label}<ArrowUpRight /></a></Reveal>
      <div style={{ margin: '28px 0 24px' }}><FilterChips value={filter} onChange={setFilter} wrap /></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Reveal>
          <VisionCard style={{ height: 600 }} />
        </Reveal>
        {CARDS.map((card, i) => (
          <Reveal key={card.title} delay={i * 80}>
            <ValueCard card={card} filter={filter} style={{ height: 'auto', minHeight: 230 }} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Formulas() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="values" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <FormulasDesktop width={width} /> : <FormulasMobile />}
    </div>
  )
}
