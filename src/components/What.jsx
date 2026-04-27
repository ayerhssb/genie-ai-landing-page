import { motion } from 'framer-motion'
import { Workflow, Database, MessageSquare, BarChart3 } from 'lucide-react'

const capabilities = [
  {
    icon: MessageSquare,
    title: 'Talk to your business',
    body: 'Ask questions, give instructions, request work — in plain language. BOS routes, executes, and reports back.',
  },
  {
    icon: Workflow,
    title: 'Run any workflow',
    body: 'Onboarding, hiring, sales follow-ups, fulfillment. Workflows live inside BOS, not in a doc someone forgot.',
  },
  {
    icon: Database,
    title: 'One source of truth',
    body: 'Customers, projects, files, conversations — unified. No more "where is that thing again?"',
  },
  {
    icon: BarChart3,
    title: 'Intelligence by default',
    body: 'Every workflow generates clean data. Every action becomes signal. Reporting writes itself.',
  },
]

export default function What() {
  return (
    <section className="relative py-32 px-6 lg:px-10 border-t hairline">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <div className="mono-label mb-6">03 / What BOS Does</div>
          <h2 className="display text-5xl lg:text-7xl mb-6">
            One layer. <span className="text-bone/40">Everything connected.</span>
          </h2>
          <p className="text-lg text-bone/70 leading-relaxed">
            BOS is the operating layer for small business. It replaces
            the patchwork of apps with a single intelligent system that
            understands your business and runs it for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-bone/[0.06] border hairline">
          {capabilities.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-ink p-8 lg:p-10 group hover:bg-bone/[0.02] transition-colors"
            >
              <c.icon className="w-6 h-6 text-accent mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-2xl lg:text-3xl mb-3 tracking-tight">{c.title}</h3>
              <p className="text-bone/65 leading-relaxed">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
