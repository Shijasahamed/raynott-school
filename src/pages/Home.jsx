import { Link } from 'react-router-dom'
import { Section } from '../components.jsx'
import { school, about, stages, facilities, news } from '../data.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="tag">Raynott International School</div>
          <h1>{school.tagline}</h1>
          <p className="q">{school.quote}</p>
          <div className="row">
            <Link className="btn" to="/admissions">Apply for Admission</Link>
            <Link className="btn ghost" to="/about">Explore Our School</Link>
            <Link className="btn ghost" to="/contact">Enquire Now</Link>
          </div>
        </div>
      </section>

      <Section eyebrow="Welcome" title="Welcome to Raynott International School" lead={about.text}>
        <div className="values" aria-label="Why choose us">
          {about.values.map((v) => <span key={v}>{v}</span>)}
        </div>
        <p style={{ marginTop: 24 }}><Link className="more" to="/about">Read more about us</Link></p>
      </Section>

      <Section alt eyebrow="Academics" title="Our academic programmes">
        <div className="grid">
          {stages.map((s) => (
            <div className="card" key={s.tab}><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link className="more" to="/academics">See all academics</Link></p>
      </Section>

      <Section eyebrow="Facilities" title="Modern infrastructure">
        <div className="grid">
          {facilities.slice(0, 3).map((f) => (
            <div className="card" key={f.title}>
              <div className="ico"><svg viewBox="0 0 24 24" aria-hidden="true">{f.paths.map((d) => <path key={d} d={d} />)}</svg></div>
              <h3>{f.title}</h3><p>{f.text}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link className="more" to="/facilities">See all facilities</Link></p>
      </Section>

      <Section alt eyebrow="News &amp; Updates" title="Latest from campus">
        <div className="news">
          {news.map((n) => (
            <div className="card" key={n.title}><span className="date">Sample</span><h3>{n.title}</h3><p>{n.text}</p></div>
          ))}
        </div>
      </Section>

      <section className="cta">
        <div className="wrap">
          <h2>Admissions are open</h2>
          <p>Give your child the opportunity to learn, grow and achieve excellence.</p>
          <Link className="btn" to="/admissions">Apply for Admission</Link>
        </div>
      </section>
    </>
  )
}
