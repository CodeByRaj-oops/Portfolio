# Raj Anand — Portfolio

A modern, dark-themed portfolio built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## Stack

- **Next.js 14** — App Router, TypeScript
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Minimal, purposeful animations
- **Lucide React** — Icon set

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect this repo to [vercel.com](https://vercel.com) for automatic deployments on push.

## Customization

1. **Update contact links** — Replace placeholder GitHub/LinkedIn/email in:
   - `components/sections/Hero.tsx`
   - `components/sections/Contact.tsx`

2. **Add project live demo links** — Update `live` fields in `components/sections/Projects.tsx`

3. **Add your photo (optional)** — Place in `/public/` and reference in `About.tsx`

## Structure

```
app/
  layout.tsx       # Root layout, fonts, metadata
  page.tsx         # Page assembles all sections
  globals.css      # Global styles, custom utilities

components/
  Nav.tsx          # Fixed navigation with mobile menu
  Footer.tsx       # Simple footer
  sections/
    Hero.tsx       # Name, typed role, value prop, CTAs
    About.tsx      # Honest bio + fact cards
    Projects.tsx   # Projects with Tax AI featured case study
    Skills.tsx     # Skill bars grouped by category
    Achievements.tsx  # Awards + certifications
    Contact.tsx    # Contact links + hire CTA
```
