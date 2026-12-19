import { useState } from 'react'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Impact } from './components/Impact'
import { Services } from './components/Services'

export default function App() {
  const [interest, setInterest] = useState('General partnership')

  return (
    <>
      <a
        href="#main"
        className="absolute top-[-100px] left-2.5 z-[100] bg-white px-3 py-3 text-navy focus:top-2.5"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Approach />
        <Impact />
        <Contact interest={interest} onInterest={setInterest} />
      </main>
      <Footer />
    </>
  )
}
