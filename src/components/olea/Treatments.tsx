/* ==========================================================================
   04 · SERVICES
   Desktop: five panels; one is open, the rest collapse to vertical titles. Click to expand.
   Mobile: stacked accordion cards.
   ========================================================================== */
import { useState, type CSSProperties } from 'react'
import { services, cta, media } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, ArrowButton, Eyebrow, Media } from './kit'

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
const FRAME_W = 1440
const FRAME_H = 1118
const CLOSED_W = 168
const OPEN_W = 1312 - (PANELS.length - 1) * (CLOSED_W + 16)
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
.${P}-panel{position:relative;flex:none;height:600px;border-radius:28px;overflow:hidden;cursor:pointer;transition:width .9s ${EASE},box-shadow .5s}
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
.${P}-vtitle{writing-mode:vertical-rl;transform:rotate(180deg);font:500 32px/118% ${SERIF};letter-spacing:-.01em;white-space:nowrap}
.${P}-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s ${EASE}}
.${P}-acc.is-open{grid-template-rows:1fr}
@media (prefers-reduced-motion:reduce){.${P}-panel{transition:none}}
`

/* ---------- shared pieces ---------- */
function PanelBackground({ p, open }: { p: Panel; open: boolean }) {
  if (!p.image) return null
  return (
    <>
      <Media className={`${P}-img`} src={media.services} label={`${p.title} image`} size="1060 × 1200" tone="dark" position="30% center" style={{ alignItems: 'flex-start', paddingTop: 96 }} />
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

/* ---------- desktop: 1440 × 1118 artboard ---------- */
function TreatmentsDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.2)
  const [open, setOpen] = useState(0)
  return (
    <section style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: T.s50 }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={at(64, 120, 1312, 30)}><Eyebrow P={P} active={active} {...EYEBROW} /></div>

        <div style={{ ...at(64, 214, 1312, 120), display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h2 className={`${P}-h2`} style={{ margin: 0, width: 640 }}>
            {HEADING.map((l, i) => <Reveal key={l} delay={i * 120}>{l}</Reveal>)}
          </h2>
          <Reveal delay={240}><p className={`${P}-body`} style={{ margin: 0, width: 340, color: T.muted }}>{NOTE}</p></Reveal>
        </div>

        <div style={{ ...at(64, 398, 1312, 600), display: 'flex', gap: 16 }}>
          {PANELS.map((panel, i) => {
            const isOpen = open === i
            const fg = panel.dark ? '#fff' : T.ink
            const ring = panel.dark ? 'rgba(255,255,255,0.4)' : T.light
            return (
              <Reveal key={panel.num} delay={i * 110}>
                <div
                  className={`${P}-panel ${isOpen ? 'is-open' : ''}`}
                  style={{ width: isOpen ? OPEN_W : CLOSED_W, background: panel.bg, color: fg }}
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
                    <span className={`${P}-circle`} style={{ ...at(CLOSED_W - 68, 532), borderColor: ring }}><Plus /></span>
                  </div>

                  {/* open state */}
                  <div className={`${P}-open`} style={{ position: 'absolute', inset: 0, width: OPEN_W }} aria-hidden={!isOpen}>
                    {!panel.image && (
                      <span aria-hidden style={{ position: 'absolute', right: 28, top: 0, font: `500 220px/100% ${SERIF}`, letterSpacing: '-0.04em', opacity: panel.dark ? 0.1 : 0.08 }}>{panel.num}</span>
                    )}
                    <div style={{ ...at(40, 236, OPEN_W - 80, 324), display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'flex-start', gap: 20 }}>
                      <span className={`${P}-num`} style={{ borderColor: panel.dark ? 'rgba(255,255,255,0.5)' : T.light }}>{panel.num}</span>
                      <h3 style={{ margin: 0, font: `500 44px/110% ${SERIF}`, letterSpacing: '-0.015em' }}>{panel.title}</h3>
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
    <section ref={ref} style={{ background: T.s50, padding: '72px 20px' }}>
      <Eyebrow P={P} active={active} {...EYEBROW} />
      <h2 className={`${P}-h2`} style={{ margin: '40px 0 16px', fontSize: 36 }}>
        <Reveal>{HEADING.join(' ')}</Reveal>
      </h2>
      <Reveal delay={120}><p className={`${P}-body`} style={{ margin: '0 0 32px', color: T.muted }}>{NOTE}</p></Reveal>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {PANELS.map((panel, i) => {
          const isOpen = open === i
          const fg = panel.dark ? '#fff' : T.ink
          const ring = panel.dark ? 'rgba(255,255,255,0.4)' : T.light
          return (
            <Reveal key={panel.num} delay={i * 90}>
              <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', background: panel.bg, color: fg }}>
                <PanelBackground p={panel} open={isOpen} />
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
    </section>
  )
}

export default function Treatments() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="services" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <TreatmentsDesktop width={width} /> : <TreatmentsMobile />}
    </div>
  )
}
