import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Games from './components/Games'
import Values from './components/Values'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-kuro-black text-white relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Games />
        <Values />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
