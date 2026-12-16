/* ==========================================================================
   05 · OUR VALUES (expandable bento)
   The vision tile with the 360 ring beside six value tiles. Each value opens to explain it;
   the audience chips dim the values that matter less to that audience.
   ========================================================================== */
import { useState } from 'react'
import { site, values, valueAudiences, cta } from '../../data/site'
import { T, SANS, SERIF, EASE, baseCss, BENTO_CSS, createReveal, useInView, RingMark, ExpandTile, useExpand, SectionHead } from './kit'

/* ---------- content ---------- */
const HEAD = {
  label: 'Our values',
  index: '[ 04 ]',
  heading: ['The values behind', 'every study we run'],
  lead: 'Six commitments we hold ourselves to with every investigator, sponsor and patient. Open one to see what it means.',
}
const FILTERS = ['All', 'Investigators', 'Sponsors', 'Patients'] as const
type Filter = (typeof FILTERS)[number]
const VISION = { label: 'Our vision', text: site.vision, cta: { label: cta.label, href: cta.href } }
const CARDS = values.map((v, i) => ({ ...v, num: String(i + 1).padStart(2, '0'), tags: valueAudiences[v.title] ?? [] }))

/* ---------- section kit ---------- */
const P = 'form'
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
${BENTO_CSS}
.${P}-chip{padding:10px 18px;border-radius:999px;border:0;background:${T.s100};color:${T.ink};font:400 14px/1.4 ${SANS};cursor:pointer;white-space:nowrap;transition:background .35s,color .35s,transform .35s}
.${P}-chip:hover{background:${T.s300};transform:translateY(-2px)}
.${P}-chip.is-active{background:${T.deep};color:#fff}
.${P}-dim{transition:opacity .5s,filter .5s}
.${P}-dim.is-dim{opacity:.35;filter:grayscale(.7)}
.${P}-ring{transition:transform 1.2s ${EASE}}
.b-tile:hover .${P}-ring{transform:rotate(30deg) scale(1.04)}
.${P}-go{display:flex;justify-content:space-between;align-items:center;padding:0 6px 0 20px;height:56px;border-radius:14px;background:#fff;color:${T.ink};font:500 14px/120% ${SANS};overflow:hidden;position:relative;isolation:isolate;transition:transform .45s ${EASE},box-shadow .45s}
.${P}-go::before{content:'';position:absolute;inset:0;background:${T.soft};transform:scaleX(0);transform-origin:left;transition:transform .55s ${EASE};z-index:-1}
.${P}-go:hover{transform:translateY(-3px);box-shadow:0 14px 30px -12px rgba(0,0,0,.5)}
.${P}-go:hover::before{transform:scaleX(1)}
.${P}-go__icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:10px;background:${T.deep};color:#fff}
.${P}-go:hover .${P}-arrow{transform:translate(2px,-2px) rotate(45deg)}
.${P}-tag{font:500 10px/1.2 ${SANS};letter-spacing:.06em;text-transform:uppercase;padding:6px 9px;border-radius:999px;background:#fff;color:${T.brand}}
`

export default function Formulas() {
  const [ref, active] = useInView<HTMLDivElement>(0.1)
  const [filter, setFilter] = useState<Filter>('All')
  const [open, toggle] = useExpand<string>('01')
  const isDim = (tags: string[]) => filter !== 'All' && !tags.includes(filter)
  return (
    <div id="values" className={`${P}-root`}>
      <style>{CSS}</style>
      <section className="b-sec" style={{ background: '#fff' }}>
        <div className="b-wrap" ref={ref}>
          <SectionHead P={P} active={active} Reveal={Reveal} {...HEAD} />

          <div role="group" aria-label="Show the values that matter most to" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '-32px 0 40px' }}>
            {FILTERS.map((f, i) => (
              <Reveal key={f} delay={i * 60}>
                <button aria-pressed={filter === f} className={`${P}-chip ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)}>{f === 'All' ? 'All values' : `For ${f.toLowerCase()}`}</button>
              </Reveal>
            ))}
          </div>

          <div className="b-grid">
            <div className="b-tile b-deep" style={{ gridColumn: 'span 4', gridRow: 'span 3', minHeight: 620, justifyContent: 'space-between', viewTransitionName: 'form-vision' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span className="b-label">{VISION.label}</span>
                <p style={{ margin: 0, font: `500 clamp(24px,2.2vw,30px)/1.24 ${SERIF}`, letterSpacing: '-0.01em' }}>{VISION.text}</p>
              </div>
              <div className={`${P}-ring`} style={{ position: 'relative', alignSelf: 'center', width: 220, height: 220 }}>
                <RingMark size={220} color={T.soft} spin />
                <span aria-hidden style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `500 30px/1 ${SERIF}`, color: T.deep }}>360</span>
              </div>
              <a href={VISION.cta.href} className={`${P}-go`}>
                <span>{VISION.cta.label}</span>
                <span className={`${P}-go__icon`}><ArrowUpRight /></span>
              </a>
            </div>

            {CARDS.map((card) => (
              <ExpandTile key={card.title} id={`form-v${card.num}`} tone="linen" span={4} className={`${P}-dim ${isDim(card.tags) ? 'is-dim' : ''}`}
                open={open === card.num} onToggle={() => toggle(card.num)}
                head={<>
                  <span className="b-badge" style={{ color: T.brand }}>{card.num}</span>
                  <span className="b-title" style={{ paddingTop: 20 }}>{card.title}</span>
                  <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {card.tags.map((t) => <span key={t} className={`${P}-tag`}>{t}</span>)}
                  </span>
                </>}>
                <p className="b-text">{card.body}</p>
              </ExpandTile>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
