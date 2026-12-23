# Portfolio Docs Index

This repository contains the code for Jeffery Yu's personal portfolio site.

Use this short index instead of the older generated summaries.

## Primary Docs

- [README.md](README.md) - current project overview and setup

## Current Source Layout

- `app/` - Next.js app shell, metadata, page composition, global styles
- `components/` - portfolio sections and reusable UI
- `lib/data.ts` - project, experience, education, and about content
- `public/` - public assets such as the link-preview image and `robots.txt`

## Current Stack

- `Next.js 16`
- `TypeScript`
- `Tailwind CSS`
- `Framer Motion`
- `next/font`
- static export for GitHub Pages

## Current Site Shape

The live page includes:

1. `Navbar`
2. `Hero`
3. `About`
4. `Experience`
5. `Selected Work`
6. `Education`
7. `Let's connect`

Current content totals:

- `1` project
- `4` experience entries
- `2` education entries

## Maintenance Notes

- Keep [README.md](README.md) aligned with the live site when sections or stack change.
- Prefer editing [lib/data.ts](lib/data.ts) for most content updates.
- Treat the old generated summary files as archive material unless they are explicitly refreshed.
