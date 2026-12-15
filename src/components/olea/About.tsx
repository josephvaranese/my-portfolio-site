/* ==========================================================================
   02 · WHO WE ARE (statement + bento)
   Animations: statement letters blur in L→R, the vision line types in, numbers count up,
   lifecycle bars grow one by one. Everything replays each time the section re-enters the viewport.
   ========================================================================== */
import type { CSSProperties } from 'react'
import { site, lifecycle, compliance, media } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, CountUp, ArrowButton, Eyebrow, Media } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'Who we are', index: '[ 01 ]' }
const STATEMENT =
  'We partner with Principal Investigators so they can focus on patients and science, while we run the operations that keep every study on track.'
const VISION = { label: 'Our vision', text: `“${site.vision}”` }
const STAGES = { value: lifecycle.length, text: 'Lifecycle stages we run, from study identification to closeout.' }
const COMPLIANCE = { value: compliance.length, text: 'Compliance areas built into every workflow, from FDA and GCP to HIPAA.' }
const CTA = { label: 'See our services', href: '#services' }
const LIFECYCLE = { label: 'Study lifecycle', value: 'End to end' }

/* ---------- section kit ---------- */
const P = 'about'
const FRAME_W = 1440
const FRAME_H = 1138
const Reveal = createReveal(P)

/** Splits text into words (never broken) → letters. "blur": letters fade/unblur in; "type": letters appear one by one. */
function SplitText({ text, active, mode, step, startDelay = 0 }: { text: string; active: boolean; mode: 'blur' | 'type'; step: number; startDelay?: number }) {
  let i = 0
  const words = text.split(' ')
  return (
    <>
      {words.map((word, wi) => (
        <span key={wi}>
          <span className={`${P}-word`}>
            {Array.from(word).map((ch) => {
              const idx = i++
              return (
                <span key={idx} data-anim className={`${P}-ch ${P}-ch--${mode} ${active ? 'is-on' : ''}`} style={{ transitionDelay: active ? `${startDelay + idx * step}ms` : '0ms' }}>
                  {ch}
                </span>
              )
            })}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  )
}

const CSS = `
${baseCss(P)}
.${P}-word{display:inline-block;white-space:nowrap}
.${P}-ch{display:inline-block}
.${P}-ch--blur{opacity:0;filter:blur(10px);transform:translateY(.18em);transition:opacity .7s ${EASE},filter .7s ${EASE},transform .7s ${EASE}}
.${P}-ch--type{opacity:0;transition:opacity .08s linear}
.${P}-ch.is-on{opacity:1;filter:none;transform:none}
.${P}-bar{transform:scaleY(0);transform-origin:bottom;transition:transform .9s ${EASE}}
.${P}-bar.is-on{transform:scaleY(1)}
.${P}-card{transition:transform .6s ${EASE},box-shadow .6s}
.${P}-card:hover{transform:translateY(-4px);box-shadow:0 24px 40px -28px rgba(24,61,59,.45)}
.${P}-img{transition:transform 1.2s ${EASE}}
.${P}-card:hover .${P}-img{transform:scale(1.05)}
.${P}-micro{font:500 10px/120% ${SANS};letter-spacing:.06em;text-transform:uppercase;color:#fff}
.${P}-num{font:500 72px/100% ${SERIF};letter-spacing:-.02em;color:${T.ink};font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.${P}-ch,.${P}-bar{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}}
`

/* ---------- shared pieces (desktop + mobile) ---------- */
function PortraitCard({ active, style, quoteStyle }: { active: boolean; style: CSSProperties; quoteStyle: CSSProperties }) {
  return (
    <div className={`${P}-card`} style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', ...style }}>
      <Media className={`${P}-img`} src={media.aboutPortrait} label="Portrait, investigator or team" size="840 × 1120" tone="dark" position="center 30%" />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(12,30,29,0.7) 100%)' }} />
      <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', gap: 10, ...quoteStyle }}>
        <span className={`${P}-micro`} style={{ color: T.soft }}>{VISION.label}</span>
        <p style={{ margin: 0, color: '#fff', font: `500 20px/135% ${SERIF}` }}>
          <SplitText text={VISION.text} active={active} mode="type" step={26} startDelay={500} />
        </p>
      </div>
    </div>
  )
}
function StagesCard({ active, style }: { active: boolean; style?: CSSProperties }) {
  return (
    <div className={`${P}-card`} style={{ background: T.soft, borderRadius: 24, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', ...style }}>
      <span className={`${P}-num`}><CountUp to={STAGES.value} active={active} /></span>
      <Reveal delay={300}><p className={`${P}-body`} style={{ margin: 0, width: 300, maxWidth: '100%', color: T.muted }}>{STAGES.text}</p></Reveal>
    </div>
  )
}
function ComplianceCard({ active, style }: { active: boolean; style?: CSSProperties }) {
  return (
    <div className={`${P}-card`} style={{ background: T.s100, borderRadius: 24, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, ...style }}>
      <span className={`${P}-num`}><CountUp to={COMPLIANCE.value} active={active} /></span>
      <p className={`${P}-body`} style={{ margin: 0, width: 320, maxWidth: '100%', color: T.muted }}>
        <SplitText text={COMPLIANCE.text} active={active} mode="type" step={24} startDelay={700} />
      </p>
      <ArrowButton P={P} label={CTA.label} href={CTA.href} />
    </div>
  )
}
function LifecycleCard({ active, style, barScale = 1 }: { active: boolean; style?: CSSProperties; barScale?: number }) {
  return (
    <div className={`${P}-card`} style={{ background: T.deep, borderRadius: 24, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20, ...style }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span className={`${P}-micro`}>{LIFECYCLE.label}</span>
        <span style={{ font: `500 34px/110% ${SERIF}`, letterSpacing: '-0.01em', color: '#fff' }}>{LIFECYCLE.value}</span>
      </div>
      <ol style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
        {lifecycle.map((stage, i) => (
          <li key={stage} title={stage} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div data-anim className={`${P}-bar ${active ? 'is-on' : ''}`} style={{ alignSelf: 'stretch', height: (36 + i * 11) * barScale, background: i === lifecycle.length - 1 ? T.soft : T.mid, borderRadius: 8, transitionDelay: active ? `${300 + i * 120}ms` : '0ms' }} />
            <span className={`${P}-micro`} aria-label={stage}>{String(i + 1).padStart(2, '0')}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
function SiteCard({ style, hover = true }: { style: CSSProperties; hover?: boolean }) {
  return (
    <div className={hover ? `${P}-card` : undefined} style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', ...style }}>
      <Media className={`${P}-img`} src={media.aboutSite} label="Research site or team" size="840 × 600" />
    </div>
  )
}

/* ---------- desktop: 1440 × 1138 artboard ---------- */
function AboutDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.2)
  return (
    <section style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: T.s50 }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={at(64, 120, 1312, 30)}><Eyebrow P={P} active={active} {...EYEBROW} /></div>

        <h2 style={{ ...at(150, 214, 1140, 182), margin: 0, textAlign: 'center', font: `500 50px/116% ${SERIF}`, letterSpacing: '-0.015em', color: T.ink }}>
          <SplitText text={STATEMENT} active={active} mode="blur" step={12} />
        </h2>

        {/* bento */}
        <PortraitCard active={active} style={at(64, 458, 421, 560)} quoteStyle={{ left: 28, right: 28, bottom: 28 }} />
        <StagesCard active={active} style={at(509, 458, 421.5, 268)} />
        <ComplianceCard active={active} style={at(509, 750, 421.5, 268)} />
        <SiteCard style={at(954.5, 458, 421.5, 300)} />
        <LifecycleCard active={active} style={at(954.5, 782, 421.5, 236)} />
      </div>
    </section>
  )
}

/* ---------- mobile ---------- */
function AboutMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.05)
  const [bentoRef, bentoOn] = useInView<HTMLDivElement>(0.1)
  return (
    <section ref={ref} style={{ background: T.s50, padding: '72px 20px' }}>
      <Eyebrow P={P} active={active} {...EYEBROW} />
      <h2 style={{ margin: '40px 0 40px', font: `500 30px/118% ${SERIF}`, letterSpacing: '-0.015em', color: T.ink }}>
        <SplitText text={STATEMENT} active={active} mode="blur" step={10} />
      </h2>
      <div ref={bentoRef} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <PortraitCard active={bentoOn} style={{ height: 460 }} quoteStyle={{ left: 22, right: 22, bottom: 22 }} />
        <StagesCard active={bentoOn} style={{ minHeight: 220, gap: 32 }} />
        <ComplianceCard active={bentoOn} style={{ minHeight: 260 }} />
        <SiteCard style={{ height: 240 }} hover={false} />
        <LifecycleCard active={bentoOn} style={{ minHeight: 236 }} barScale={0.9} />
      </div>
    </section>
  )
}

export default function About() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="about" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <AboutDesktop width={width} /> : <AboutMobile />}
    </div>
  )
}
