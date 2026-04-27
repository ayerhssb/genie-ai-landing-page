import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const shifts = [
  { old: 'Tools you switch between', neu: 'One layer that runs everything' },
  { old: 'Work that gets coordinated', neu: 'Intent that gets executed' },
  { old: 'Updates in five places', neu: 'One source of truth' },
  { old: 'Reports built by humans', neu: 'Reports written by the system' },
  { old: 'AI assistants on the side', neu: 'AI as the operating layer' },
  { old: 'Process lives in heads', neu: 'Process lives in BOS' },
]

export default function Shift() {
  return (
    <section id="shift" className="relative py-32 px-6 lg:px-10 border-t hairline">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <div className="mono-label mb-6">02 / The Shift</div>
          <h2 className="display text-5xl lg:text-7xl mb-6">
            From running tools <br />
            to <span className="italic text-accent">running the business</span>.
          </h2>
          <p className="text-lg text-bone/70 leading-relaxed">
            Every category eventually consolidates. Mail merged into Gmail.
            Files merged into Drive. The next consolidation is the business itself.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-x-8 gap-y-px lg:gap-y-0 border-t border-b hairline">
          <div className="hidden lg:block py-5 mono-label">Old world</div>
          <div className="hidden lg:block" />
          <div className="hidden lg:block py-5 mono-label !text-accent">New world</div>

          {shifts.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="contents"
            >
              <div className="py-6 lg:border-t hairline text-bone/50 line-through decoration-bone/20">
                {s.old}
              </div>
              <div className="hidden lg:flex items-center justify-center lg:border-t hairline">
                <ArrowRight className="w-4 h-4 text-accent" />
              </div>
              <div className="pb-6 lg:py-6 lg:border-t hairline text-bone font-medium">
                {s.neu}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
