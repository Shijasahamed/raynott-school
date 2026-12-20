import { PageHead, Section } from '../components.jsx'
import { about, messages } from '../data.js'

export default function About() {
  return (
    <>
      <PageHead title="About Us" text="Discover Raynott International School" />
      <Section lead={about.text}>
        <div className="vm">
          <div className="card"><h3>Our Vision</h3><p>{about.vision}</p></div>
          <div className="card"><h3>Our Mission</h3><p>{about.mission}</p></div>
        </div>
        <div className="values" aria-label="Why choose us">
          {about.values.map((v) => <span key={v}>{v}</span>)}
        </div>
      </Section>
      <Section alt eyebrow="Leadership" title="Messages from our leaders">
        <div className="msgs">
          {messages.map((m) => (
            <div className="card msg" key={m.title}>
              <div className="avatar">{m.letter}</div>
              <div><h3>{m.title}</h3><small>Placeholder text</small><p>{m.text}</p></div>
            </div>
          ))}
        </div>
        <p className="sample">Sample messages. Replace with the school's own text and photos.</p>
      </Section>
    </>
  )
}
