import { PageHead, Section } from '../components.jsx'
import { contact, portals } from '../data.js'

export default function Contact() {
  return (
    <>
      <PageHead title="Contact Us" text="Book a campus visit or speak to the admission helpdesk." />
      <section className="s">
        <div className="wrap contact">
          <div>
            <h2>Visit or call us</h2>
            <dl>
              {contact.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <div className="card mapbox">
            <div>
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" />
              </svg>
              <p style={{ marginTop: 8 }}>Map goes here</p>
            </div>
          </div>
        </div>
      </section>
      <Section alt eyebrow="Parent &amp; Student Corner" title="Everything in one place">
        <div className="portals">
          {portals.map((p) => (
            <div className="card" key={p.title}>
              <h3>{p.title}</h3><p>{p.text}</p>
              <p style={{ marginTop: 10 }}><span className="more">{p.link} (coming soon)</span></p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
