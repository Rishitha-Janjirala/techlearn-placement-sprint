# TechLearn Placement Sprint

A modern, responsive React + Vite landing page for **TechLearn's Placement Sprint** — a program designed to help students crack software engineering interviews and land jobs. This project was built as a Round 1 frontend submission for the TechLearn Internship Program, showcasing UI/UX thinking, component architecture, responsiveness, and a conversion-focused marketing site.

**Live Demo:** [Add your deployed URL here]
**Repository:** [Add your GitHub repo link here]

---

## Overview

The landing page communicates the value of the Placement Sprint program through a clear, scannable flow — from an attention-grabbing hero section down to a final call-to-action. It includes:

- **Hero Section** — headline, supporting copy, and a primary "Get Started" CTA with a hero illustration
- **About the Placement Sprint** — a short intro to what the program is and who it's for
- **Program Highlights** — DSA Preparation, Aptitude Training, SQL & Core CS, Mock Interviews, Daily Challenges, and Progress Tracking
- **Why TechLearn** — differentiators that make the program worth choosing
- **Student Stats** — key metrics that build credibility
- **Testimonials** — mock student testimonials
- **Process Steps** — how the program works, step by step
- **FAQ** — answers to common questions students have before enrolling
- **Final CTA & Footer** — a closing push to convert visitors into sign-ups

---

## Design Decisions

- **Brand alignment:** Colors, typography, and overall visual language were modeled after [techlearnsolutions.com](https://techlearnsolutions.com/) to stay on-brand, while the layout, section ordering, and component styling were reimagined rather than copied directly.
- **Component-first architecture:** Each section lives in its own folder under `src/components/`, keeping styles, logic, and assets scoped and easy to reason about or swap out independently.
- **Motion with intent:** Framer Motion and GSAP are used selectively — scroll-triggered reveals and micro-interactions on cards/buttons — to add polish without distracting from readability or performance.
- **Content-driven layout:** Sections like Highlights, Stats, and Testimonials are built to render from simple data arrays, so copy or card count can change without touching layout code.
- **Mobile-first responsiveness:** Bootstrap's grid utilities combined with custom CSS handle breakpoints across desktop, tablet, and mobile, with the Navbar and Hero specifically tuned for smaller viewports.
- **Reusable primitives:** Elements like `FuzzyText` and `TextLoop`/`TextLoopSection` are built as standalone, reusable components so they can be repurposed for future sections or pages beyond this landing page.

> _Customize this section further with the specific rationale behind your color choices, section ordering, or any tradeoffs you made — this is what you'll walk the interviewer through._

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite |
| Styling | Bootstrap, custom CSS |
| Animation | Framer Motion, GSAP |
| Icons | React Icons |
| Linting | ESLint |

---

## Project Structure

```bash
src/
  App.jsx
  main.jsx
  index.css
  App.css
  assets/
  components/
    About/
    CTA/
    Footer/
    FuzzyText/
    HeroSec/
    Hightlights/
    Navbar/
    Process/
    Stats/
    Testimonials/
    TextLoop/
    TextLoopSection/
```

Each component folder generally contains its own `.jsx` file and scoped `.css`, keeping sections self-contained and easy to extend (e.g. adding a Pricing or Signup Flow section later).

---

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run the app locally

```bash
npm run dev
```

The development server will start and typically be available at:

```bash
http://localhost:5173
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

---

## Available Scripts

```bash
npm run dev      # start Vite dev server
npm run build    # create production build
npm run preview  # preview built app locally
npm run lint     # run ESLint checks
```

---

## Deployment

This project is set up for deployment on **Vercel**.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Deploy — Vercel will auto-detect the Vite configuration.

---

## Task Context

This project was built in response to TechLearn Solutions' Round 1 frontend interview task: designing and developing a responsive Placement Sprint landing page in React that stays true to the TechLearn brand while demonstrating original layout, component, and UX decisions. It was evaluated on UI quality, responsiveness, component architecture, code quality, creativity, Git workflow, and deployment.

---

## Notes

This project is designed as a landing page and UI prototype for a learning platform. You can extend it by adding more pages, enrollment flows, pricing sections, or signup forms.

## License

This project is for educational/demo purposes and may be customized as needed for personal or team use.
