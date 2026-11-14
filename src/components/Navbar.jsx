import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Leaf, Menu, MessageCircle, X } from 'lucide-react'
import Wrapper from './wraper'
import { navLinks } from '../data/navigation'
import { whatsappUrl } from '../utils/contact'

export function BrandLogo({ inverse = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group inline-flex items-center gap-3" aria-label="Dr. Chawla's Healthcare home">
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:-rotate-12 ${
          inverse ? 'bg-cream/10 text-sage' : 'bg-forest text-cream'
        }`}
      >
        <Leaf className="size-5" strokeWidth={1.75} />
      </span>
      <span className="leading-tight">
        <span className={`block font-heading text-lg font-semibold ${inverse ? 'text-cream' : 'text-forest'}`}>
          Dr. Chawla&apos;s
        </span>
        <span className={`block text-[0.7rem] font-semibold tracking-[0.22em] uppercase ${inverse ? 'text-sage' : 'text-muted'}`}>
          Healthcare
        </span>
      </span>
    </Link>
  )
}

const desktopLinkClass = ({ isActive }) =>
  `relative py-2 text-[0.92rem] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-forest after:transition-transform after:duration-300 ${
    isActive ? 'text-forest after:scale-x-100' : 'text-muted hover:text-forest after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLinkClass = ({ isActive }) =>
  `flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
    isActive ? 'text-forest' : 'text-ink/80 hover:text-forest'
  }`

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || menuOpen ? 'bg-cream/95 shadow-[0_1px_0_rgb(23_76_60/0.1)] backdrop-blur-md' : 'bg-cream'
      }`}
    >
      <Wrapper className="flex h-20 items-center justify-between gap-6">
        <BrandLogo onClick={closeMenu} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className={desktopLinkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex lg:hidden xl:inline-flex"
          >
            <MessageCircle className="size-4" />
            Contact Consultant
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest/5 lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Wrapper>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-forest/10 bg-cream shadow-xl shadow-forest/10 lg:hidden"
          >
            <Wrapper className="pt-2 pb-6">
              <nav aria-label="Mobile">
                <ul className="divide-y divide-forest/10">
                  {navLinks.map((link) => (
                    <li key={link.to}>
                      <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu} className={mobileLinkClass}>
                        {link.label}
                        <ArrowRight className="size-4 opacity-40" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="btn btn-primary mt-5 w-full"
              >
                <MessageCircle className="size-4" />
                Contact Consultant
              </a>
            </Wrapper>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
