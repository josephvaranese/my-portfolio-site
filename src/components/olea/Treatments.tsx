/* ==========================================================================
   04 · SERVICES
   Desktop: five panels; one is open, the rest collapse to vertical titles. Click to expand.
   Mobile: stacked accordion cards.
   ========================================================================== */
import { useState, type CSSProperties } from 'react'
import { services, cta, media } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, BENTO_CSS, createReveal, useInView, useSectionWidth, ArrowButton, Eyebrow, Media, SectionHead } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'Services', index: '[ 03 ]' }
const HEADING = ['Everything around', 'the science, handled']
const NOTE = 'Five service areas cover the full study lifecycle. Medical judgment always stays with the investigator.'

type Panel = { num: string; title: string; items: string[]; bg: string; dark: boolean; image?: boolean }
const LOOKS: { bg: string; dark: boolean; image?: boolean }[] = [
  { bg: T.deep, dark: true, image: true },
  { bg: T.s100, dark: false },
  { bg: T.s300, dark: false },
  { bg: T.brand, dark: true },
  { bg: T.s200, dark: false },
]
const PANELS: Panel[] = services.map((s, i) => ({ num: String(i + 1).padStart(2, '0'), title: s.title, items: s.items, ...LOOKS[i % LOOKS.length] }))

/* ---------- section kit ---------- */
const P = 'treat'
const Reveal = createReveal(P)

function Plus() {
  return (
    <svg width={16.8} height={16.8} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.3} strokeLinecap="round" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
function Check() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flex: 'none' }}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

const CSS = `
${baseCss(P)}
${BENTO_CSS}
.${P}-slot{flex:0 0 clamp(96px,11.5vw,168px);min-width:0;transition:flex .9s ${EASE}}
.${P}-slot.is-open{flex:1 1 0}
.${P}-panel{position:relative;width:100%;height:600px;border-radius:28px;overflow:hidden;cursor:pointer;transition:box-shadow .5s}
.${P}-panel.is-open{cursor:default}
.${P}-panel:not(.is-open):hover{box-shadow:0 24px 40px -30px rgba(24,61,59,.5)}
.${P}-panel:not(.is-open):hover .${P}-circle{transform:rotate(90deg)}
.${P}-img{transition:transform 1.4s ${EASE},opacity .6s}
.${P}-panel.is-open .${P}-img{transform:scale(1)}
.${P}-panel:not(.is-open) .${P}-img{transform:scale(1.12)}
.${P}-open{opacity:0;transform:translateY(24px);transition:opacity .45s,transform .45s;pointer-events:none}
.${P}-panel.is-open .${P}-open{opacity:1;transform:none;transition:opacity .7s ${EASE} .35s,transform .9s ${EASE} .35s;pointer-events:auto}
.${P}-closed{opacity:1;transition:opacity .6s ${EASE} .3s}
.${P}-panel.is-open .${P}-closed{opacity:0;transition:opacity .2s;pointer-events:none}
.${P}-circle{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:1px solid;box-sizing:border-box;transition:transform .5s ${EASE}}
.${P}-num{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid;box-sizing:border-box;font:400 12px/140% ${SANS}}
.${P}-vtitle{writing-mode:vertical-rl;transform:rotate(180deg);font:500 clamp(26px,2.3vw,32px)/118% ${SERIF};letter-spacing:-.01em;white-space:nowrap}
.${P}-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s ${EASE}}
.${P}-acc.is-open{grid-template-rows:1fr}
@media (prefers-reduced-motion:reduce){.${P}-panel,.${P}-slot{transition:none}}
`

/* ---------- shared pieces ---------- */
function PanelBackground({ p, open, tag }: { p: Panel; open: boolean; tag?: CSSProperties }) {
  if (!p.image) return null
  return (
    <>
      <Media className={`${P}-img`} src={media.services} label={`${p.title} image`} size="1060 × 1200" tone="dark" position="30% center" tagStyle={tag ?? { top: 16, bottom: 'auto', left: 'auto', right: 16 }} />
      <div style={{ position: 'absolute', inset: 0, background: open ? 'linear-gradient(180deg, rgba(12,30,29,0.1) 0%, rgba(12,30,29,0.05) 35%, rgba(12,30,29,0.82) 100%)' : 'rgba(12,30,29,0.55)', transition: 'background .6s' }} />
    </>
  )
}
function Items({ items, style }: { items: string[]; style?: CSSProperties }) {
  return (
    <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, ...style }}>
      {items.map((it) => (
        <li key={it} className={`${P}-body`} style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Check />{it}</li>
      ))}
    </ul>
  )
}

/* ---------- desktop: a row of panels; the open one takes the free width ---------- */
function TreatmentsDesktop() {
  const [ref, active] = useInView<HTMLDivElement>(0.15)
  const [open, setOpen] = useState(0)
  return (
    <section className="b-sec" style={{ background: T.s50 }}>
      <div className="b-wrap" ref={ref}>
        <SectionHead P={P} active={active} Reveal={Reveal} label={EYEBROW.label} index={EYEBROW.index} heading={HEADING} lead={NOTE} />

        <div style={{ display: 'flex', gap: 24, height: 600 }}>
          {PANELS.map((panel, i) => {
            const isOpen = open === i
            const fg = panel.dark ? '#fff' : T.ink
            const ring = panel.dark ? 'rgba(255,255,255,0.4)' : T.light
            return (
              <Reveal key={panel.num} delay={i * 110} className={`${P}-slot ${isOpen ? 'is-open' : ''}`}>
                <div
                  className={`${P}-panel ${isOpen ? 'is-open' : ''}`}
                  style={{ background: panel.bg, color: fg }}
                  onClick={() => setOpen(i)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-label={panel.title}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(i) } }}
                >
                  <PanelBackground p={panel} open={isOpen} />

                  {/* collapsed state */}
                  <div className={`${P}-closed`} style={{ position: 'absolute', inset: 0 }} aria-hidden={isOpen}>
                    <span className={`${P}-num`} style={{ ...at(28, 28), borderColor: ring }}>{panel.num}</span>
                    <span className={`${P}-vtitle`} style={{ position: 'absolute', left: 30, bottom: 104 }}>{panel.title}</span>
                    <span className={`${P}-circle`} style={{ position: 'absolute', left: 28, bottom: 28, borderColor: ring }}><Plus /></span>
                  </div>

                  {/* open state */}
                  <div className={`${P}-open`} style={{ position: 'absolute', inset: 0 }} aria-hidden={!isOpen}>
                    {!panel.image && (
                      <span aria-hidden style={{ position: 'absolute', right: 28, top: 0, font: `500 220px/100% ${SERIF}`, letterSpacing: '-0.04em', opacity: panel.dark ? 0.1 : 0.08 }}>{panel.num}</span>
                    )}
                    <div style={{ position: 'absolute', left: 40, right: 40, bottom: 40, minWidth: 380, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
                      <span className={`${P}-num`} style={{ borderColor: panel.dark ? 'rgba(255,255,255,0.5)' : T.light }}>{panel.num}</span>
                      <h3 style={{ margin: 0, font: `500 clamp(32px,3vw,44px)/110% ${SERIF}`, letterSpacing: '-0.015em' }}>{panel.title}</h3>
                      <Items items={panel.items} />
                      <div style={{ paddingTop: 8 }}>
                        <ArrowButton P={P} label={cta.label} href={cta.href} tone={panel.dark ? 'light' : 'dark'} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- mobile: stacked accordion cards ---------- */
function TreatmentsMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.05)
  const [open, setOpen] = useState(0)
  return (
    <section className="b-sec" style={{ background: T.s50 }}>
      <div ref={ref}>
      <SectionHead P={P} active={active} Reveal={Reveal} label={EYEBROW.label} index={EYEBROW.index} heading={HEADING} lead={NOTE} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {PANELS.map((panel, i) => {
          const isOpen = open === i
          const fg = panel.dark ? '#fff' : T.ink
          const ring = panel.dark ? 'rgba(255,255,255,0.4)' : T.light
          return (
            <Reveal key={panel.num} delay={i * 90}>
              <div style={{ position: 'relative', borderRadius: 28, overflow: 'hidden', background: panel.bg, color: fg }}>
                <PanelBackground p={panel} open={isOpen} tag={{ left: 'auto', right: 16, bottom: 16 }} />
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: 20, background: 'none', border: 0, color: 'inherit', cursor: 'pointer', textAlign: 'left' }}
                >
                  <span className={`${P}-num`} style={{ borderColor: ring, flex: 'none' }}>{panel.num}</span>
                  <span style={{ flex: 1, font: `500 24px/126% ${SERIF}` }}>{panel.title}</span>
                  <span className={`${P}-circle`} style={{ borderColor: ring, transform: isOpen ? 'rotate(45deg)' : 'none' }}><Plus /></span>
                </button>
                <div className={`${P}-acc ${isOpen ? 'is-open' : ''}`} style={{ position: 'relative' }}>
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ padding: panel.image ? '100px 20px 22px' : '4px 20px 22px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18 }}>
                      <Items items={panel.items} />
                      <ArrowButton P={P} label={cta.label} href={cta.href} tone={panel.dark ? 'light' : 'dark'} />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
      </div>
    </section>
  )
}

export default function Treatments() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(1440)
  return (
    <div id="services" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 900 ? <TreatmentsDesktop /> : <TreatmentsMobile />}
    </div>
  )
}
