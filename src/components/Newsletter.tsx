import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { RiMailLine, RiSendPlaneLine } from 'react-icons/ri'

export default function Newsletter() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = () => {
    if (!email) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section ref={ref} className="py-20 bg-pine-900">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <RiMailLine className="text-gold-400 text-3xl mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-white mb-3">
            Stay in the Loop
          </h2>
          <p className="text-pine-300 text-sm font-sans mb-8">
            Subscribe for exclusive deals, seasonal promotions, and Ruiru travel tips.
          </p>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-green-400 font-sans text-sm"
            >
              ✓ Thank you for subscribing! We'll be in touch soon.
            </motion.div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <RiMailLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-400 pointer-events-none" />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  className="w-full bg-pine-800 border border-pine-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder-pine-500 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 font-sans"
                />
              </div>
              <button
                onClick={handleSubmit}
                className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300"
              >
                <RiSendPlaneLine /> Subscribe
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
