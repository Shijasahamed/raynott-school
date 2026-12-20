import { useState } from 'react'
import { PageHead, Section } from '../components.jsx'
import { steps, documents, classes } from '../data.js'

const emptyForm = { student: '', klass: classes[0], parent: '', phone: '', email: '', message: '' }

export default function Admissions() {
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
    <>
      <PageHead title="Admissions" text="Begin your child's journey with us" />
      <Section lead="Give your child the opportunity to learn, grow and achieve excellence at Raynott International School.">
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
    </>
  )
}
