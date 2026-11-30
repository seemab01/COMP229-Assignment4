// App: puts the Navbar, the pages (routes) and the Footer together
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PrivateRoute from './auth/PrivateRoute'

// Performance: the other pages are lazy loaded. Their code is only
// downloaded when the visitor opens that page, so the first load is smaller.
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const Education = lazy(() => import('./pages/Education'))
const Services = lazy(() => import('./pages/Services'))
const Contact = lazy(() => import('./pages/Contact'))
const Messages = lazy(() => import('./pages/Messages'))
const Signin = lazy(() => import('./pages/Signin'))
const Signup = lazy(() => import('./pages/Signup'))

function App() {
  return (
    <div>
      <Navbar />

      <Suspense fallback={<p className="page">Loading...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        {/* protected: only signed in users can see the contact messages */}
        <Route
          path="/messages"
          element={
            <PrivateRoute>
              <Messages />
            </PrivateRoute>
          }
        />
      </Routes>
      </Suspense>

      <Footer />
    </div>
  )
}

export default App
