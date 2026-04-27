export default function Footer() {
  return (
    <footer className="relative py-12 px-6 lg:px-10 border-t hairline">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="relative w-5 h-5">
            <div className="absolute inset-0 rounded border border-accent" />
            <div className="absolute inset-1 rounded-sm bg-bone" />
          </div>
          <span className="font-display text-lg">BOS</span>
          <span className="mono-label ml-1">by GENIE AI</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-bone/55">
          <a href="#" className="hover:text-bone transition">Privacy</a>
          <a href="#" className="hover:text-bone transition">Terms</a>
          <a href="#" className="hover:text-bone transition">Security</a>
          <a href="mailto:hello@genie.ai" className="hover:text-bone transition">hello@genie.ai</a>
        </div>

        <div className="mono-label">
          © {new Date().getFullYear()} Genie AI · All rights reserved
        </div>
      </div>
    </footer>
  )
}
