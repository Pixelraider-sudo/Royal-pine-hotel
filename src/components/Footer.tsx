import { motion } from 'framer-motion'
import {
  RiPhoneLine, RiMailLine, RiMapPinLine,
  RiFacebookBoxLine, RiInstagramLine, RiTwitterXLine,
  RiArrowUpLine,
} from 'react-icons/ri'
import { HOTEL } from '../data/hotel'

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const scrollTo = (href: string) => {
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-pine-950 text-pine-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 shrink-0">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                  <polygon points="20,3 4,36 36,36" stroke="#7dcda4" strokeWidth="2" fill="none" />
                  <polygon points="20,14 9,36 31,36" fill="rgba(125,205,164,0.15)" stroke="#f0d27a" strokeWidth="1.2" />
                </svg>
              </div>
              <div>
                <div className="font-serif font-semibold text-white text-sm">Royal Pine</div>
                <div className="text-[10px] tracking-[0.18em] uppercase text-gold-400">Cottage Hotel</div>
              </div>
            </div>
            <p className="text-pine-400 text-xs leading-relaxed mb-5 font-sans">
              {HOTEL.tagline}. Located in Ruiru Sunrise Estate, Kenya.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {[
                { Icon: RiFacebookBoxLine, href: '#' },
                { Icon: RiInstagramLine, href: '#' },
                { Icon: RiTwitterXLine, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-8 h-8 bg-pine-800 hover:bg-pine-700 rounded-lg flex items-center justify-center text-pine-300 hover:text-white transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white text-xs uppercase tracking-widest font-sans mb-4">Quick Links</div>
            <ul className="space-y-2">
              {QUICK_LINKS.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-pine-400 hover:text-gold-400 text-xs font-sans transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="text-white text-xs uppercase tracking-widest font-sans mb-4">Services</div>
            <ul className="space-y-2">
              {['Accommodation', 'Restaurant & Bar', 'Swimming Pool', 'Conference Room', 'Airport Shuttle', 'Fitness Center', 'Room Service'].map(s => (
                <li key={s}>
                  <span className="text-pine-400 text-xs font-sans">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white text-xs uppercase tracking-widest font-sans mb-4">Contact Us</div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <RiMapPinLine className="text-gold-500 shrink-0 mt-0.5" size={14} />
                <span className="text-pine-400 text-xs font-sans leading-relaxed">
                  Bamboo Street, Ruiru Sunrise Estate, Ruiru, Kenya
                </span>
              </li>
              <li className="flex items-center gap-2">
                <RiPhoneLine className="text-gold-500 shrink-0" size={14} />
                <a href={`tel:${HOTEL.phoneRaw}`} className="text-pine-400 hover:text-white text-xs font-sans transition-colors">
                  {HOTEL.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <RiMailLine className="text-gold-500 shrink-0" size={14} />
                <a href={`mailto:${HOTEL.email}`} className="text-pine-400 hover:text-white text-xs font-sans transition-colors break-all">
                  {HOTEL.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-pine-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-pine-500 text-[11px] font-sans text-center sm:text-left">
            © {new Date().getFullYear()} Royal Pine Cottage Hotel · Ruiru, Kenya · All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <button className="text-pine-500 hover:text-pine-300 text-[11px] font-sans transition-colors">Privacy Policy</button>
            <span className="text-pine-700">·</span>
            <button className="text-pine-500 hover:text-pine-300 text-[11px] font-sans transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollTop}
        className="fixed bottom-28 right-4 sm:right-6 z-30 w-10 h-10 bg-pine-700 hover:bg-pine-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <RiArrowUpLine size={18} />
      </motion.button>
    </footer>
  )
}
