# Azriel Lifecare Foundation — Website

> *For Every Life — Its Full Measure.*

A production-ready, fully documented NGO website built with React + Vite, TailwindCSS, and Framer Motion.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | React 18 (with Vite)                |
| Styling     | TailwindCSS v3 (utility-first)      |
| Animations  | Framer Motion                       |
| Routing     | React Router DOM v6                 |
| Icons       | Lucide React                        |
| Fonts       | Cormorant Garamond + DM Sans (Google Fonts) |

---

## Project Structure

```
azriel-lifecare/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx         # Fixed navbar, mobile menu, scroll-aware
│   │   │   ├── Footer.jsx         # Full footer with nav + contact
│   │   │   └── PageLayout.jsx     # Shared layout wrapper (Outlet)
│   │   └── ui/
│   │       └── index.jsx          # Reusable primitives: SectionWrapper, PageHero,
│   │                              #   GoldBar, SectionLabel, RevealWrapper,
│   │                              #   PullQuote, CTABanner
│   ├── data/
│   │   └── siteContent.js         # All content — single source of truth
│   ├── hooks/
│   │   ├── useScrollReveal.js     # Intersection Observer scroll animation hook
│   │   └── useNavScroll.js        # Navbar scroll state hook
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── PillarsPage.jsx
│   │   ├── ProgrammesPage.jsx
│   │   ├── InitiativesPage.jsx
│   │   ├── PartnershipsPage.jsx
│   │   ├── GovernancePage.jsx
│   │   ├── GetInvolvedPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── utils/
│   │   └── animations.js          # Shared Framer Motion variant definitions
│   ├── App.jsx                    # Router config + route tree
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles + Tailwind directives
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Installation

```bash
# 1. Unzip or clone the project
unzip azriel-lifecare-foundation.zip
cd azriel-lifecare

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Production Build

```bash
npm run build
# Output: ./dist/
```

### Preview Production Build

```bash
npm run preview
```

---

## Pages

| Route            | Page                  |
|------------------|-----------------------|
| `/`              | Home                  |
| `/about`         | About                 |
| `/pillars`       | Strategic Pillars     |
| `/programmes`    | Programmes            |
| `/initiatives`   | Flagship Initiatives  |
| `/partnerships`  | Partnerships          |
| `/governance`    | Governance            |
| `/get-involved`  | Get Involved          |
| `/contact`       | Contact               |

---

## Architecture Decisions

### 1. Single Content Source (`src/data/siteContent.js`)
All text, labels, and structured data live in one file. No content is hardcoded in components. This makes future CMS integration trivial — replace exports with API calls.

### 2. Custom Hooks for Side Effects
- `useScrollReveal` — Intersection Observer, disconnect-after-first-trigger (animate once)
- `useNavScroll` — passive scroll listener for navbar state

### 3. Framer Motion Variants in `utils/animations.js`
All animation variants are centralised — consistent easing across the site and single-point tuning.

### 4. Shared UI Primitives (`components/ui/index.jsx`)
`SectionWrapper`, `PageHero`, `GoldBar`, `SectionLabel`, `PullQuote`, `CTABanner` are used across every page, ensuring visual and spacing consistency.

### 5. React Router `<Outlet />` Layout Pattern
`PageLayout` wraps all routes once — Navbar and Footer are never duplicated.

---

## Design Tokens (Brand)

| Token         | Value       | Usage                  |
|---------------|-------------|------------------------|
| `forest-900`  | `#071e07`   | Primary dark bg, text  |
| `forest-600`  | `#1c5a1c`   | Mid-range green        |
| `gold-400`    | `#d4a017`   | Primary accent         |
| `gold-300`    | `#e8bb45`   | Light accent           |
| Font Display  | Cormorant Garamond | Headlines, quotes |
| Font Body     | DM Sans     | UI, body text          |

---

## Contact

**General Enquiries:** info@azriellifecarefoundation.org  
**Partnerships:** partnerships@azriellifecarefoundation.org  
**Website:** www.azriellifecarefoundation.org
