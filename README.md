# Bitscale Dashboard

A modern dashboard interface built with Next.js 14, React, and Tailwind CSS.

## Project Structure

```
fullstack_web/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   └── sections/
│       └── Section1/      # Top Header Bar Section
│           ├── TopHeaderBar.tsx
│           └── components/
│               ├── Logo.tsx
│               ├── ProgressIndicator.tsx
│               ├── BoosterPlanButton.tsx
│               ├── UserProfile.tsx
│               ├── SecondaryActionBar.tsx
│               ├── FindCompaniesButton.tsx
│               ├── FindPeopleButton.tsx
│               └── NewGridButton.tsx
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Sections

### Section 1: Top Header Bar ✅
- Logo component
- Progress indicator
- Booster Plan button
- User profile
- Secondary action bar (Find Companies, Find People, New Grid)

## Technologies

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework

