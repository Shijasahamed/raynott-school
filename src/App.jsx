import { useState } from 'react'
import {
  school, navLinks, about, messages, stages, academicFeatures, steps,
  documents, classes, facilities, life, news, testimonials, portals, contact,
} from './data.js'

function Section({ id, alt, eyebrow, title, lead, children }) {
  return (
    <section className={'s' + (alt ? ' alt' : '')} id={id}>
      <div className="wrap">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h2>{title}</h2>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#14284b" />
      <path d="M13 33V11h10c5 0 8 2.6 8 6.5 0 3.2-2.1 5.4-5.3 6L32 33h-5.2l-5.6-8.7H17.6V33z M17.6 21h5c2.4 0 3.8-1.2 3.8-3s-1.4-3-3.8-3h-5z" fill="#fff" />
      <circle cx="34" cy="11" r="3.5" fill="#e8a820" />
    </svg>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="main">
        <div className="wrap">
          <a className="brand" href="#home" aria-label="Raynott International School home">
            <Logo />
            <span><b>{school.name}</b><small>{school.sub}</small></span>
          </a>
          <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            Menu
          </button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main" onClick={() => setOpen(false)}>
            <ul>
              {navLinks.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
              <li><a className="nav-cta" href="#admissions">Apply Now</a></li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="tag"><span></span> Admissions 2026–27 Open</div>
          <h1>{school.tagline}</h1>
          <p className="q">{school.quote}</p>
          <div className="row">
            <a className="btn" href="#admissions">Apply for Admission</a>
            <a className="btn ghost" href="#about">Explore Our School</a>
          </div>
          <div className="hero-trust">
            <div><strong>Holistic</strong><span>Learning</span></div>
            <div><strong>Modern</strong><span>Classrooms</span></div>
            <div><strong>Future-ready</strong><span>Education</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Raynott school highlights">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="hero-emblem"><Logo /></div>
          <div className="float-card card-one"><b>5</b><span>Learning<br />Stages</span></div>
          <div className="float-card card-two"><b>360°</b><span>Student<br />Development</span></div>
          <div className="school-mark">
            <span>RAYNOTT</span>
            <small>International School</small>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="About Us" title="Discover Raynott International School" lead={about.text}>
      <div className="vm">
        <div className="card"><h3>Our Vision</h3><p>{about.vision}</p></div>
        <div className="card"><h3>Our Mission</h3><p>{about.mission}</p></div>
      </div>
      <div className="values" aria-label="Why choose us">
        {about.values.map((v) => <span key={v}>{v}</span>)}
      </div>
    </Section>
  )
}

function Messages() {
  return (
    <Section id="messages" alt eyebrow="Leadership" title="Messages from our leaders">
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
  )
}

function Academics() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  return (
    <Section id="academics" eyebrow="Academics" title="Academic excellence for every learner"
      lead="Five stages, one continuous journey, from first steps in the classroom to readiness for college and careers.">
      <div className="tabs" role="tablist" aria-label="Academic stages">
        {stages.map((s, i) => (
          <button key={s.tab} className="tab" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
            {s.tab}
          </button>
        ))}
      </div>
      <div className="panel on" role="tabpanel">
        <div className="card"><h3>{stage.title}</h3><p>{stage.text}</p></div>
      </div>
      <ul className="feat">
        {academicFeatures.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </Section>
  )
}

const emptyForm = { student: '', klass: classes[0], parent: '', phone: '', email: '', message: '' }

function Admissions() {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setDone(false)
    if (!form.student.trim() || !form.parent.trim()) {
      setError('Enter the student name and parent name.')
      return
    }
    if (!/^[0-9+\s-]{8,15}$/.test(form.phone.trim())) {
      setError('Enter a valid phone number, for example 98765 43210.')
      return
    }
    setError('')
    setDone(true)
    setForm(emptyForm)
  }

  return (
    <Section id="admissions" alt eyebrow="Admissions" title="Begin your child's journey with us"
      lead="Give your child the opportunity to learn, grow and achieve excellence at Raynott International School.">
      <ol className="steps">
        {steps.map(([b, t]) => <li key={b}><b>{b}</b><span>{t}</span></li>)}
      </ol>
      <div className="adm">
        <div>
          <h3>Required documents</h3>
          <ul className="docs">{documents.map((d) => <li key={d}>{d}</li>)}</ul>
          <p className="sample">Sample list. Confirm the final checklist with the school office. Class-wise eligibility, age criteria, fee structure and prospectus are available on request.</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>Admission enquiry</h3>
          <form className="enq" onSubmit={submit} noValidate>
            <div><label htmlFor="sname">Student name</label>
              <input id="sname" value={form.student} onChange={update('student')} autoComplete="off" /></div>
            <div><label htmlFor="sclass">Class applying for</label>
              <select id="sclass" value={form.klass} onChange={update('klass')}>
                {classes.map((c) => <option key={c}>{c}</option>)}
              </select></div>
            <div><label htmlFor="pname">Parent name</label>
              <input id="pname" value={form.parent} onChange={update('parent')} autoComplete="off" /></div>
            <div><label htmlFor="pphone">Phone</label>
              <input id="pphone" type="tel" value={form.phone} onChange={update('phone')} autoComplete="off" /></div>
            <div className="full"><label htmlFor="pmail">Email</label>
              <input id="pmail" type="email" value={form.email} onChange={update('email')} autoComplete="off" /></div>
            <div className="full"><label htmlFor="pmsg">Message</label>
              <textarea id="pmsg" value={form.message} onChange={update('message')} /></div>
            <div className="full">
              <button className="btn" type="submit">Submit enquiry</button>
              <div className="err" role="alert">{error}</div>
            </div>
            {done && (
              <div className="full ok show" role="status">
                Thank you. Your enquiry is recorded in this demo. The school office would contact you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </Section>
  )
}

function Facilities() {
  return (
    <Section id="facilities" eyebrow="Infrastructure & Facilities" title="A campus built for learning"
      lead="Modern spaces that support classroom teaching, practical work, sport and student wellbeing.">
      <div className="grid">
        {facilities.map((f) => (
          <div className="card" key={f.title}>
            <div className="ico">
              <svg viewBox="0 0 24 24" aria-hidden="true">{f.paths.map((d) => <path key={d} d={d} />)}</svg>
            </div>
            <h3>{f.title}</h3><p>{f.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function StudentLife() {
  return (
    <Section id="life" alt eyebrow="Student Life" title="Beyond classroom learning"
      lead="Sports, arts and clubs give every student a place to find an interest and build confidence.">
      <div className="life">
        {life.map((l) => (
          <div className={'tile ' + l.cls} key={l.title}><h3>{l.title}</h3><p>{l.text}</p></div>
        ))}
      </div>
    </Section>
  )
}

function News() {
  return (
    <Section id="news" eyebrow="News & Updates" title="Latest from campus">
      <div className="news">
        {news.map((n) => (
          <div className="card" key={n.title}><span className="date">Sample</span><h3>{n.title}</h3><p>{n.text}</p></div>
        ))}
      </div>
      <h2 style={{ marginTop: 56 }}>What parents say</h2>
      <div className="news">
        {testimonials.map((t) => (
          <div className="card quote" key={t}>"{t}"<cite>Parent, sample testimonial</cite></div>
        ))}
      </div>
    </Section>
  )
}

function Portals() {
  return (
    <Section id="parent" alt eyebrow="Parent & Student Corner" title="Everything in one place">
      <div className="portals">
        {portals.map((p) => (
          <div className="card" key={p.title}>
            <h3>{p.title}</h3><p>{p.text}</p>
            <p style={{ marginTop: 10 }}><a href="#contact">{p.link}</a></p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  const icons = {
    Address: <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />,
    'Phone & WhatsApp': <><path d="M7.2 3.5 10 8 8 10.2c1.2 2.5 3.3 4.6 5.8 5.8l2.2-2 4.5 2.8-.7 3.1c-.2.8-.9 1.4-1.7 1.4C10 21.3 2.7 14 2.7 5.9c0-.8.6-1.5 1.4-1.7z" /></>,
    Email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    'Office hours': <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  }

  return (
    <section className="s contact-section" id="contact">
      <div className="wrap contact">
        <div>
          <div className="eyebrow">Contact Us</div>
          <h2>Visit or call us</h2>
          <p className="lead">Book a campus visit or speak to the admission helpdesk.</p>
          <dl className="contact-list">
            {contact.map(([k, v]) => (
              <div className="contact-item" key={k}>
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {k === 'Address' && <circle cx="12" cy="9" r="2.5" />}
                    {icons[k]}
                  </svg>
                </span>
                <div><dt>{k}</dt><dd>{v}</dd></div>
              </div>
            ))}
          </dl>
        </div>
        <div className="mapbox">
          <div className="map-grid" aria-hidden="true"></div>
          <div className="map-pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg></div>
          <div className="map-label"><strong>Raynott International School</strong><span>Bangalore, Karnataka</span></div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div><b>RAYNOTT INTERNATIONAL SCHOOL</b><br />{school.tagline}</div>
        <div>&copy; 2026 Raynott International School</div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Messages />
        <Academics />
        <Admissions />
        <Facilities />
        <StudentLife />
        <News />
        <Portals />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
