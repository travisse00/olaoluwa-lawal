# Travisse Technologies

A multi-page brand and portfolio website for Travisse Technologies. Built with React, Vite, Tailwind CSS v4, React Router and Motion.

## Getting started

Requirements: Node.js 20.19+ or 22.12+ recommended.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Pages

- `/` — Home
- `/about` — About the studio
- `/services` — Capabilities and process
- `/work` — Project collection with category filters
- `/work/:slug` — Individual project case studies
- `/contact` — Project enquiry form

## Customisation

- Edit project content in `src/data/projects.js`.
- Edit services in `src/data/services.js`.
- Update the TT monogram in `src/components/TTLogo.jsx`.
- Update colours and typography in `src/index.css`.
- Update the contact email in `src/pages/Contact.jsx` and `src/components/layout/Footer.jsx`.

## Important before launch

1. Replace the placeholder contact address `hello@travisse.tech` with an inbox you control.
2. Verify project descriptions, technology stacks, screenshots and live links. The case studies currently describe project direction and foundations; update them to reflect only shipped functionality.
3. Add real project screenshots and social links where appropriate.
4. Add a custom domain and configure hosting redirects so nested React routes work on refresh. Vercel's Vite framework preset handles SPA fallback in typical deployments; confirm the deployed route behaviour.
5. The contact form currently opens the visitor's default email application. It does not send data to a server or store submissions.

## Design notes

The design uses an ivory, charcoal and muted bronze palette, a custom inline TT mark, responsive layouts, motion-based page transitions and scroll reveals. The custom cursor is disabled on touch devices and when reduced motion is requested.
