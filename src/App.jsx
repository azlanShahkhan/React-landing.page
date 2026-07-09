import { useState } from 'react'
import './App.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Features from './components/Features'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <div className="app-shell">
      <Nav />
      <main>
        <Hero subscribed={subscribed} setSubscribed={setSubscribed} />
        <Features />
        <About />
        <Testimonials />
        <Contact subscribed={subscribed} setSubscribed={setSubscribed} />
      </main>
      <Footer />
    </div>
  )
}

export default App
