# BOS — Business Orchestration System (Landing Page)

A landing page for **BOS by GENIE AI** — a Business Orchestration System that replaces the SaaS stack (Slack, Drive, CRM, JIRA, email + an AI tool) with a single intelligent layer that turns intent into execution.


---

## Live demo

Run locally (instructions below) and the page opens at **http://localhost:5173**.

---

## What this page does

1. **Hero** — one message, one promise: *Stop coordinating. Start executing.*
2. **The Challenge** — an animated "typical Tuesday" feed showing fragmented work across six tools, plus four hard stats.
3. **The Shift** — Old world → New world, side-by-side, six rows.
4. **What BOS Does** — four capabilities, no jargon.
5. **How It Works** — an **interactive demo**. Pick *Agency / HR / Ecommerce*, press "Send to BOS," and watch a single sentence unfold into 5 coordinated actions across the business. Input → System → Output, live.
6. **Why It Matters** — four outcome stats + one pull quote from a pilot customer.
7. **CTA** — email capture for the waitlist.

---

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Build | **Vite** | Instant HMR, zero config, modern defaults. |
| UI | **React 18** | Component model fits the section-by-section design. |
| Styling | **Tailwind CSS** | Speed of iteration without losing design control. |
| Motion | **Framer Motion** | Apple-grade easing curves, `whileInView` for scroll reveals. |
| Icons | **lucide-react** | Clean, hairline icons consistent with the aesthetic. |
| Fonts | **Fraunces** (display) + **Inter Tight** (body) + **JetBrains Mono** (labels) |

No backend. The CTA form is a self-contained UI demo (state-only).

---

## Folder structure

```
bos-landing/
├── index.html                  # Entry HTML, font preloading
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite config (port 5173, auto-open)
├── tailwind.config.js          # Theme: ink / bone / accent colors, custom fonts
├── postcss.config.js           # PostCSS pipeline for Tailwind
├── .gitignore
├── README.md                   # ← you are here
├── public/
│   └── favicon.svg             # BOS mark
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Composes all sections
    ├── styles/
    │   └── index.css           # Tailwind + custom CSS (grain, animations)
    └── components/
        ├── Nav.jsx             # Fixed top navigation
        ├── Hero.jsx            # Hero + orchestration orbit diagram
        ├── Challenge.jsx       # Pain section + animated message feed
        ├── Shift.jsx           # Old world → New world rows
        ├── What.jsx            # 4 capabilities grid
        ├── HowItWorks.jsx      # Interactive demo (Input → System → Output)
        ├── Why.jsx             # 4 outcome metrics + pull quote
        ├── CTA.jsx             # Waitlist form
        └── Footer.jsx
```

---

## Setup & run locally

### Prerequisites

- **Node.js 18+** ([download](https://nodejs.org))
- **npm** (comes with Node) — or **pnpm** / **yarn** if you prefer

### Step-by-step

```bash
# 1. Move into the project folder
cd bos-landing

# 2. Install dependencies (~30 seconds first time)
npm install

# 3. Start the dev server
npm run dev
```

Your browser will open automatically at **http://localhost:5173**.

---
