import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-pine-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Pine needle decorative motif */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8 flex flex-col items-center"
      >
        <div className="w-16 h-16 mb-4 relative">
          <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
            <polygon points="32,4 12,56 52,56" stroke="#22935d" strokeWidth="2" fill="none" />
            <polygon points="32,18 16,56 48,56" stroke="#d4a017" strokeWidth="1.5" fill="rgba(212,160,23,0.1)" />
          </svg>
        </div>
        <div className="text-center">
          <div className="text-gold-400 text-xs tracking-[0.4em] uppercase font-sans mb-1">Welcome to</div>
          <div className="text-white font-serif text-2xl font-semibold">Royal Pine Cottage</div>
          <div className="text-pine-400 text-xs tracking-[0.2em] uppercase font-sans mt-1">Ruiru, Kenya</div>
        </div>
      </motion.div>

      {/* Progress bar */}
      <div className="w-48 h-0.5 bg-pine-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-pine-500 to-gold-500 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
      </div>

      <motion.p
        className="text-pine-500 text-xs tracking-widest uppercase font-sans mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Preparing your escape…
      </motion.p>
    </motion.div>
  )
}
