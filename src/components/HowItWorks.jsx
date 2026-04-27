import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Send, CheckCircle2, Circle, Sparkles } from 'lucide-react'

const scenarios = {
  agency: {
    label: 'Agency',
    intent: 'Onboard the new client Acme Co. — kickoff Friday.',
    steps: [
      { label: 'Created CRM record · Acme Co.', tag: 'CRM' },
      { label: 'Generated SOW from template + agency rates', tag: 'Docs' },
      { label: 'Scheduled kickoff · Fri 10:00 with stakeholders', tag: 'Calendar' },
      { label: 'Spun up project workspace + 14 starter tasks', tag: 'Projects' },
      { label: 'Drafted welcome email · awaiting your approval', tag: 'Email' },
    ],
    output: 'Client onboarded. 4 hours of setup → 90 seconds.',
  },
  hr: {
    label: 'HR',
    intent: 'Hire a senior designer. Start the process.',
    steps: [
      { label: 'Drafted JD from your last 3 design hires', tag: 'Docs' },
      { label: 'Posted to LinkedIn, Wellfound, AngelList', tag: 'Channels' },
      { label: 'Set up 4-stage interview pipeline + scorecards', tag: 'ATS' },
      { label: 'Scheduled intro screens for inbound applicants', tag: 'Calendar' },
      { label: 'Sent offer template to legal for review', tag: 'Compliance' },
    ],
    output: 'Hiring loop live. Recruiter cost avoided.',
  },
  ecommerce: {
    label: 'Ecommerce',
    intent: 'Refund the order from yesterday and email the customer.',
    steps: [
      { label: 'Located order #4821 · processed full refund', tag: 'Payments' },
      { label: 'Updated inventory · returned 2 SKUs to stock', tag: 'Ops' },
      { label: 'Tagged customer profile · monitor churn risk', tag: 'CRM' },
      { label: 'Sent personalized apology + 15% next-order code', tag: 'Email' },
      { label: 'Logged incident in weekly ops report', tag: 'Reporting' },
    ],
    output: 'Issue resolved. Customer recovered. Zero tickets opened.',
  },
}

export default function HowItWorks() {
  const [active, setActive] = useState('agency')
  const [running, setRunning] = useState(false)
  const [completedSteps, setCompletedSteps] = useState(0)
  const [showOutput, setShowOutput] = useState(false)

  const scenario = scenarios[active]

  const run = () => {
    if (running) return
    setRunning(true)
    setCompletedSteps(0)
    setShowOutput(false)

    scenario.steps.forEach((_, i) => {
      setTimeout(() => {
        setCompletedSteps(i + 1)
        if (i === scenario.steps.length - 1) {
          setTimeout(() => {
            setShowOutput(true)
            setRunning(false)
          }, 500)
        }
      }, (i + 1) * 700)
    })
  }

  const switchScenario = (key) => {
    if (running) return
    setActive(key)
    setCompletedSteps(0)
    setShowOutput(false)
  }

  return (
    <section id="how" className="relative py-32 px-6 lg:px-10 border-t hairline">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <div className="mono-label mb-6">04 / How It Works</div>
          <h2 className="display text-5xl lg:text-7xl mb-6">
            Intent in. <span className="italic text-accent">Execution out.</span>
          </h2>
          <p className="text-lg text-bone/70 leading-relaxed">
            Pick a scenario. Press run. Watch BOS turn one sentence into a coordinated set of actions across your business.
          </p>
        </div>

        {/* Scenario tabs */}
        <div id="demo" className="flex flex-wrap gap-2 mb-8">
          {Object.entries(scenarios).map(([key, s]) => (
            <button
              key={key}
              onClick={() => switchScenario(key)}
              className={`px-4 py-2 rounded-full text-sm transition border ${
                active === key
                  ? 'bg-bone text-ink border-bone'
                  : 'bg-transparent text-bone/70 border-bone/15 hover:border-bone/40'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Three-column flow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-bone/[0.06] border hairline rounded-xl overflow-hidden">
          {/* INPUT */}
          <div className="bg-ink p-8 lg:p-10">
            <div className="mono-label mb-6">Input · Intent</div>
            <div className="rounded-xl border hairline bg-bone/[0.02] p-5">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-bone/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs">You</span>
                </div>
                <div className="text-bone/90 text-[15px] leading-relaxed">
                  {scenario.intent}
                  <span className="cursor-blink ml-0.5 text-accent">|</span>
                </div>
              </div>
            </div>
            <button
              onClick={run}
              disabled={running}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-accent text-bone font-medium hover:bg-accent/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              {running ? 'Running...' : 'Send to BOS'}
            </button>
          </div>

          {/* SYSTEM */}
          <div className="bg-ink p-8 lg:p-10 relative">
            <div className="mono-label mb-6 flex items-center gap-2">
              <span>System · Orchestration</span>
              {running && (
                <span className="flex items-center gap-1.5 text-accent">
                  <Sparkles className="w-3 h-3 animate-pulse" />
                  <span className="text-[10px]">processing</span>
                </span>
              )}
            </div>
            <div className="space-y-2.5">
              {scenario.steps.map((step, i) => {
                const done = i < completedSteps
                const active = i === completedSteps - 1 && running
                return (
                  <motion.div
                    key={`${active}-${i}`}
                    initial={{ opacity: 0.3 }}
                    animate={{ opacity: done ? 1 : 0.3 }}
                    className="flex items-start gap-3 p-3 rounded-lg border hairline bg-bone/[0.02]"
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-bone/30 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-bone/90 leading-snug">{step.label}</div>
                      <div className="mono-label !text-[9px] mt-1">{step.tag}</div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* OUTPUT */}
          <div className="bg-ink p-8 lg:p-10">
            <div className="mono-label mb-6">Output · Done</div>
            <AnimatePresence mode="wait">
              {showOutput ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="rounded-xl bg-accent/10 border border-accent/30 p-6 mb-4">
                    <div className="font-display text-2xl tracking-tight mb-2">
                      {scenario.output}
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-bone/65">
                    <div className="flex justify-between"><span>Time saved</span><span className="text-bone">~4 hours</span></div>
                    <div className="flex justify-between"><span>Tools touched</span><span className="text-bone">5</span></div>
                    <div className="flex justify-between"><span>Manual steps</span><span className="text-bone">0</span></div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-bone/40 text-sm h-full flex items-center"
                >
                  Press "Send to BOS" to see the output.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
