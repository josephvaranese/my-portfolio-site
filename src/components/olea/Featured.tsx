/* ==========================================================================
   03 · FOR INVESTIGATORS
   Study-area chips, a team member card and the onboarding plan over a site image.
   ========================================================================== */
import type { CSSProperties } from 'react'
import { studyAreas, onboarding, piValue, media } from '../../data/site'
import { T, SANS, SERIF, EASE, at, baseCss, createReveal, useInView, useSectionWidth, ArrowButton, Eyebrow, Media } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'For investigators', index: '[ 02 ]' }
const HEADING = ['More trials,', 'less admin']
const INTRO = `${piValue[0].title} ${piValue[0].body.charAt(0).toLowerCase()}${piValue[0].body.slice(1)} ${piValue[1].body}`
const CHIPS_LABEL = 'Current study areas'
const CHIPS = studyAreas.map((a) => a.name)
// TODO: replace with a real team member, their role and a line in their own words.
const TEAM = {
  name: '[Team member name]',
  role: '[Role, e.g. Director of clinical operations]',
  quote: '“[A short line from your team, in their own words.]”',
  cta: { label: 'Become an affiliated investigator', href: '#contact' },
}
const ONBOARDING = { label: 'Onboarding', value: 'About 4 weeks' }

/* ---------- section kit ---------- */
const P = 'feat'
const FRAME_W = 1440
const FRAME_H = 960
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
.${P}-chip{display:inline-block;padding:9px 16px;border-radius:10px;background:#fff;color:${T.ink};font:400 13px/145% ${SANS};transition:background .35s,color .35s,transform .35s;cursor:default;white-space:nowrap}
.${P}-chip:hover{background:${T.deep};color:#fff;transform:translateY(-2px)}
.${P}-fill{transform:scaleX(0);transform-origin:left;transition:transform 1.6s ${EASE} .4s}
.${P}-fill.is-on{transform:scaleX(1)}
.${P}-pill{flex:1;height:44px;border-radius:11px;transform:scaleY(0);transform-origin:bottom;transition:transform .7s ${EASE}}
.${P}-pill.is-on{transform:scaleY(1)}
.${P}-zoom{transition:transform 1.4s ${EASE}}
.${P}-media:hover .${P}-zoom{transform:scale(1.05)}
.${P}-micro{font:500 10px/120% ${SANS};letter-spacing:.06em;text-transform:uppercase;color:${T.muted}}
.${P}-cap{font:400 12px/140% ${SANS};color:${T.muted}}
@media (prefers-reduced-motion:reduce){.${P}-fill,.${P}-pill{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}}
`

/* ---------- shared pieces ---------- */
function Chips({ width }: { width?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <span className={`${P}-micro`}>{CHIPS_LABEL}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, width }}>
        {CHIPS.map((c, i) => (
          <Reveal key={c} delay={150 + i * 70}><span className={`${P}-chip`}>{c}</span></Reveal>
        ))}
      </div>
    </div>
  )
}
function TeamPhoto({ active, style }: { active: boolean; style: CSSProperties }) {
  return (
    <div className={`${P}-media`} style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', ...style }}>
      <Media className={`${P}-zoom`} src={media.teamMember} label="Team member portrait" size="600 × 640" tone="dark" position="center top" />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(12,30,29,0.7) 100%)' }} />
      <div style={{ position: 'absolute', left: 22, right: 22, bottom: 22 }}>
        <div className={`${P}-micro`} style={{ color: '#fff' }}>{ONBOARDING.label} · {ONBOARDING.value.toLowerCase()}</div>
        <div style={{ position: 'relative', marginTop: 12, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.28)' }}>
          <div data-anim className={`${P}-fill ${active ? 'is-on' : ''}`} style={{ position: 'absolute', left: 0, top: 0, height: 6, width: '100%', borderRadius: 3, background: T.soft }} />
        </div>
      </div>
    </div>
  )
}
function TeamInfo({ nameSize = 34 }: { nameSize?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
      <Reveal><h3 style={{ margin: 0, font: `500 ${nameSize}px/118% ${SERIF}`, letterSpacing: '-0.01em', color: T.ink }}>{TEAM.name}</h3></Reveal>
      <Reveal delay={80}><p className={`${P}-body`} style={{ margin: 0, color: T.muted }}>{TEAM.role}</p></Reveal>
      <Reveal delay={160}><p className={`${P}-body`} style={{ margin: 0, width: 320, maxWidth: '100%', color: T.ink }}>{TEAM.quote}</p></Reveal>
      <Reveal delay={240} style={{ paddingTop: 12 }}><ArrowButton P={P} label={TEAM.cta.label} href={TEAM.cta.href} /></Reveal>
    </div>
  )
}
/** Onboarding plan: four steps, a bar per step that grows in order. */
function Plan({ active, style, compact = false }: { active: boolean; style: CSSProperties; compact?: boolean }) {
  return (
    <div style={{ background: '#fff', borderRadius: 18, padding: compact ? 18 : 22, display: 'flex', flexDirection: 'column', gap: 18, boxSizing: 'border-box', ...style }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span className={`${P}-micro`}>Your onboarding plan</span>
        <span style={{ font: `500 ${compact ? 24 : 30}px/110% ${SERIF}`, color: T.ink }}>{ONBOARDING.value}</span>
      </div>
      <ol style={{ display: 'grid', gridTemplateColumns: compact ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: compact ? 12 : 8 }}>
        {onboarding.map((o, i) => (
          <li key={o.step} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span data-anim className={`${P}-pill ${active ? 'is-on' : ''}`} style={{ height: compact ? 10 : 34 + i * 8, background: i === onboarding.length - 1 ? T.deep : T.light, transitionDelay: active ? `${300 + i * 140}ms` : '0ms' }} />
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span className={`${P}-cap`} style={{ color: T.ink, fontSize: compact ? 11 : 12 }}>{o.step}</span>
              <span className={`${P}-cap`} style={{ fontSize: compact ? 10 : 11 }}>{o.when}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------- desktop: 1440 × 960 artboard ---------- */
function FeaturedDesktop({ width }: { width: number }) {
  const s = width / FRAME_W
  const [ref, active] = useInView<HTMLDivElement>(0.2)
  return (
    <section style={{ position: 'relative', height: FRAME_H * s, overflow: 'hidden', background: T.s100 }}>
      <div ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={at(64, 120, 1312, 30)}><Eyebrow P={P} active={active} {...EYEBROW} /></div>

        <h2 className={`${P}-h2`} style={{ ...at(64, 204, 640, 120), margin: 0 }}>
          {HEADING.map((l, i) => <Reveal key={l} delay={i * 120}>{l}</Reveal>)}
        </h2>
        <Reveal delay={200} style={at(64, 336, 600)}><p className={`${P}-body`} style={{ margin: 0, color: T.muted, width: 520 }}>{INTRO}</p></Reveal>
        <div style={at(64, 410, 600, 82)}><Chips width={600} /></div>

        <TeamPhoto active={active} style={at(64, 540, 300, 320)} />
        <div style={at(404, 572, 380, 260)}><TeamInfo /></div>

        <div className={`${P}-media`} style={{ ...at(816, 214, 560, 646), borderRadius: 24, overflow: 'hidden' }}>
          <Media className={`${P}-zoom`} src={media.investigatorSite} label="Investigator at their site" size="1120 × 1290" />
          <Plan active={active} style={at(28, 28, 504)} />
        </div>
      </div>
    </section>
  )
}

/* ---------- mobile ---------- */
function FeaturedMobile() {
  const [ref, active] = useInView<HTMLDivElement>(0.05)
  return (
    <section ref={ref} style={{ background: T.s100, padding: '72px 20px' }}>
      <Eyebrow P={P} active={active} {...EYEBROW} />
      <h2 className={`${P}-h2`} style={{ margin: '40px 0 16px', fontSize: 36 }}>
        <Reveal>{HEADING.join(' ')}</Reveal>
      </h2>
      <Reveal delay={100}><p className={`${P}-body`} style={{ margin: '0 0 28px', color: T.muted }}>{INTRO}</p></Reveal>
      <Chips />
      <div style={{ marginTop: 40 }}>
        <TeamInfo nameSize={28} />
      </div>
      <TeamPhoto active={active} style={{ marginTop: 24, height: 380 }} />
      <div style={{ position: 'relative', marginTop: 16, borderRadius: 24, overflow: 'hidden', height: 460 }}>
        <Media src={media.investigatorSite} label="Investigator at their site" size="1120 × 1290" position="center 70%" />
        <Plan active={active} compact style={{ position: 'absolute', left: 14, right: 14, top: 14 }} />
      </div>
    </section>
  )
}

export default function Featured() {
  const [ref, width] = useSectionWidth<HTMLDivElement>(FRAME_W)
  return (
    <div id="investigators" ref={ref} className={`${P}-root`}>
      <style>{CSS}</style>
      {width >= 768 ? <FeaturedDesktop width={width} /> : <FeaturedMobile />}
    </div>
  )
}
