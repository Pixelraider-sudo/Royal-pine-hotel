import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiMenuLine, RiCloseLine, RiPhoneLine } from 'react-icons/ri'
import { HOTEL } from '../data/hotel'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = NAV_LINKS.map(l => l.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(`#${id}`)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-5'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('#hero')} className="flex items-center gap-3 group">
            <div className="w-9 h-9 shrink-0">
              <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                <polygon points="20,3 4,36 36,36" stroke={scrolled ? '#0b3d28' : '#7dcda4'} strokeWidth="2" fill="none" />
                <polygon points="20,14 9,36 31,36" fill={scrolled ? 'rgba(11,61,40,0.12)' : 'rgba(125,205,164,0.15)'} stroke={scrolled ? '#d4a017' : '#f0d27a'} strokeWidth="1.2" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className={`font-serif font-semibold text-sm leading-tight ${scrolled ? 'text-pine-900' : 'text-white'}`}>
                Royal Pine
              </div>
              <div className={`text-[10px] tracking-[0.18em] uppercase font-sans ${scrolled ? 'text-gold-600' : 'text-gold-300'}`}>
                Cottage Hotel
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-sm font-sans font-medium tracking-wide transition-colors duration-200 relative after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:bg-gold-500 after:transition-all after:duration-300 ${
                  active === link.href
                    ? 'after:w-full'
                    : 'after:w-0 hover:after:w-full'
                } ${
                  scrolled
                    ? active === link.href ? 'text-pine-700' : 'text-pine-800 hover:text-pine-600'
                    : active === link.href ? 'text-gold-300' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${HOTEL.phoneRaw}`}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${scrolled ? 'text-pine-700 hover:text-pine-500' : 'text-white/80 hover:text-white'}`}
            >
              <RiPhoneLine className="text-gold-400" />
              {HOTEL.phone}
            </a>
            <button
              onClick={() => scrollTo('#booking')}
              className="btn-gold text-xs px-5 py-2.5"
            >
              Book Now
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-pine-800' : 'text-white'}`}
          >
            {open ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 bg-pine-950/98 backdrop-blur-lg pt-20 px-6 flex flex-col"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <nav className="flex flex-col gap-1 mt-8">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-white text-2xl font-serif py-3 border-b border-pine-800/50 hover:text-gold-300 transition-colors"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <a href={`tel:${HOTEL.phoneRaw}`} className="btn-outline text-white border-white/30 justify-center">
                <RiPhoneLine /> {HOTEL.phone}
              </a>
              <button onClick={() => scrollTo('#booking')} className="btn-gold justify-center">
                Book Your Stay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
