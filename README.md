# ANARA - أنارَ

> Your AI Study Companion | رفيقك الذكي في الدراسة

An AI-powered whiteboard landing page designed for Arabic-speaking students. Built with Next.js, featuring full RTL support and a beautiful desert/starry night theme.

![ANARA](https://img.shields.io/badge/ANARA-Landing%20Page-FFD700?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)

## Live Demo

**https://zeroneroiv.github.io/anara-landing/**

## Features

- **RTL Support** - Full Arabic-first layout with EN/AR toggle
- **Dark/Light Theme** - Starry night (dark) & desert oasis (light) modes
- **Animated Background** - Twinkling stars and floating particles
- **Scroll Animations** - Smooth reveal effects with Framer Motion
- **Static Export** - Deployed on GitHub Pages

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- next-intl (i18n)
- next-themes
- tsparticles

## Getting Started

```bash
# Install dependencies
yarn install

# Run development server
yarn dev

# Build for production
yarn build
```

## Configuration

Update your logo in `src/lib/constants.ts`:

```ts
export const LOGO_URI = "/logo.svg"; // Change this path
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Sand | `#C2B280` | Accents |
| Teal | `#008080` | Secondary |
| Gold | `#FFD700` | Primary |
| Navy | `#000225` | Dark background |
| Sky | `#87ceeb` | Light background |

## License

MIT
