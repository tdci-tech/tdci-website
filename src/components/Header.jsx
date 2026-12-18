import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'
import { Icon } from './Icons'
import { Brand, Button } from './ui'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('main > section[id]')
    if (!sections.length || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -60% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function choose(id) {
    setActive(id)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/98 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] w-[min(calc(100%-72px),1260px)] items-center justify-between gap-[22px] max-[1100px]:w-[calc(100%-54px)] max-[950px]:h-[70px] max-[520px]:w-[calc(100%-36px)]">
        <Brand />
        <button
          type="button"
          className="hidden size-11 items-center justify-center rounded-[7px] border border-line bg-transparent text-navy max-[950px]:inline-flex"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-[23px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <nav
          id="navlinks"
          aria-label="Main navigation"
          className={`font-[650] text-[0.81rem] max-[1100px]:text-[0.74rem] min-[951px]:flex min-[951px]:items-center min-[951px]:gap-[17px] max-[1100px]:min-[951px]:gap-3 max-[950px]:absolute max-[950px]:inset-x-0 max-[950px]:top-[70px] max-[950px]:flex-col max-[950px]:items-stretch max-[950px]:gap-[5px] max-[950px]:border-b max-[950px]:border-line max-[950px]:bg-white max-[950px]:px-6 max-[950px]:pt-[15px] max-[950px]:pb-6 max-[950px]:shadow-[0_10px_20px_#0b2d5b13] ${open ? 'max-[950px]:flex' : 'max-[950px]:hidden'}`}
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1)
            const isActive = active === id
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-2 whitespace-nowrap max-[950px]:px-2 max-[950px]:py-3 ${isActive ? 'after:absolute after:inset-x-0 after:bottom-px after:h-0.5 after:bg-gold max-[950px]:after:hidden' : 'hover:after:absolute hover:after:inset-x-0 hover:after:bottom-px hover:after:h-0.5 hover:after:bg-gold'}`}
                onClick={() => choose(id)}
              >
                {link.label}
              </a>
            )
          })}
          <Button
            href="#contact"
            variant="dark"
            className="max-[1100px]:min-h-0 max-[1100px]:px-3 max-[1100px]:py-2.5 max-[1100px]:text-[0.8rem]"
            onClick={() => choose('contact')}
          >
            Let's Connect
            <Icon name="arrow" className="size-[18px] shrink-0" />
          </Button>
        </nav>
      </div>
    </header>
  )
}
