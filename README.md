# APEX Training Impact Simulator

An interactive scientific dashboard for exploring how training program design choices may affect completion, learning gain, workplace transfer, productivity, and financial return.

## Features

- Live training program controls for budget, cohort, duration, hours, support, practice, and delivery mix
- Balanced, intensive, and lean scenario presets
- Twelve-week retention and workplace-transfer projection
- Dynamic completion, productivity, confidence, and ROI indicators
- Transfer-risk diagnostics and context-aware recommendations
- Responsive layout for desktop, tablet, and mobile

## Technology

The site uses TanStack Start, React 19, TypeScript, Chart.js, Lucide icons, Tailwind CSS tooling, and custom CSS. It is configured for deployment on Netlify.

## Run Locally

```bash
pnpm install
pnpm dev
```

The development server runs on the port configured by the TanStack Start template. For Netlify platform emulation, use Netlify Dev.

## Production

```bash
pnpm build
```

Simulation results are directional estimates intended for scenario comparison. They should be validated against observed performance, participant feedback, operational context, and a credible baseline.
