import { PageHead, Section } from '../components.jsx'
import { contact, portals } from '../data.js'

const icons = {
  Address: <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />,
  'Phone & WhatsApp': <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.28-1.28a2 2 0 0 1 2.11-.45c.84.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92z" /></>,
  Email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  'Office hours': <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact Us" text="We’re here to help with admissions, visits and school information." />
      <section className="s contact-section">
        <div className="wrap">
          <div className="contact-heading">
            <p className="eyebrow">Get in touch</p>
            <h2>Visit or contact us</h2>
            <p>Choose the most convenient way to reach the Raynott team.</p>
          </div>
          <div className="contact-layout">
            <div className="contact-list">
              {contact.map(([label, value]) => {
                const link = label === 'Phone & WhatsApp'
                  ? `tel:+91${value}`
                  : label === 'Email'
                    ? `mailto:${value}`
                    : null

                return (
                  <div className="contact-item" key={label}>
                    <div className="contact-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {icons[label]}
                      </svg>
                    </div>
                    <div>
                      <h3>{label}</h3>
                      {link
                        ? <a href={link}>{value}</a>
                        : <p>{value}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="location-card">
              <div className="location-pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <h3>Raynott in Bangalore</h3>
              <p>Bangalore, Karnataka</p>
              <a className="btn" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Bangalore%2C%20Karnataka">Open in Maps</a>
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
