import { useState } from 'react'
import { PageHead, Section } from '../components.jsx'
import { stages, academicFeatures } from '../data.js'

export default function Academics() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  return (
    <>
      <PageHead title="Academics" text="Academic excellence for every learner" />
      <Section lead="Five stages, one continuous journey, from first steps in the classroom to readiness for college and careers.">
        <div className="tabs" role="tablist" aria-label="Academic stages">
          {stages.map((s, i) => (
            <button key={s.tab} className="tab" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
              {s.tab}
            </button>
          ))}
        </div>
        <div className="panel" role="tabpanel">
          <div className="card"><h3>{stage.title}</h3><p>{stage.text}</p></div>
        </div>
        <ul className="feat">
          {academicFeatures.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </Section>
    </>
  )
}
