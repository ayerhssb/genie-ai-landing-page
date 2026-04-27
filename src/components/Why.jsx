import { motion } from 'framer-motion'

const outcomes = [
  { metric: '20+', unit: 'hours / week', label: 'reclaimed per operator', detail: 'Stop being the human glue between five tools.' },
  { metric: '1', unit: 'system', label: 'replaces 8–12 SaaS subscriptions', detail: 'Slack, Drive, CRM, JIRA, email, AI tool — folded in.' },
  { metric: '24/7', unit: 'execution', label: 'work doesn\'t stop when you do', detail: 'BOS keeps running while you sleep.' },
  { metric: '100%', unit: 'visibility', label: 'into what\'s happening, right now', detail: 'Every workflow, every status, one screen.' },
]

export default function Why() {
  return (
    <section className="relative py-32 px-6 lg:px-10 border-t hairline">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <div className="mono-label mb-6">05 / Why It Matters</div>
          <h2 className="display text-5xl lg:text-7xl mb-6">
            You get your <span className="italic text-accent">business</span> back.
          </h2>
          <p className="text-lg text-bone/70 leading-relaxed">
            Time. Revenue. Clarity. Control. The four things you started a business for —
            and the four things your stack quietly took away.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-bone/[0.06] border hairline">
          {outcomes.map((o, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-ink p-8 flex flex-col"
            >
              <div className="mb-6">
                <div className="display text-6xl text-bone leading-none">{o.metric}</div>
                <div className="mono-label !text-accent mt-2">{o.unit}</div>
              </div>
              <div className="text-bone font-medium mb-2">{o.label}</div>
              <div className="text-sm text-bone/55 leading-relaxed mt-auto">{o.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* Pull quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 max-w-4xl mx-auto text-center"
        >
          <p className="display text-3xl lg:text-5xl leading-tight">
            "The first time it actually felt like the business was{' '}
            <span className="italic text-accent">running itself</span> — and I was finally running the business."
          </p>
          <footer className="mt-8 mono-label">
            — Pilot customer · 12-person agency
          </footer>
        </motion.blockquote>
      </div>
    </section>
  )
}
