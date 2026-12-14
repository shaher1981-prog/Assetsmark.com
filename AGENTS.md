# Project Guide

## Overview

The live site on assetsmark.com is the static one-page AssetsMark website in `site/` (index.html plus images), published directly by `netlify.toml` with no build step. It shows both contact emails: admin@assetsmark.com and shaher.shohdy@outlook.com. The TanStack sources below are no longer published.


APEX Training Impact Simulator is a single-page training and development planning tool. It lets L&D and operations teams vary program inputs and compare projected completion, knowledge gain, workplace transfer, productivity, and return on investment.

## Architecture

- `src/routes/index.tsx` contains the simulator interface, scenario state, projection formulas, chart configuration, and recommendation logic.
- `src/routes/__root.tsx` defines the document shell and page metadata.
- `src/styles.css` contains the complete visual system and responsive layouts.
- `public/apex-campus.png` is the supplied Apex campus reference used in the program brief.
- `src/router.tsx` initializes TanStack Router from the generated route tree.
- `netlify.toml` configures the TanStack Start deployment on Netlify.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Chart.js through `react-chartjs-2`
- Tailwind CSS 4 tooling with project-specific CSS
- Lucide React icons

## Conventions

- Use PascalCase for components and camelCase for functions, variables, and state.
- Keep simulation formulas in pure functions so changes remain easy to audit.
- Use CSS variables from `src/styles.css` for color and system-wide visual values.
- Preserve native semantic controls and accessible labels for all interactive inputs.
- Keep the simulator client-side unless a feature explicitly needs persistence or server data.

## Non-Obvious Decisions

- Results are directional planning estimates, not causal claims; interface copy must preserve that distinction.
- Presets are plain scenario objects and all manual changes switch the interface to a custom state.
- The chart models a 12-week horizon and reacts immediately to the current inputs.
- The supplied image is intentionally presented as contextual reference rather than the primary interface aesthetic.

## Local Development

Install dependencies with `pnpm install`, then run `pnpm dev`. The production build command is `pnpm build`.
