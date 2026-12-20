import { Routes, Route, Link } from 'react-router-dom'
import { Header, Footer, ScrollToTop } from './components.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Academics from './pages/Academics.jsx'
import Admissions from './pages/Admissions.jsx'
import Facilities from './pages/Facilities.jsx'
import StudentLife from './pages/StudentLife.jsx'
import News from './pages/News.jsx'
import Contact from './pages/Contact.jsx'

function NotFound() {
  return (
    <section className="s">
      <div className="wrap">
        <h2>Page not found</h2>
        <p className="lead">This page does not exist.</p>
        <Link className="btn" to="/">Go to Home</Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/student-life" element={<StudentLife />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
