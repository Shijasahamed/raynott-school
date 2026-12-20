import { PageHead, Section } from '../components.jsx'
import { life } from '../data.js'

export default function StudentLife() {
  return (
    <>
      <PageHead title="Student Life" text="Beyond classroom learning" />
      <Section lead="Sports, arts and clubs give every student a place to find an interest and build confidence.">
        <div className="life">
          {life.map((l) => (
            <div className={'tile ' + l.cls} key={l.title}><h3>{l.title}</h3><p>{l.text}</p></div>
          ))}
        </div>
      </Section>
    </>
  )
}
