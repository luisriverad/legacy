import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Philosophy from './components/Philosophy'
import Programs from './components/Programs'
import ForWhom from './components/ForWhom'
import Experience from './components/Experience'
import Community from './components/Community'
import Manifesto from './components/Manifesto'
import Safety from './components/Safety'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Programs />
        <ForWhom />
        <Experience />
        <Community />
        <Manifesto />
        <Safety />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
