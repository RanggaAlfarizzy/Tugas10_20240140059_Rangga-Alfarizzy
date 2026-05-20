# Kuro Games — Company Profile

React + Vite + Tailwind CSS company-profile site for **Kuro Games**, developer of
**Punishing: Gray Raven** and **Wuthering Waves**.

## Stack
- Vite 6 · React 18 · Tailwind CSS 3
- Google Fonts: Oswald (display), Inter (body)

## Install & Run
```bash
npm install
npm run dev
```
Open the URL Vite prints (default http://localhost:5173).

Production build:
```bash
npm run build
npm run preview
```

## Structure
```
├─ index.html
├─ vite.config.js · tailwind.config.js · postcss.config.js
├─ public/kuro.svg
└─ src/
   ├─ main.jsx · App.jsx · index.css
   ├─ data/company.js          ← company, stats, games, values, timeline
   └─ components/
      ├─ Navbar.jsx
      ├─ Hero.jsx              ← split red/cyan ambient theme
      ├─ About.jsx             ← exports SectionHeader; stats grid
      ├─ Games.jsx             ← PGR (crimson) + WuWa (cyan) game cards
      ├─ Values.jsx
      ├─ Timeline.jsx          ← studio milestones
      ├─ Contact.jsx           ← controlled form (useState)
      └─ Footer.jsx
```

## Features
- Responsive layout + mobile menu
- Dual brand palette: PGR crimson / WuWa cyan
- Alternating game showcase cards with scan-line animation
- Animated stats, hover states, vertical timeline
- Working contact form with state + sent confirmation

## Theme note
Punishing: Gray Raven → crimson/steel · Wuthering Waves → cyan/aqua.

> Fan-made educational project. Not affiliated with Kuro Games.
> All trademarks belong to their respective owners.
```
