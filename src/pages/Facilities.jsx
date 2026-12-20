import { PageHead, Section } from '../components.jsx'
import { facilities } from '../data.js'

export default function Facilities() {
  return (
    <>
      <PageHead title="Facilities" text="A campus built for learning" />
      <Section lead="Modern spaces that support classroom teaching, practical work, sport and student wellbeing.">
        <div className="grid">
          {facilities.map((f) => (
            <div className="card" key={f.title}>
              <div className="ico"><svg viewBox="0 0 24 24" aria-hidden="true">{f.paths.map((d) => <path key={d} d={d} />)}</svg></div>
              <h3>{f.title}</h3><p>{f.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
