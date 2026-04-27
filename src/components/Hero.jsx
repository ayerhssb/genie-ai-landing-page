import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }
  })
}

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 px-6 lg:px-10 overflow-hidden">
      {/* Soft radial wash */}
      <div className="absolute inset-0 -z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      {/* Orchestration diagram — background decoration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.18]"
      >
        <div className="w-[480px] h-[480px]">
          <OrchestrationDiagram />
        </div>
      </motion.div>

      <div className="relative max-w-6xl mx-auto text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border hairline bg-bone/[0.02] mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 pulse-dot" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span className="mono-label !text-bone/80">Now in private beta</span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="display text-[14vw] sm:text-7xl lg:text-[7.5rem] mb-8"
        >
          Stop coordinating.
          <br />
          <span className="italic text-accent">Start executing.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="text-lg lg:text-xl text-bone/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          BOS is a Business Orchestration System that replaces your stack.
          Slack, Drive, CRM, JIRA, email — one layer. Intent in. Execution out.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="flex flex-col sm:flex-row gap-3 items-center justify-center"
        >
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-bone text-ink font-medium hover:bg-accent hover:text-bone transition-all"
          >
            Request early access
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </a>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border hairline text-bone/80 hover:text-bone hover:border-bone/30 transition"
          >
            See it in action
          </a>
        </motion.div>


      </div>
    </section>
  )
}

function OrchestrationDiagram() {
  const spokes = [0, 60, 120, 180, 240, 300]
  const radius = 200

  return (
    <div className="relative w-full h-full">
      {/* Concentric rings — blurred */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-[480px] h-[480px] rounded-full border border-bone/[0.06] blur-[1px]" />
        <div className="absolute w-[340px] h-[340px] rounded-full border border-bone/[0.06] blur-[1px]" />
        <div className="absolute w-[200px] h-[200px] rounded-full border border-bone/[0.05] blur-[1px]" />
      </div>

      {/* Spoke lines — very faint, no colour */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'blur(0.5px)' }}>
        {spokes.map((angle, i) => {
          const x = Math.cos((angle * Math.PI) / 180) * radius
          const y = Math.sin((angle * Math.PI) / 180) * radius
          return (
            <line
              key={i}
              x1="50%" y1="50%"
              x2={`calc(50% + ${x}px)`}
              y2={`calc(50% + ${y}px)`}
              stroke="rgba(245,241,234,0.04)"
              strokeWidth="1"
            />
          )
        })}
      </svg>

      {/* Central soft glow dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-bone/10 blur-md" />
      </div>
    </div>
  )
}
