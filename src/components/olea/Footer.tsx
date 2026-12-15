/* ==========================================================================
   08 · FOOTER (contact)
   Contact call-to-action, link columns, and a giant "360" wordmark whose digits rise in.
   ========================================================================== */
import { site, nav } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, Arrow, RingMark } from './kit'

/* ---------- content ---------- */
const c = site.contact
const tel = c.phone.replace(/[^\d+]/g, '')
const mail = (subject: string) => `mailto:${c.email}?subject=${encodeURIComponent(subject)}`
const BRAND = { name: site.name, note: 'Investigators, sponsors and CROs: tell us about your site or study and we will get back to you within one business day.' }
// TODO: confirm the one-business-day reply promise above.
const ACTIONS = [
  { label: 'Become an affiliated investigator', href: mail('Investigator affiliation') },
  { label: 'Partner as a sponsor or CRO', href: mail('Sponsor or CRO partnership') },
]
const COLUMNS = [
  { title: 'Explore', links: nav.map((n) => [n.label, n.href] as [string, string]) },
  { title: 'Contact', links: [[c.email, `mailto:${c.email}`], [c.phone, `tel:${tel}`]] as [string, string][] },
  { title: 'Visit', links: [[c.location, ''], [c.hours, '']] as [string, string][] },
]
const SOCIAL: [string, string][] = site.linkedin ? [['LinkedIn', site.linkedin]] : []
const COPYRIGHT = `© ${new Date().getFullYear()} ${site.name}. All rights reserved.`
// TODO: add the real pages when they exist.
const LEGAL: [string, string][] = [['Privacy policy', '#'], ['Terms of use', '#']]
const WORDMARK = '360'

/* ---------- section kit ---------- */
const P = 'foot'
const FRAME_W = 1440
const FRAME_H = 760
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
.${P}-letter{display:inline-block;transform:translateY(105%);transition:transform 1.2s ${EASE}}
.${P}-letter.is-on{transform:none}
.${P}-link{position:relative;display:inline-block;font:400 15px/150% ${SANS};color:${T.ink}}
.${P}-link::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .45s ${EASE}}
a.${P}-link:hover::after{transform:scaleX(1)}
.${P}-small{font:400 12px/140% ${SANS};color:${T.muted}}
a.${P}-small{position:relative}
a.${P}-small::after{content:'';position:absolute;left:0;right:0;bottom:-2px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .45s ${EASE}}
a.${P}-small:hover{color:${T.ink}}
a.${P}-small:hover::after{transform:scaleX(1)}
.${P}-chip{display:inline-block;padding:9px 16px;border-radius:10px;background:#fff;color:${T.ink};font:400 13px/145% ${SANS};transition:background .35s,color .35s,transform .35s}
.${P}-chip:hover{background:${T.deep};color:#fff;transform:translateY(-2px)}
.${P}-action{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:5px 5px 5px 18px;height:56px;background:#fff;border:1px solid ${T.line};border-radius:14px;font:500 14px/120% ${SANS};color:${T.ink};transition:border-color .3s,box-shadow .3s,transform .45s ${EASE}}
.${P}-action:hover{border-color:${T.deep};box-shadow:0 0 0 4px rgba(205,226,220,.7);transform:translateY(-2px)}
.${P}-action__icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:10px;background:${T.deep};color:#fff;transition:background .4s}
.${P}-action:hover .${P}-action__icon{background:${T.brand}}
.${P}-action:hover .${P}-arrow{transform:translateX(2px) rotate(-45deg)}
.${P}-body{color:${T.muted}}
@media (prefers-reduced-motion:reduce){.${P}-letter{transform:none!important;transition:none!important}}
`

/* ---------- shared pieces ---------- */
function Brand() {
  return (
    <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, color: T.deep }}>
      <RingMark size={34} />
      <span style={{ font: `500 19px/150% ${SERIF}`, color: T.ink }}>{BRAND.name}</span>
    </a>
  )
}
function Actions() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {ACTIONS.map((a) => (
        <a key={a.label} href={a.href} className={`${P}-action`}>
          <span>{a.label}</span>
          <span className={`${P}-action__icon`}><Arrow P={P} /></span>
        </a>
      ))}
    </div>
  )
}
function Column({ col, delay }: { col: (typeof COLUMNS)[number]; delay: number }) {
  return (
    <Reveal delay={delay} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
      <span className={`${P}-eyebrow`}>{col.title}</span>
      {col.links.map(([label, href]) =>
        href ? (
          <a key={label} href={href} className={`${P}-link`}>{label}</a>
        ) : (
          <span key={label} className={`${P}-link`}>{label}</span>
        ),
      )}
    </Reveal>
  )
}
function Wordmark({ active, size }: { active: boolean; size: number }) {
  return (
    <div aria-hidden style={{ overflow: 'hidden', font: `500 ${size}px/90% ${SERIF}`, letterSpacing: '-0.04em', color: T.deep, whiteSpace: 'nowrap' }}>
      {Array.from(WORDMARK).map((ch, i) => (
        <span key={i} data-anim className={`${P}-letter ${active ? 'is-on' : ''}`} style={{ transitionDelay: active ? `${i * 110}ms` : '0ms' }}>{ch}</span>
      ))}
    </div>
  )
}
function Meta({ align }: { align: 'flex-end' | 'flex-start' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: align, gap: 20 }}>
      {SOCIAL.length > 0 && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {SOCIAL.map(([l, h]) => <a key={l} href={h} className={`${P}-chip`} target="_blank" rel="noreferrer">{l}</a>)}
        </div>
      )}
      <span className={`${P}-small`}>{COPYRIGHT}</span>
      <div style={{ display: 'flex', gap: 24 }}>
        {LEGAL.map(([l, h]) => <a key={l} href={h} className={`${P}-small`}>{l}</a>)}
      </div>
    </div>
  )
}

/* ---------- desktop: 1440 × 760 artboard ---------- */
function FooterDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.25)
  return (
    <footer style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: T.s200 }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <Reveal style={{ ...at(64, 96, 440, 260), display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Brand />
          <p className={`${P}-body`} style={{ margin: 0, width: 420 }}>{BRAND.note}</p>
          <Actions />
        </Reveal>
        {COLUMNS.map((col, i) => (
          <div key={col.title} style={at(600 + i * (240 + 48), 96, 240)}><Column col={col} delay={100 + i * 100} /></div>
        ))}
        <div data-anim className={`${P}-line ${active ? 'is-on' : ''}`} style={{ ...at(64, 400, 1312, 1), background: T.line }} />
        <div style={{ ...at(64, 440, 1312, 280), display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Wordmark active={active} size={300} />
          <Reveal delay={300} style={{ paddingBottom: 28 }}><Meta align="flex-end" /></Reveal>
        </div>
      </div>
    </footer>
  )
}

/* ---------- mobile ---------- */
function FooterMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.1)
  return (
    <footer ref={ref} style={{ background: T.s200, padding: '64px 20px 32px' }}>
      <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Brand />
        <p className={`${P}-body`} style={{ margin: 0 }}>{BRAND.note}</p>
        <Actions />
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 36, marginTop: 48 }}>
        {COLUMNS.map((col, i) => (
          <div key={col.title}><Column col={col} delay={i * 80} /></div>
        ))}
      </div>
      <div data-anim className={`${P}-line ${active ? 'is-on' : ''}`} style={{ height: 1, background: T.line, margin: '44px 0 28px' }} />
      <Wordmark active={active} size={150} />
      <div style={{ marginTop: 28 }}><Meta align="flex-start" /></div>
    </footer>
  )
}

export default function Footer() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="contact" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <FooterDesktop width={width} /> : <FooterMobile />}
    </div>
  )
}
