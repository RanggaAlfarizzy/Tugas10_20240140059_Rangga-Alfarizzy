import { useState, useEffect } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#games', label: 'Games' },
  { href: '#values', label: 'Values' },
  { href: '#timeline', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'panel py-3' : 'py-5 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-sm bg-kuro-panel border border-kuro-wuwa/60 flex items-center justify-center text-kuro-wuwa font-display text-xl group-hover:scale-105 transition">
            K
          </div>
          <div className="leading-tight">
            <p className="font-display text-lg tracking-[0.2em] text-white">KURO GAMES</p>
            <p className="text-[10px] tracking-[0.35em] text-kuro-mist">库洛游戏</p>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-white/70 hover:text-kuro-wuwa transition relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-kuro-wuwa transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a href="#games" className="hidden md:inline-block btn-primary !py-2 !px-5 !text-xs">
          PLAY NOW
        </a>

        <button className="md:hidden text-kuro-wuwa text-2xl" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="md:hidden panel mt-3 mx-6 rounded-md p-4">
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block text-sm text-white/80 hover:text-kuro-wuwa">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
