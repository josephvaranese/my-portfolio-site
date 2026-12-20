/* ==========================================================================
   08 · FOOTER (contact)
   Contact call-to-action, link columns, and a giant "360" wordmark whose digits rise in.
   ========================================================================== */
import { site, nav } from '../../data/site'
import { T, SANS, SERIF, EASE, baseCss, BENTO_CSS, createReveal, useInView, Arrow } from './kit'

/* ---------- content ---------- */
const c = site.contact
const tel = `+1${c.phone.replace(/\D/g, '')}`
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
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
${BENTO_CSS}
.${P}-bottom{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap}
.${P}-wm{font-size:clamp(140px,21vw,300px)!important}
.b-deep .${P}-action{border-color:transparent}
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
    <div aria-hidden className={`${P}-wm`} style={{ overflow: 'hidden', font: `500 ${size}px/90% ${SERIF}`, letterSpacing: '-0.04em', color: T.deep, whiteSpace: 'nowrap' }}>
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

export default function Footer() {
  const [ref, active] = useInView<HTMLDivElement>(0.15)
  return (
    <div id="contact" className={`${P}-root`}>
      <style>{CSS}</style>
      <footer className="b-sec" style={{ background: T.s200, paddingBottom: 40 }}>
        <div className="b-wrap" ref={ref}>
          <div className="b-grid">
            <Reveal className="b-tile b-deep" style={{ gridColumn: 'span 6', gridRow: 'span 2', gap: 28, justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <span className="b-label">Talk to us</span>
                <h2 className="b-h2" style={{ fontSize: 'clamp(32px,3.4vw,48px)' }}>Let’s run your next study together.</h2>
                <p className="b-text">{BRAND.note}</p>
              </div>
              <Actions />
            </Reveal>
            {COLUMNS.map((col, i) => (
              <div key={col.title} className={`b-tile b-paper ${i < 2 ? 'b-half' : ''}`} style={{ gridColumn: i === 2 ? 'span 6' : 'span 3' }}>
                <Column col={col} delay={100 + i * 100} />
              </div>
            ))}
          </div>
          <div data-anim className={`${P}-line ${active ? 'is-on' : ''}`} style={{ height: 1, background: T.line, margin: 'clamp(64px,8vw,112px) 0 32px' }} />
          <div className={`${P}-bottom`}>
            <Wordmark active={active} size={300} />
            <Reveal delay={300} style={{ paddingBottom: 28 }}><Meta align="flex-end" /></Reveal>
          </div>
        </div>
      </footer>
    </div>
  )
}
