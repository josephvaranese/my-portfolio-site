/* ==========================================================================
   06 · WHY PARTNER WITH US (expandable bento)
   The four investigator benefits as tiles that open wide to show an image and detail,
   beside the 360° summary and three counted facts. No testimonials yet: a slot is marked.
   ========================================================================== */
import { piValue, services, phases, onboarding, media } from '../../data/site'
import { T, SANS, SERIF, baseCss, BENTO_CSS, createReveal, useInView, CountUp, Media, ExpandTile, useExpand, SectionHead } from './kit'

/* ---------- content ---------- */
const HEAD = {
  label: 'Why partner with us',
  index: '[ 05 ]',
  heading: ['What changes when', 'you partner with us'],
  lead: 'Four things investigators gain from day one. Open a benefit to see more.',
}
const SUMMARY = { value: '360°', of: 'end to end', note: 'One partner from study identification to closeout.' }
const BENEFITS = piValue.map((v, i) => ({ ...v, num: String(i + 1).padStart(2, '0'), image: media.why[i] ?? '' }))
const STATS = [
  { to: services.length, text: 'service areas, from study acquisition to finance' },
  { to: phases.length, text: 'trial phases, each with a clear role for you and for us' },
  { to: onboarding.length, text: 'onboarding steps, done in about four weeks' },
]

/* ---------- section kit ---------- */
const P = 'story'
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
${BENTO_CSS}
.${P}-root .b-grid{align-items:start}
.b-glass{background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.1)}
.b-glass .b-label{color:${T.soft}}
.b-glass .b-text{color:rgba(255,255,255,.82)}
.b-glass .b-badge,.b-glass .b-x{border-color:rgba(255,255,255,.4)}
.b-glass .b-toggle:hover .b-x{background:#fff;border-color:#fff;color:${T.deep}}
.b-glass.is-open{background:rgba(255,255,255,.1)}
.${P}-root .b-eyebrow-dark{color:${T.soft}}
`

export default function Testimonial() {
  const [ref, active] = useInView<HTMLDivElement>(0.1)
  const [open, toggle] = useExpand<string>('01')
  return (
    <div id="why" className={`${P}-root`}>
      <style>{CSS}</style>
      <section className="b-sec" style={{ background: T.deep, color: '#fff' }}>
        <div className="b-wrap" ref={ref}>
          <SectionHead P={P} active={active} Reveal={Reveal} dark {...HEAD} />

          <div className="b-grid">
            <div className="b-tile b-brand" style={{ gridColumn: 'span 4', gridRow: 'span 2', alignSelf: 'stretch', justifyContent: 'space-between', minHeight: 420, viewTransitionName: 'story-summary' }}>
              <span className="b-label">Our model</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span style={{ font: `500 clamp(72px,7vw,104px)/1 ${SERIF}`, letterSpacing: '-0.03em', color: T.soft }}>{SUMMARY.value}</span>
                  <span style={{ font: `400 20px/1.2 ${SERIF}` }}>{SUMMARY.of}</span>
                </span>
                <span className="b-text">{SUMMARY.note}</span>
              </div>
            </div>

            {BENEFITS.map((b) => {
              const isOpen = open === b.num
              return (
                <ExpandTile key={b.title} id={`story-b${b.num}`} tone="glass" span={4} open={isOpen} onToggle={() => toggle(b.num)}
                  head={<>
                    <span className="b-badge">{b.num}</span>
                    <span className="b-title" style={{ paddingTop: 16 }}>{b.title}</span>
                    
                  </>}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
                    <p className="b-text" style={{ fontSize: 17 }}>{b.body}</p>
                    <div style={{ position: 'relative', minHeight: 200, borderRadius: 20, overflow: 'hidden' }}>
                      <Media src={b.image} label={`Image for ${b.title.toLowerCase()}`} size="1200 × 700" tone="dark" />
                    </div>
                  </div>
                  {/* TODO: add a short partner quote here once you have one you can publish. */}
                </ExpandTile>
              )
            })}

            <div className="b-tile b-glass" style={{ gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 32, viewTransitionName: 'story-stats' }}>
              {STATS.map((st, k) => (
                <div key={st.text} style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingLeft: k ? 32 : 0, borderLeft: k ? '1px solid rgba(255,255,255,.14)' : undefined }}>
                  <span className="b-num" style={{ color: '#fff' }}><CountUp to={st.to} active={active} /></span>
                  <span className="b-text">{st.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
