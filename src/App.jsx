import { useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { Businesses } from './components/Businesses'
import { Contact } from './components/Contact'
import { DetailDialog } from './components/DetailDialog'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Impact } from './components/Impact'
import { ServiceStrip } from './components/ServiceStrip'
import { Services } from './components/Services'

export default function App() {
  const [view, setView] = useState(null)
  const [interest, setInterest] = useState('General partnership')
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const focusName = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!view || !dialog) return
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }, [view])

  function remember(trigger) {
    if (trigger) triggerRef.current = trigger
  }

  function handleDialogClose() {
    setView(null)
    if (focusName.current) {
      focusName.current = false
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      document.getElementById('name')?.focus({ preventScroll: true })
      triggerRef.current = null
      return
    }
    const trigger = triggerRef.current
    triggerRef.current = null
    if (trigger) trigger.focus({ preventScroll: true })
  }

  function openView(next, trigger) {
    remember(trigger)
    setView(next)
  }

  function discuss(nextInterest) {
    setInterest(nextInterest)
    focusName.current = true
    if (dialogRef.current?.open) dialogRef.current.close()
    else setView(null)
  }

  function openProfile(key, trigger) {
    remember(trigger)
    setView((current) => {
      if (current?.kind === 'profile' && current.key !== key) {
        return { kind: 'profile', key, history: [...current.history, current.key] }
      }
      return { kind: 'profile', key, history: [] }
    })
  }

  function backProfile() {
    setView((current) => {
      if (current?.kind !== 'profile' || current.history.length === 0) return current
      return {
        kind: 'profile',
        key: current.history[current.history.length - 1],
        history: current.history.slice(0, -1),
      }
    })
  }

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
        <ServiceStrip />
        <Services />
        <About />
        <Approach />
        <Businesses onOpen={openProfile} />
        <Impact onOpen={(trigger) => openView({ kind: 'impact' }, trigger)} />
        <Contact interest={interest} onInterest={setInterest} />
      </main>
      <Footer onBrand={(trigger) => openView({ kind: 'brand' }, trigger)} />
      <DetailDialog
        ref={dialogRef}
        view={view}
        onClose={handleDialogClose}
        onDiscuss={discuss}
        onBack={backProfile}
      />
    </>
  )
}
