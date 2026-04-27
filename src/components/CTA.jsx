import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setSubmitted(true)
  }

  return (
    <section id="cta" className="relative py-32 px-6 lg:px-10 border-t hairline">
      <div className="absolute inset-0 -z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="mono-label mb-6">06 / Get in</div>
        <h2 className="display text-5xl lg:text-8xl mb-8">
          Stop running tools. <br />
          <span className="italic text-accent">Run the business.</span>
        </h2>
        <p className="text-lg text-bone/70 max-w-xl mx-auto mb-10 leading-relaxed">
          BOS is in private beta with a small set of agencies, HR teams, and
          ecommerce brands. Join the waitlist for an invite.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourcompany.com"
              className="flex-1 px-5 py-3.5 rounded-full bg-bone/[0.04] border hairline text-bone placeholder:text-bone/40 focus:outline-none focus:border-bone/30 transition"
            />
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-bone text-ink font-medium hover:bg-accent hover:text-bone transition"
            >
              Request invite
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-accent/15 border border-accent/40"
          >
            <Check className="w-4 h-4 text-accent" />
            <span className="text-bone">You're on the list. We'll be in touch within 48 hours.</span>
          </motion.div>
        )}

        <div className="mt-8 mono-label">
          No credit card · No demo gauntlet · Just a real conversation
        </div>
      </div>
    </section>
  )
}
