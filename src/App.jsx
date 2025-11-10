import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import ContactForm from './components/Contact.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-night-bg text-white">
      <Navbar />
      <Hero />
      <main className="px-6 md:px-10 lg:px-14">
        <Features />
        <section id="contact" className="py-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact</h2>
          <ContactForm />
        </section>
      </main>
      <footer className="py-12 text-center opacity-60">
        © {new Date().getFullYear()} Night Vision
      </footer>
    </div>
  )
}
