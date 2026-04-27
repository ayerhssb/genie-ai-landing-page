import { motion } from 'framer-motion'

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-ink/60 border-b hairline"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="relative w-6 h-6">
            <div className="absolute inset-0 rounded-md border border-accent" />
            <div className="absolute inset-1.5 rounded-sm bg-bone" />
          </div>
          <span className="font-display text-xl tracking-tight">BOS</span>
          <span className="mono-label hidden sm:inline ml-1">by GENIE AI</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-bone/70">
          <a href="#challenge" className="hover:text-bone transition">Problem</a>
          <a href="#shift" className="hover:text-bone transition">The Shift</a>
          <a href="#how" className="hover:text-bone transition">How it works</a>
          <a href="#demo" className="hover:text-bone transition">Demo</a>
        </div>

        <a
          href="#cta"
          className="text-sm px-4 py-2 rounded-full bg-bone text-ink font-medium hover:bg-bone/90 transition"
        >
          Request access
        </a>
      </div>
    </motion.nav>
  )
}
