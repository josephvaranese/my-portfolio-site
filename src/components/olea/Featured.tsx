/* ==========================================================================
   03 · FOR INVESTIGATORS (expandable bento)
   Study areas and onboarding open for detail; a team member tile and a site image.
   ========================================================================== */
import { studyAreas, onboarding, piValue, media } from '../../data/site'
import { T, SANS, SERIF, EASE, baseCss, BENTO_CSS, createReveal, useInView, ArrowButton, Media, ExpandTile, useExpand, SectionHead } from './kit'

/* ---------- content ---------- */
const HEAD = {
  label: 'For investigators',
  index: '[ 02 ]',
  heading: ['More trials,', 'less admin'],
  lead: `${piValue[0].title} ${piValue[0].body.charAt(0).toLowerCase()}${piValue[0].body.slice(1)} ${piValue[1].body}`,
}
const AREAS = { label: 'Current study areas', title: 'Five study areas today, with room to grow' }
const ONBOARD = { label: 'Your onboarding', title: 'About 4 weeks' }
// TODO: replace with a real team member, their role and a line in their own words.
const TEAM = {
  name: '[Team member name]',
  role: '[Role, e.g. Director of clinical operations]',
  quote: '“[A short line from your team, in their own words.]”',
  cta: { label: 'Become an affiliated investigator', href: '#contact' },
}

/* ---------- section kit ---------- */
const P = 'feat'
const Reveal = createReveal(P)

const CSS = `
${baseCss(P)}
${BENTO_CSS}
.${P}-pill{border-radius:10px;transform:scaleY(0);transform-origin:bottom;transition:transform .7s ${EASE}}
.${P}-pill.is-on{transform:scaleY(1)}
.${P}-chip{transition:background .35s,color .35s,transform .35s}
.${P}-chip:hover{background:${T.deep};color:#fff;transform:translateY(-2px)}
.${P}-zoom{transition:transform 1.4s ${EASE}}
.b-tile:hover .${P}-zoom{transform:scale(1.04)}
@media (prefers-reduced-motion:reduce){.${P}-pill{transform:none!important;transition:none!important}}
`

export default function Featured() {
  const [ref, active] = useInView<HTMLDivElement>(0.1)
  const [open, toggle] = useExpand<string>()
  return (
    <div id="investigators" className={`${P}-root`}>
      <style>{CSS}</style>
      <section className="b-sec" style={{ background: T.s100 }}>
        <div className="b-wrap" ref={ref}>
          <SectionHead P={P} active={active} Reveal={Reveal} {...HEAD} />

          <div className="b-grid">
            <ExpandTile id="feat-areas" tone="sage" span={7} open={open === 'areas'} onToggle={() => toggle('areas')}
              head={<>
                <span className="b-label">{AREAS.label}</span>
                <span className="b-title">{AREAS.title}</span>
                <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 8 }}>
                  {studyAreas.map((a, i) => <Reveal key={a.name} delay={120 + i * 70}><span className={`b-chip ${P}-chip`}>{a.name}</span></Reveal>)}
                </span>
              </>}>
              <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '18px 28px' }}>
                {studyAreas.map((a) => (
                  <div key={a.name}>
                    <dt style={{ font: `500 18px/1.3 ${SERIF}` }}>{a.name}</dt>
                    <dd style={{ margin: '4px 0 0', font: `400 14px/1.55 ${SANS}`, color: T.muted }}>{a.body}</dd>
                  </div>
                ))}
              </dl>
            </ExpandTile>

            <ExpandTile id="feat-onboard" tone="paper" span={5} open={open === 'onboard'} onToggle={() => toggle('onboard')}
              head={<>
                <span className="b-label">{ONBOARD.label}</span>
                <span className="b-title">{ONBOARD.title}</span>
                <span aria-hidden style={{ display: 'grid', gridTemplateColumns: `repeat(${onboarding.length},1fr)`, alignItems: 'end', gap: 8, paddingTop: 12, height: 84 }}>
                  {onboarding.map((o, i) => (
                    <span key={o.step} className={`${P}-pill ${active ? 'is-on' : ''}`} style={{ height: 30 + i * 16, background: i === onboarding.length - 1 ? T.deep : T.light, transitionDelay: active ? `${300 + i * 140}ms` : '0ms' }} />
                  ))}
                </span>
              </>}>
              <ol className="b-list">
                {onboarding.map((o) => <li key={o.step}><span><strong style={{ fontWeight: 500 }}>{o.step}</strong> <span style={{ color: T.muted }}>· {o.when}</span></span></li>)}
              </ol>
            </ExpandTile>

            <div className="b-tile b-paper" style={{ gridColumn: 'span 5', padding: 0, viewTransitionName: 'feat-team' }}>
              <div style={{ position: 'relative', height: 300 }}>
                <Media className={`${P}-zoom`} src={media.teamMember} label="Team member portrait" size="1000 × 600" tone="dark" position="center top" />
              </div>
              <div style={{ padding: '8px 36px 36px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
                <h3 className="b-title">{TEAM.name}</h3>
                <p className="b-text" style={{ fontSize: 15 }}>{TEAM.role}</p>
                <p className="b-text" style={{ color: T.ink }}>{TEAM.quote}</p>
                <div style={{ paddingTop: 12 }}><ArrowButton P={P} label={TEAM.cta.label} href={TEAM.cta.href} /></div>
              </div>
            </div>

            <div className="b-tile is-media b-mist" style={{ gridColumn: 'span 7', minHeight: 480, viewTransitionName: 'feat-site' }}>
              <Media className={`${P}-zoom`} src={media.investigatorSite} label="Investigator at their site" size="1600 × 1000" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
