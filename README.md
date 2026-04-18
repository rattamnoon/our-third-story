# Our Third Story

A production-quality anniversary storytelling site built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Zustand, and Bun.

## Overview

This project presents a polished, interactive story experience with smooth animations, scene-based storytelling, and responsive design.

## Features

- React Strict Mode enabled for safer development
- React Compiler enabled for improved rendering performance
- Cached components for better UI responsiveness
- Optimized package imports for `framer-motion` and `zustand`
- Cinematic, scene-by-scene storytelling flow
- Smooth animations powered by Framer Motion
- Countdown-driven gift reveal with scale-up transitions
- Responsive UI that works well on mobile and desktop
- Shared story state for controlling scene progression
- Polished header and narrative presentation

## Screenshots

Add screenshots here to preview the experience:

- `public/screenshots/home.png`
- `public/screenshots/story-scene.png`
- `public/screenshots/gift-reveal.png`

Example markdown usage:

```md
![Home screen](public/screenshots/home.png)
![Story scene](public/screenshots/story-scene.png)
![Gift reveal](public/screenshots/gift-reveal.png)
```

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Bun

## Getting Started

Install dependencies:

```bash
bun install
```

Run the development server:

```bash
bun dev
```

Build for production:

```bash
bun run build
```

Start the production server:

```bash
bun start
```

## Deploy

### Vercel

This app is ready to deploy on Vercel.

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project into Vercel.
3. Keep the default Next.js build settings.
4. Use the App Router / Next.js defaults from `next.config.ts`.
5. Set any required environment variables, if you add them later.
6. Deploy.

### Other platforms

You can also deploy to any platform that supports Next.js and Bun or Node.js, such as Render, Railway, or a custom server.

Typical production steps:

```bash
bun install
bun run build
bun start
```

## Project Structure

- `src/app` — App Router entry points
- `src/components` — UI components and story scenes
- `src/store` — Shared state for the story flow
- `next.config.ts` — Next.js compiler, cache, and import optimization settings

## Credits

Built with love for a special anniversary story experience.

## License

Choose the license that fits your project best.

- If you want it open source, add an `MIT` or `Apache-2.0` license file.
- If you want it private or personal, you can keep it as all rights reserved.

## Notes

This project is designed to deliver a smooth, cinematic anniversary experience with elegant motion and a mobile-friendly layout.

test deploy
