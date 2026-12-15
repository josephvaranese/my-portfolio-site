/* ==========================================================================
   07 · FAQ
   One answer open at a time; the toggle morphs plus → minus.
   ========================================================================== */
import { useState } from 'react'
import { faqs, cta } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, ArrowButton, Eyebrow } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'FAQ', index: '[ 06 ]' }
const HEADING = ['Good questions,', 'clear answers']
const ONBOARD = { label: 'From first call to active site in about 4 weeks' }
const DEFAULT_OPEN = 0

/* ---------- section kit ---------- */
const P = 'faq'
const FRAME_W = 1440
const FRAME_H = 900
const Reveal = createReveal(P)

/** plus that morphs into minus (vertical stroke collapses) */
function Toggle({ open }: { open: boolean }) {
  return (
    <span className={`${P}-toggle ${open ? 'is-open' : ''}`} aria-hidden>
      <svg width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
        <path d="M2.9 7h8.2" />
        <path className={`${P}-vert`} d="M7 2.9v8.2" />
      </svg>
    </span>
  )
}

const CSS = `
${baseCss(P)}
.${P}-fill{transform:scaleX(0);transform-origin:left;transition:transform 1.6s ${EASE} .3s}
.${P}-fill.is-on{transform:scaleX(1)}
.${P}-item{border-bottom:1px solid ${T.line}}
.${P}-q{width:100%;display:flex;align-items:center;gap:32px;padding:0;border:0;background:none;cursor:pointer;text-align:left}
.${P}-qtext{flex:1;font:500 24px/128% ${SERIF};color:${T.muted};transition:color .4s,transform .5s ${EASE}}
.${P}-q:hover .${P}-qtext{color:${T.ink};transform:translateX(6px)}
.${P}-item.is-open .${P}-qtext{color:${T.ink};transform:none}
.${P}-toggle{flex:none;display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;border:1px solid ${T.light};box-sizing:border-box;color:${T.muted};transition:background .4s,border-color .4s,color .4s,transform .5s ${EASE}}
.${P}-q:hover .${P}-toggle{border-color:${T.deep};color:${T.deep}}
.${P}-toggle.is-open{background:${T.deep};border-color:${T.deep};color:#fff;transform:rotate(180deg)}
.${P}-vert{transform-origin:center;transform-box:fill-box;transition:transform .45s ${EASE}}
.${P}-toggle.is-open .${P}-vert{transform:scaleY(0)}
.${P}-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s ${EASE}}
.${P}-acc.is-open{grid-template-rows:1fr}
.${P}-ans{opacity:0;transform:translateY(-6px);transition:opacity .4s,transform .5s ${EASE}}
.${P}-acc.is-open .${P}-ans{opacity:1;transform:none;transition-delay:.12s}
.${P}-micro{font:500 10px/130% ${SANS};letter-spacing:.06em;text-transform:uppercase;color:${T.muted}}
.${P}-body{color:${T.muted}}
@media (prefers-reduced-motion:reduce){.${P}-fill{opacity:1!important;transform:none!important;transition:none!important}}
`

/* ---------- shared pieces ---------- */
function OnboardCard({ active }: { active: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
      <span className={`${P}-micro`} style={{ maxWidth: 260 }}>{ONBOARD.label}</span>
      <div style={{ position: 'relative', width: 260, height: 6, borderRadius: 3, background: T.line }}>
        <div data-anim className={`${P}-fill ${active ? 'is-on' : ''}`} style={{ position: 'absolute', left: 0, top: 0, height: 6, width: '100%', borderRadius: 3, background: T.deep }} />
      </div>
      <div style={{ paddingTop: 10 }}><ArrowButton P={P} label={cta.label} href={cta.href} /></div>
    </div>
  )
}
function Questions({ qSize = 24, answerWidth = 620 }: { qSize?: number; answerWidth?: number | string }) {
  const [open, setOpen] = useState(DEFAULT_OPEN)
  return (
    <div>
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <Reveal key={f.q} delay={i * 90}>
            <div className={`${P}-item ${isOpen ? 'is-open' : ''}`} style={{ padding: '24px 0' }}>
              <h3 style={{ margin: 0 }}>
                <button className={`${P}-q`} onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`${P}-a${i}`}>
                  <span className={`${P}-qtext`} style={{ fontSize: qSize }}>{f.q}</span>
                  <Toggle open={isOpen} />
                </button>
              </h3>
              <div id={`${P}-a${i}`} role="region" className={`${P}-acc ${isOpen ? 'is-open' : ''}`}>
                <div style={{ overflow: 'hidden' }}>
                  <p className={`${P}-body ${P}-ans`} style={{ margin: 0, paddingTop: 14, width: answerWidth, maxWidth: '100%' }}>{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

/* ---------- desktop: 1440 × 900 artboard ---------- */
function FaqDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.2)
  return (
    <section style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: T.s50 }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={at(64, 80, 1312, 30)}><Eyebrow P={P} active={active} {...EYEBROW} /></div>
        <h2 className={`${P}-h2`} style={{ ...at(64, 174, 460, 120), margin: 0 }}>
          {HEADING.map((l, i) => <Reveal key={l} delay={i * 120}>{l}</Reveal>)}
        </h2>
        <Reveal delay={200} style={at(64, 640, 280, 120)}><OnboardCard active={active} /></Reveal>
        <div style={at(600, 150, 776)}><Questions /></div>
      </div>
    </section>
  )
}

/* ---------- mobile ---------- */
function FaqMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.05)
  return (
    <section ref={ref} style={{ background: T.s50, padding: '56px 20px 72px' }}>
      <Eyebrow P={P} active={active} {...EYEBROW} />
      <h2 className={`${P}-h2`} style={{ margin: '40px 0 16px', fontSize: 36 }}>
        <Reveal>{HEADING.join(' ')}</Reveal>
      </h2>
      <Questions qSize={19} answerWidth="100%" />
      <div style={{ marginTop: 40 }}><OnboardCard active={active} /></div>
    </section>
  )
}

export default function Faq() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="faq" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <FaqDesktop width={width} /> : <FaqMobile />}
    </div>
  )
}
