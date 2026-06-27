import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { RiCalendarLine, RiUserLine, RiPhoneLine, RiMailLine, RiSendPlaneLine, RiWhatsappLine } from 'react-icons/ri'
import { HOTEL } from '../data/hotel'

const ROOM_TYPES = ['Standard Room', 'Deluxe Room', 'Executive Room', 'Family Suite']

export default function Booking() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({
    checkIn: '', checkOut: '', guests: '1', roomType: '',
    name: '', phone: '', email: '', requests: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    const msg = encodeURIComponent(
      `*New Booking Request – Royal Pine Cottage Hotel*\n\n` +
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n` +
      `Check-in: ${form.checkIn}\nCheck-out: ${form.checkOut}\n` +
      `Guests: ${form.guests}\nRoom Type: ${form.roomType || 'Any available'}\n` +
      (form.requests ? `Special Requests: ${form.requests}` : '')
    )
    window.open(`https://wa.me/${HOTEL.whatsapp}?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const inputCls = "w-full bg-white border border-cream-300 rounded-xl px-4 py-3 text-pine-900 text-sm font-sans placeholder-earth-300 focus:outline-none focus:ring-2 focus:ring-pine-400 focus:border-transparent transition-all duration-200"

  return (
    <section id="booking" ref={ref} className="py-24 bg-pine-950 relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-pine-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-gold-500 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Reservations
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-white leading-tight mb-4">
            Reserve Your<br />
            <span className="text-gold-400">Stay Today</span>
          </h2>
          <p className="text-pine-300 text-base font-sans font-light">
            Fill in your details and we'll confirm your booking via WhatsApp.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-10"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {submitted ? (
            <div className="text-center py-10">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-white font-serif text-2xl mb-2">Booking Request Sent!</h3>
              <p className="text-pine-300 text-sm font-sans">We'll confirm your reservation via WhatsApp shortly.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Dates row */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="relative">
                  <RiCalendarLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-300 pointer-events-none" />
                  <input
                    type="date"
                    className={`${inputCls} pl-10`}
                    value={form.checkIn}
                    onChange={e => update('checkIn', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    title="Check-in date"
                    aria-label="Check-in date"
                  />
                </div>
                <div className="relative">
                  <RiCalendarLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-300 pointer-events-none" />
                  <input
                    type="date"
                    className={`${inputCls} pl-10`}
                    value={form.checkOut}
                    onChange={e => update('checkOut', e.target.value)}
                    min={form.checkIn || new Date().toISOString().split('T')[0]}
                    title="Check-out date"
                    aria-label="Check-out date"
                  />
                </div>
                <div className="relative">
                  <RiUserLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-300 pointer-events-none" />
                  <select
                    className={`${inputCls} pl-10 cursor-pointer`}
                    value={form.guests}
                    onChange={e => update('guests', e.target.value)}
                    title="Number of guests"
                    aria-label="Number of guests"
                  >
                    {[1,2,3,4,5,6].map(n => (
                      <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Room type */}
              <select
                className={`${inputCls} cursor-pointer`}
                value={form.roomType}
                onChange={e => update('roomType', e.target.value)}
                title="Room type"
                aria-label="Room type"
              >
                <option value="">Select Room Type (Optional)</option>
                {ROOM_TYPES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>

              {/* Name + Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <RiUserLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-300 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className={`${inputCls} pl-10`}
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                  />
                </div>
                <div className="relative">
                  <RiPhoneLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-300 pointer-events-none" />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className={`${inputCls} pl-10`}
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="relative">
                <RiMailLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-300 pointer-events-none" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className={`${inputCls} pl-10`}
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                />
              </div>

              {/* Special requests */}
              <textarea
                placeholder="Special Requests (optional) — dietary needs, accessibility, early check-in..."
                className={`${inputCls} resize-none h-28`}
                value={form.requests}
                onChange={e => update('requests', e.target.value)}
              />

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white py-4 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <RiSendPlaneLine />
                  Reserve Your Stay
                </button>
                <a
                  href={`https://wa.me/${HOTEL.whatsapp}?text=Hello%2C%20I'd%20like%20to%20book%20a%20room%20at%20Royal%20Pine%20Cottage%20Hotel`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl font-medium text-sm tracking-wide transition-all duration-300"
                >
                  <RiWhatsappLine />
                  WhatsApp
                </a>
              </div>

              <p className="text-pine-400 text-xs font-sans text-center pt-1">
                Check-in from {HOTEL.checkIn} · Check-out by {HOTEL.checkOut} · Free cancellation on most rooms
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
