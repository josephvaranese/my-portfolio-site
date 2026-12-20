/* ==========================================================================
   01 · HERO (header + nav)
   Desktop + tablet (>=768px): exactly one screen tall and wide; the 1440 × 900 frame scales to fit.
   Mobile (<768px): responsive single-column layout, height hugs the content.
   ========================================================================== */
import { useState, type CSSProperties } from 'react'
import { site, nav, cta, media } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useSectionWidth, useViewportHeight, ArrowButton, RingMark, Media } from './kit'

/* ---------- content ---------- */
const BADGE = 'Site Management Organization'
const HEADLINE = ['You lead the science.', 'We run everything', 'around it.']
const INTRO = 'We run clinical research operations for qualified Principal Investigators and their sites, from study identification to closeout.'
const BOTTOM = [`[ ${site.contact.location} ]`, 'Scroll to explore', '[ Clinical research operations ]']

/* ---------- section kit ---------- */
const P = 'hero'
const FRAME_W = 1440
const FRAME_H = 900
const GRADIENT =
  'linear-gradient(180deg, rgba(12,30,29,0.55) 0%, rgba(12,30,29,0) 27.51%, rgba(12,30,29,0) 55.9%, rgba(12,30,29,0.72) 100%)'
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
.${P}-bg{animation:${P}-zoom 2.4s ${EASE} both}
@keyframes ${P}-zoom{from{transform:scale(1.08)}to{transform:scale(1)}}
.${P}-link{position:relative;display:block;padding:9px 14px;border-radius:9px;font:400 13px/145% ${SANS};color:#fff;transition:background .3s}
.${P}-link::after{content:'';position:absolute;left:14px;right:14px;bottom:7px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .45s ${EASE}}
.${P}-link:hover::after{transform:scaleX(1)}
.${P}-link:hover{background:rgba(255,255,255,.08)}
.${P}-contact{display:block;padding:9px 16px;border-radius:9px;background:#fff;color:${T.ink};font:500 14px/120% ${SANS};transition:background .35s,color .35s,transform .35s}
.${P}-contact:hover{background:${T.soft};transform:translateY(-1px)}
.${P}-dot{position:relative;width:8px;height:8px;border-radius:50%;background:${T.accent};flex:none}
.${P}-dot::after{content:'';position:absolute;inset:0;border-radius:50%;background:${T.accent};animation:${P}-pulse 2s ease-out infinite}
@keyframes ${P}-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(3);opacity:0}}
.${P}-label{font:500 11px/120% ${SANS};letter-spacing:.06em;text-transform:uppercase;color:#fff}
.${P}-scroll{animation:${P}-bob 2.2s ease-in-out infinite}
@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
.${P}-burger span{display:block;width:18px;height:1.5px;background:#fff;border-radius:2px;transition:transform .4s ${EASE},opacity .3s}
.${P}-burger.is-open span:nth-child(1){transform:translateY(5.5px) rotate(45deg)}
.${P}-burger.is-open span:nth-child(2){opacity:0}
.${P}-burger.is-open span:nth-child(3){transform:translateY(-5.5px) rotate(-45deg)}
.${P}-drop{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s ${EASE}}
.${P}-drop.is-open{grid-template-rows:1fr}
@media (prefers-reduced-motion:reduce){.${P}-bg,.${P}-scroll,.${P}-dot::after{animation:none}}
`

function Brand({ size = 23 }: { size?: number }) {
  return (
    <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#fff' }}>
      <RingMark size={Math.round(size * 2.6)} accent={T.accentSoft} label="360" />
      <span style={{ font: `500 ${size}px/130% ${SERIF}` }}>{site.name}</span>
    </a>
  )
}
function Background({ position, tag }: { position: string; tag?: CSSProperties }) {
  return (
    <div className={`${P}-bg`} style={{ position: 'absolute', inset: 0 }}>
      <Media src={media.hero} label="Hero background, photo or video" size="2880 × 1800" tone="dark" position={position} tagStyle={tag} />
      <div style={{ position: 'absolute', inset: 0, background: GRADIENT }} />
    </div>
  )
}

/* ---------- desktop + tablet (>=768px) ----------
   The 1440 × 900 frame is scaled by s = min(width/1440, height/900). The virtual frame grows to the screen's
   aspect ratio: top items stay pinned to the top, the headline row and bottom labels to the bottom. */
function HeroDesktop({ width, height }: { width: number; height: number }) {
  const s = Math.min(width / FRAME_W, height / FRAME_H)
  const vw = width / s
  const vh = height / s
  const fromBottom = (top: number) => vh - (FRAME_H - top)
  return (
    <section style={{ position: 'relative', width: '100%', height, overflow: 'hidden', background: T.deep }}>
      <Background position="58% 35%" tag={{ left: 'auto', right: 40 * s, bottom: 'auto', top: 118 * s }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: vw, height: vh, transform: `scale(${s})`, transformOrigin: 'top left' }}>

        {/* top row: brand + nav */}
        <header style={{ ...at(40, 20, vw - 80, 64), display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Reveal delay={0}><Brand /></Reveal>
          <Reveal delay={120}>
            <nav aria-label="Main" style={{ display: 'flex', alignItems: 'center', gap: 4, padding: 5, borderRadius: 12, background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
              {nav.map((l) => (
                <a key={l.label} href={l.href} className={`${P}-link`}>{l.label}</a>
              ))}
              <a href={cta.href} className={`${P}-contact`}>{cta.label}</a>
            </nav>
          </Reveal>
        </header>
        <Reveal delay={240} style={{ ...at(40, 124, 400, 13), display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className={`${P}-dot`} />
          <span className={`${P}-label`}>{BADGE}</span>
        </Reveal>

        {/* headline row */}
        <div style={{ ...at(40, fromBottom(536), vw - 80, 224), display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h1 style={{ width: 860, margin: 0, font: `500 72px/104% ${SERIF}`, letterSpacing: '-0.02em', color: '#fff' }}>
            {HEADLINE.map((line, i) => (
              <Reveal key={line} delay={200 + i * 140}>{line}</Reveal>
            ))}
          </h1>
          <div style={{ width: 340, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 36 }}>
            <Reveal delay={500}>
              <p style={{ margin: 0, font: `400 16px/150% ${SANS}`, color: '#fff' }}>{INTRO}</p>
            </Reveal>
            <Reveal delay={620}>
              <ArrowButton P={P} label={cta.label} href={cta.href} tone="light" />
            </Reveal>
          </div>
        </div>

        {/* bottom labels */}
        <div style={{ ...at(40, fromBottom(856), vw - 80, 20), display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className={`${P}-label`}>{BOTTOM[0]}</span>
          <a href="#about" className={`${P}-label ${P}-scroll`}>{BOTTOM[1]}</a>
          <span className={`${P}-label`}>{BOTTOM[2]}</span>
        </div>
      </div>
    </section>
  )
}

/* ---------- mobile (<768px): height hugs the content ---------- */
function HeroMobile() {
  const [open, setOpen] = useState(false)
  return (
    <section style={{ position: 'relative', display: 'flex', flexDirection: 'column', color: '#fff', overflow: 'hidden', background: T.deep }}>
      <Background position="58% center" tag={{ left: 20, right: 'auto', bottom: 'auto', top: 124 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(12,30,29,.35),rgba(12,30,29,0) 30%,rgba(12,30,29,.25) 55%,rgba(12,30,29,.6))' }} />

      <header style={{ position: 'relative', zIndex: 2, padding: '16px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Brand size={19} />
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={`${P}-burger ${open ? 'is-open' : ''}`}
            style={{ width: 44, height: 44, borderRadius: 12, border: 0, background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(12px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer' }}
          >
            <span /><span /><span />
          </button>
        </div>
        <div className={`${P}-drop ${open ? 'is-open' : ''}`} style={{ position: 'absolute', left: 20, right: 20, top: 70 }}>
          <div style={{ overflow: 'hidden' }}>
            <nav aria-label="Main" style={{ marginTop: 10, padding: 8, borderRadius: 14, background: 'rgba(16,40,38,.82)', backdropFilter: 'blur(14px)', display: 'flex', flexDirection: 'column' }}>
              {nav.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ padding: '12px 12px', font: `400 16px/145% ${SANS}`, borderBottom: '1px solid rgba(255,255,255,.08)' }}>{l.label}</a>
              ))}
              <a href={cta.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className={`${P}-contact`} style={{ marginTop: 8, textAlign: 'center', padding: '13px 16px' }}>{cta.label}</a>
            </nav>
          </div>
        </div>
        <Reveal delay={150} style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 28 }}>
          <span className={`${P}-dot`} />
          <span className={`${P}-label`}>{BADGE}</span>
        </Reveal>
      </header>

      <div style={{ position: 'relative', zIndex: 1, marginTop: 'auto', padding: '200px 20px 28px' }}>
        <h1 style={{ margin: 0, font: `500 40px/108% ${SERIF}`, letterSpacing: '-0.02em' }}>
          <Reveal delay={200}>{HEADLINE.join(' ')}</Reveal>
        </h1>
        <Reveal delay={520}>
          <p style={{ margin: '20px 0 24px', font: `400 15px/150% ${SANS}`, maxWidth: 340 }}>{INTRO}</p>
        </Reveal>
        <Reveal delay={640}>
          <ArrowButton P={P} label={cta.label} href={cta.href} tone="light" />
        </Reveal>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40 }}>
          <span className={`${P}-label`} style={{ fontSize: 10 }}>{BOTTOM[0]}</span>
          <span className={`${P}-label`} style={{ fontSize: 10 }}>{BOTTOM[2]}</span>
        </div>
      </div>
    </section>
  )
}

export default function Hero() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  const height = useViewportHeight(FRAME_H)
  return (
    <div id="top" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <HeroDesktop width={width} height={height} /> : <HeroMobile />}
    </div>
  )
}
