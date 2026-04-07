# Fix Turbopack panic on Windows

This project was adjusted to avoid the current Turbopack instability on Windows.

## Changes made
- Switched `npm run dev` to `next dev --webpack`
- Switched `npm run build` to `next build --webpack`
- Removed cached `.next/` from the delivered project
- Removed `pnpm-lock.yaml` to avoid mixed package-manager state
- Added `npm run clean`

## Recommended commands
```bash
npm install
npm run clean
npm run dev
```

## Why
Next.js 16 uses Turbopack by default. On Windows there are active reports of internal Turbopack panics and cache-related crashes. Using `--webpack` is the stable workaround until the upstream issue is resolved.
