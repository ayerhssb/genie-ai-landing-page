import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const messages = [
  { app: 'Slack', from: 'Priya', text: 'Did anyone update the client deck?', time: '9:14 AM', color: '#4A154B' },
  { app: 'Email', from: 'Marcus', text: 'Following up on yesterday\'s thread...', time: '9:22 AM', color: '#D44638' },
  { app: 'JIRA', from: 'System', text: 'BOS-241 unassigned · 3 days overdue', time: '9:31 AM', color: '#0052CC' },
  { app: 'CRM', from: 'Note', text: 'Lead status: stale · last touch 14d', time: '9:47 AM', color: '#00A1E0' },
  { app: 'Drive', from: 'You', text: 'Final_v2_FINAL_actually-final.pdf', time: '10:02 AM', color: '#1FA464' },
  { app: 'Slack', from: 'Devon', text: 'Wait, where\'s the brief?', time: '10:18 AM', color: '#4A154B' },
]

export default function Challenge() {
  const [visible, setVisible] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let i = 0
        const id = setInterval(() => {
          i++
          setVisible(i)
          if (i >= messages.length) clearInterval(id)
        }, 350)
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="challenge" ref={ref} className="relative py-32 px-6 lg:px-10 border-t hairline">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — copy */}
          <div>
            <div className="mono-label mb-6">01 / The Challenge</div>
            <h2 className="display text-5xl lg:text-7xl mb-8">
              You don't have a system.
              <br />
              <span className="text-bone/40">You have a stack.</span>
            </h2>
            <p className="text-lg text-bone/70 leading-relaxed mb-6">
              Slack for talk. Drive for files. CRM for customers. JIRA for tickets.
              Email for everything else. An AI tool taped on top.
            </p>
            <p className="text-lg text-bone/70 leading-relaxed mb-10">
              None of it talks to each other. So your team spends the day{' '}
              <span className="text-bone italic">coordinating</span>{' '}
              instead of <span className="text-accent italic">executing</span>.
            </p>

            <div className="grid grid-cols-2 gap-px bg-bone/[0.06] border hairline">
              {[
                { stat: '11', label: 'tools the average SMB uses daily' },
                { stat: '60%', label: 'of work is finding, asking, updating' },
                { stat: '4hr', label: 'lost per person per day to context-switching' },
                { stat: '0', label: 'systems that actually orchestrate' },
              ].map((s, i) => (
                <div key={i} className="bg-ink p-6">
                  <div className="display text-4xl text-accent mb-2">{s.stat}</div>
                  <div className="text-sm text-bone/60">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — chaos visualization */}
          <div className="rounded-2xl border hairline bg-bone/[0.02] p-6 flex flex-col gap-3">
            <div className="mono-label mb-1">A typical Tuesday</div>
            {messages.slice(0, visible).map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-ink/60 border hairline"
              >
                <div
                  className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                  style={{ background: m.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-bone/50 mb-1">
                    <span className="mono-label !text-[10px]">{m.app}</span>
                    <span>·</span>
                    <span>{m.from}</span>
                    <span className="ml-auto">{m.time}</span>
                  </div>
                  <div className="text-sm text-bone/90 truncate">{m.text}</div>
                </div>
              </motion.div>
            ))}
            {visible >= messages.length && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="p-4 rounded-lg bg-accent/10 border border-accent/30"
              >
                <div className="mono-label !text-accent mb-1">The result</div>
                <div className="text-sm text-bone/90">
                  Six tools. Zero clarity. Nothing actually moved forward.
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
