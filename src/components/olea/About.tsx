/* ==========================================================================
   02 · OUR MISSION (statement + expandable bento)
   The mission blurs in letter by letter; counts tick up; lifecycle bars grow one by one.
   Count tiles open to list what they count.
   ========================================================================== */
import { site, lifecycle, compliance, media } from '../../data/site'
import { T, SANS, SERIF, EASE, baseCss, BENTO_CSS, createReveal, useInView, CountUp, ArrowButton, Eyebrow, Media, ExpandTile, useExpand } from './kit'

/* ---------- content ---------- */
const EYEBROW = { label: 'Our mission', index: '[ 01 ]' }
const MISSION =
  'We partner with Principal Investigators so they can focus on patients and science, while we run the operations that keep every study on track.'
const VISION = { label: 'Our vision', text: `“${site.vision}”` }
const STAGES = { value: lifecycle.length, text: 'Lifecycle stages we run, from study identification to closeout.' }
const COMPLIANCE = { value: compliance.length, text: 'Compliance areas built into every workflow.' }
const CTA = { label: 'See our services', href: '#services' }

/* ---------- section kit ---------- */
const P = 'about'
const Reveal = createReveal(P)

/** Splits text into words (never broken) → letters that blur in one after another. */
function BlurText({ text, active, step }: { text: string; active: boolean; step: number }) {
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
                <span key={idx} data-anim className={`${P}-ch ${active ? 'is-on' : ''}`} style={{ transitionDelay: active ? `${idx * step}ms` : '0ms' }}>{ch}</span>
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
${BENTO_CSS}
.${P}-word{display:inline-block;white-space:nowrap}
.${P}-ch{display:inline-block;opacity:0;filter:blur(10px);transform:translateY(.18em);transition:opacity .7s ${EASE},filter .7s ${EASE},transform .7s ${EASE}}
.${P}-ch.is-on{opacity:1;filter:none;transform:none}
.${P}-mission{margin:clamp(72px,9vw,128px) auto clamp(88px,10vw,144px);max-width:1120px;text-align:center;font:500 clamp(30px,4vw,56px)/1.16 ${SERIF};letter-spacing:-.018em;color:${T.ink}}
.${P}-bar{transform:scaleY(0);transform-origin:bottom;transition:transform .9s ${EASE}}
.${P}-bar.is-on{transform:scaleY(1)}
.${P}-zoom{transition:transform 1.2s ${EASE}}
.b-tile:hover .${P}-zoom{transform:scale(1.04)}
@media (prefers-reduced-motion:reduce){.${P}-ch,.${P}-bar{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}}
`

export default function About() {
  const [ref, active] = useInView<HTMLDivElement>(0.15)
  const [bentoRef, bentoOn] = useInView<HTMLDivElement>(0.1)
  const [open, toggle] = useExpand<string>()
  return (
    <div id="about" className={`${P}-root`}>
      <style>{CSS}</style>
      <section className="b-sec" style={{ background: T.s50 }}>
        <div className="b-wrap" ref={ref}>
          <Eyebrow P={P} active={active} {...EYEBROW} />
          <h2 className={`${P}-mission`}><BlurText text={MISSION} active={active} step={11} /></h2>

          <div className="b-grid" ref={bentoRef}>
            {/* vision over portrait */}
            <div className="b-tile is-media b-deep" style={{ gridColumn: 'span 4', gridRow: 'span 2', minHeight: 600, viewTransitionName: 'about-portrait' }}>
              <Media className={`${P}-zoom`} src={media.aboutPortrait} label="Portrait, investigator or team" size="840 × 1200" tone="dark" position="center 30%" tagStyle={{ top: 16, bottom: 'auto' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(12,30,29,0.78) 100%)' }} />
              <div style={{ position: 'absolute', left: 32, right: 32, bottom: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="b-label">{VISION.label}</span>
                <p style={{ margin: 0, font: `500 22px/1.35 ${SERIF}` }}>{VISION.text}</p>
              </div>
            </div>

            <ExpandTile id="about-stages" tone="soft" span={4} open={open === 'stages'} onToggle={() => toggle('stages')}
              head={<>
                <span className="b-num"><CountUp to={STAGES.value} active={bentoOn} /></span>
                <span className="b-text">{STAGES.text}</span>
              </>}>
              <ol className="b-list">{lifecycle.map((l) => <li key={l}>{l}</li>)}</ol>
            </ExpandTile>

            <div className="b-tile is-media b-sage" style={{ gridColumn: 'span 4', minHeight: 300, viewTransitionName: 'about-site' }}>
              <Media className={`${P}-zoom`} src={media.aboutSite} label="Research site or team" size="840 × 600" />
            </div>

            <ExpandTile id="about-compliance" tone="linen" span={4} open={open === 'compliance'} onToggle={() => toggle('compliance')}
              head={<>
                <span className="b-num"><CountUp to={COMPLIANCE.value} active={bentoOn} /></span>
                <span className="b-text">{COMPLIANCE.text}</span>
              </>}>
              <ul className="b-list" style={{ marginBottom: 24 }}>{compliance.map((c) => <li key={c}>{c}</li>)}</ul>
              <ArrowButton P={P} label={CTA.label} href={CTA.href} />
            </ExpandTile>

            <div className="b-tile b-deep" style={{ gridColumn: 'span 4', justifyContent: 'space-between', viewTransitionName: 'about-life' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <span className="b-label">Study lifecycle</span>
                <span style={{ font: `500 30px/1.1 ${SERIF}` }}>End to end</span>
              </div>
              <ol style={{ display: 'flex', alignItems: 'flex-end', gap: 10, listStyle: 'none', margin: 0, padding: 0 }}>
                {lifecycle.map((stage, i) => (
                  <li key={stage} title={stage} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div data-anim className={`${P}-bar ${bentoOn ? 'is-on' : ''}`} style={{ alignSelf: 'stretch', height: 36 + i * 11, background: i === lifecycle.length - 1 ? T.soft : T.mid, borderRadius: 8, transitionDelay: bentoOn ? `${300 + i * 120}ms` : '0ms' }} />
                    <span style={{ font: `500 10px/1.2 ${SANS}`, letterSpacing: '.06em' }} aria-label={stage}>{String(i + 1).padStart(2, '0')}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
