# Fathima Saba K — Full Stack Developer Portfolio

A modern, responsive developer portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Live URL: [https://fathima-shaba.vercel.app](https://fathima-shaba.vercel.app)

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 3 + `next-themes` (Light/Dark mode)
- **Animations**: Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons**: `react-icons`
- **Deployment**: Vercel

---

## Project Structure

```text
src/app/
├── api/
│   └── contact/route.ts         # Contact form POST endpoint (server-side validation + optional Resend)
├── components/
│   ├── AnimatedBackground.tsx   # Canvas particle & line background (visibility + reduced-motion aware)
│   ├── ProjectCarousel.tsx      # 3D-perspective carousel with pointer drag, touch swipe, arrows & dots
│   ├── SectionHeading.tsx       # Reusable section header component
│   └── ThemeToggle.tsx          # Light/Dark mode toggle button
├── constants/
│   └── index.ts                 # Centralized site config, nav items, skills, experience, projects & certs
├── hooks/
│   ├── useActiveSection.ts      # IntersectionObserver + scroll-bounds active section tracker
│   └── useLockBodyScroll.ts     # Locks body scroll when mobile navigation menu is open
├── layouts/
│   ├── Header.tsx               # Sticky responsive navigation bar with mobile drawer
│   └── index.ts
├── providers/
│   └── ThemeProvider.tsx        # ThemeProvider + MotionConfig reducedMotion="user"
├── sections/
│   ├── AboutMe.tsx              # Professional bio & portrait
│   ├── Certifications.tsx       # Certifications & training cards
│   ├── CompanyContributions.tsx # Additional projects carousel
│   ├── Contact.tsx              # Contact links + validated contact form
│   ├── CoverPage.tsx            # Hero section (DEVELOPER heading, arch portrait, floating cards)
│   ├── Experience.tsx           # Education section (University of Calicut)
│   ├── ExperienceSection.tsx    # Featured completed projects carousel
│   ├── Footer.tsx               # Site footer
│   ├── ProfessionalExperience.tsx # Career timeline
│   ├── Skills.tsx               # Categorized technical skills
│   └── index.ts
├── types/
│   └── index.ts                 # Shared TypeScript interfaces
├── globals.css                  # Global styles, smooth scrolling & reduced-motion rules
├── layout.tsx                   # Root layout, SEO metadata, Open Graph & Person JSON-LD
├── page.tsx                     # Home page composition
├── robots.ts                    # Dynamic robots.txt route
└── sitemap.ts                   # Dynamic sitemap.xml route
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Production Build

```bash
# TypeScript type checking
npx tsc --noEmit

# ESLint check
npm run lint

# Production build
npm run build

# Start production server locally
npm run start
```

---

## Environment Variables

No environment variables are required to run the portfolio locally or deploy to Vercel.

Optional environment variable for server-side contact form email delivery:

- `RESEND_API_KEY`: If configured in `.env.local` or Vercel Environment Variables, `/api/contact` sends form submissions directly via the Resend API. When omitted, the form validates inputs on the server and falls back cleanly to a pre-filled `mailto:` action.

> Never commit `.env` or `.env.local` files or expose API keys in client-side code.

---

## Updating Content & Assets

- **Personal Info, Skills, Experience, Projects & Certifications**: Edit `src/app/constants/index.ts`.
- **Profile Photograph**: Replace `public/images/profile-original.jpeg` (rendered unoptimized via Next.js `<Image unoptimized />` to preserve exact JPEG clarity).
- **Resume PDF**: Replace `public/resume.pdf` with your latest ATS-friendly PDF. All **Download Resume** buttons link to `/resume.pdf`.
- **Project Screenshots**: Add images to `public/images/projects/` and reference them in `FEATURED_PROJECTS` or `ADDITIONAL_PROJECTS` inside `src/app/constants/index.ts`.

---

## GitHub & Vercel Deployment

1. Review modified files:
   ```bash
   git status
   ```
2. Commit and push to your GitHub repository (`main` branch):
   ```bash
   git add -A
   git commit -m "chore: refactor portfolio, responsive optimization, and documentation"
   git push origin main
   ```
3. Vercel automatically builds and deploys updates pushed to `main` on the connected project (`https://fathima-shaba.vercel.app`).
