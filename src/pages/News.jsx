import { PageHead, Section } from '../components.jsx'
import { news, testimonials } from '../data.js'

export default function News() {
  return (
    <>
      <PageHead title="News & Updates" text="Latest from campus" />
      <Section>
        <div className="news">
          {news.map((n) => (
            <div className="card" key={n.title}><span className="date">Sample</span><h3>{n.title}</h3><p>{n.text}</p></div>
          ))}
        </div>
      </Section>
      <Section alt title="What parents say">
        <div className="news">
          {testimonials.map((t) => (
            <div className="card quote" key={t}>"{t}"<cite>Parent, sample testimonial</cite></div>
          ))}
        </div>
      </Section>
    </>
  )
}
