# Musa Umaru — Software Engineer & Blockchain Engineer

> A personal portfolio built around the idea of **“A Room in My Head”** — a digital space for the work I build, the questions I explore, and the things that shape how I think.

🌐 **Live portfolio:** [zaheerdev.vercel.app](https://zaheerdev.vercel.app)  
💻 **GitHub:** [github.com/musa108](https://github.com/musa108)  
📄 **Resume:** [View resume](https://zaheerdev.vercel.app/MUSA_UMARU-RESUME_Software-Engineering.pdf)

---

## About

I'm Musa, a Software Engineer and Blockchain Engineer based in Lagos, Nigeria. I enjoy turning real problems into useful software — from production applications and internal business systems to AI-powered experiments and blockchain projects.

My work spans frontend and backend engineering, API integration, database design, deployment, and product development. I care about the details that make software dependable: clear workflows, thoughtful interfaces, maintainable architecture, and systems that work for the people using them.

This portfolio is intentionally more personal than a conventional developer landing page. Its central concept, **A Room in My Head**, uses a calm, interactive room as a metaphor for how I work and think. Visitors can explore the space, discover selected projects, read notes, and learn about my engineering experience.

## The experience

- **An interactive 3D room:** A browser-based room built with React Three Fiber and Three.js, with a lightweight poster fallback.
- **A personal introduction:** A little about the person behind the code, beyond a list of technologies.
- **Project stories:** Selected work presented through the problem, the questions behind it, the implementation, and what I learned.
- **A sketchbook:** Notes, experiments, observations, and ideas still taking shape.
- **Professional experience:** A more conventional view of my engineering work, tools, and resume.
- **Responsive presentation:** Layouts and room compositions designed for desktop and mobile.
- **Adaptive rendering:** Device-aware quality settings, lazy-loaded 3D, and support for reduced-motion preferences.
- **Light and dark themes:** A theme switch for different viewing preferences.

## Selected work

A few projects represented in the portfolio:

| Project | What it explores |
| --- | --- |
| [XPay](https://app.xpay.ng/login) | Production fintech workflows, multiple dashboards, REST API integration, and user onboarding. |
| [Olubadan of Ibadan](https://www.olubadanofibadan.com/) | A digital platform for palace news, announcements, and historical records. |
| Leave Management System | An internal enterprise application with employee, HR, and administrator workflows. |
| [Agent Town](https://agent-town-kappa.vercel.app/) | An experiment in making multi-agent AI interactions approachable. |
| [Orkestra](https://github.com/musa108/orkestra) | A multi-agent media-production workflow with human-in-the-loop decisions. |
| [LinkStore](https://github.com/musa108/linkstore) | A storefront platform for social-media merchants. |
| Rewind | An ongoing Rust systems experiment exploring recorded program events. |

More detail, context, and project links are available on the [live portfolio](https://zaheerdev.vercel.app).

## Tech stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| UI | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| 3D and rendering | Three.js, React Three Fiber |
| Animation and transitions | Framer Motion, next-view-transitions, custom CSS motion |
| Icons | Lucide React |
| Tooling | Node.js 24, npm, ESLint |
| Deployment | Vercel |

## Project structure

The project uses a feature-oriented structure inside `src`.

```text
.
├── public/
│   ├── room/                 # Responsive room poster assets
│   └── MUSA_UMARU-RESUME_Software-Engineering.pdf
├── scripts/
│   ├── bake-room.py          # Room poster baking utility
│   └── e2e/                  # End-to-end test scripts
├── src/
│   ├── app/                  # App Router pages, metadata, and global styles
│   ├── assets/               # Images and local visual assets
│   ├── components/           # Shared interface components
│   ├── content/              # Portfolio content and project data
│   ├── lib/                  # Shared utilities
│   └── room/
│       ├── canvas/           # Three.js scene, room, camera, lighting, and objects
│       ├── DiscoveryPanel.tsx
│       ├── RoomExperience.tsx
│       ├── RoomOverlay.tsx
│       └── room.css
├── package.json
└── README.md
```

## Run locally

### Requirements

- Node.js 24.x
- npm

### 1. Clone the repository

```bash
git clone https://github.com/musa108/Portfolio.git
cd Portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run the configured lint command. |

## Design principles

The visual direction is personal, calm, and editorial rather than a typical developer template.

- **Human first:** The portfolio should communicate the person and the thinking behind the work.
- **Warm and considered:** Natural materials, restrained color, clear typography, and a lived-in atmosphere.
- **Interaction with purpose:** Motion and 3D should help visitors explore, not distract from the content.
- **Accessible by default:** Keep content navigable without WebGL, respect reduced-motion preferences, and preserve usable mobile experiences.
- **Performance matters:** Load the 3D experience on the client after the initial page render and adapt rendering quality to device capability.

## Contact

I'm open to thoughtful conversations, software engineering opportunities, and collaborations.

- **Portfolio:** [zaheerdev.vercel.app](https://zaheerdev.vercel.app)
- **GitHub:** [@musa108](https://github.com/musa108)
- **Email:** [nmanagi23@gmail.com](mailto:nmanagi23@gmail.com)

---

*“It's possible. Don't stop building.”*
