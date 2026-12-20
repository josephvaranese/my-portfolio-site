/* ==========================================================================
   07 · FAQ (questions as expandable bubbles)
   The heading and an onboarding tile sit left; each question is its own tile that opens.
   ========================================================================== */
import { faqs, cta } from '../../data/site'
import { T, SANS, EASE, baseCss, BENTO_CSS, createReveal, useInView, ArrowButton, Eyebrow, ExpandTile, useExpand } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'FAQ', index: '[ 06 ]' }
const HEADING = ['Good questions,', 'clear answers']
const ONBOARD = { label: 'Getting started', title: 'From first call to active site in about 4 weeks' }

/* ---------- section kit ---------- */
const P = 'faq'
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
${BENTO_CSS}
.${P}-fill{transform:scaleX(0);transform-origin:left;transition:transform 1.6s ${EASE} .3s}
.${P}-fill.is-on{transform:scaleX(1)}
.${P}-layout{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px;margin-top:64px;align-items:start}
.${P}-side{position:sticky;top:96px;display:flex;flex-direction:column;gap:24px}
.${P}-qs{display:flex;flex-direction:column;gap:16px}
.${P}-qs .b-tile{padding:28px 32px}
.${P}-qs .b-title{font-size:clamp(20px,1.7vw,24px)}
@media (max-width:900px){.${P}-layout{grid-template-columns:1fr}.${P}-side{position:static}}
@media (prefers-reduced-motion:reduce){.${P}-fill{transform:none!important;transition:none!important}}
`

export default function Faq() {
  const [ref, active] = useInView<HTMLDivElement>(0.1)
  const [open, toggle] = useExpand<number>(0)
  return (
    <div id="faq" className={`${P}-root`}>
      <style>{CSS}</style>
      <section className="b-sec" style={{ background: T.s50 }}>
        <div className="b-wrap" ref={ref}>
          <Eyebrow P={P} active={active} {...EYEBROW} />
          <div className={`${P}-layout`}>
            <div className={`${P}-side`}>
              <h2 className="b-h2" style={{ marginBottom: 24 }}>{HEADING.map((l, i) => <Reveal key={l} delay={i * 120}>{l}</Reveal>)}</h2>
              <Reveal delay={200}>
                <div className="b-tile b-mist" style={{ gap: 18 }}>
                  <span className="b-label">{ONBOARD.label}</span>
                  <span className="b-title" style={{ fontSize: 24 }}>{ONBOARD.title}</span>
                  <div style={{ position: 'relative', height: 6, borderRadius: 3, background: T.line }}>
                    <div data-anim className={`${P}-fill ${active ? 'is-on' : ''}`} style={{ position: 'absolute', inset: 0, borderRadius: 3, background: T.deep }} />
                  </div>
                  <div style={{ paddingTop: 6 }}><ArrowButton P={P} label={cta.label} href={cta.href} /></div>
                </div>
              </Reveal>
            </div>

            <div className={`${P}-qs`}>
              {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 80}>
                  <ExpandTile id={`faq-q${i}`} tone={open === i ? 'paper' : 'linen'} span={12} open={open === i} onToggle={() => toggle(i)}
                    style={{ border: `1px solid ${open === i ? T.line : 'transparent'}`, gap: 0 }}
                    head={<h3 className="b-title" style={{ margin: 0 }}>{f.q}</h3>}>
                    <p className="b-text" style={{ paddingTop: 16, font: `400 16px/1.7 ${SANS}` }}>{f.a}</p>
                  </ExpandTile>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
