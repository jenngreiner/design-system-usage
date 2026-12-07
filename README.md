# Design System Usage Guide

A one-page guide to [vuetify-design-system](https://github.com/jenngreiner/vuetify-design-system):
alerts, buttons, the color guide (with each color's token, value, CSS variable and WCAG contrast
rating) and project cards, all in the current theme. Change the theme and light/dark mode from
the app bar.

## Setup

You need Node.js 20.19+ or 22.12+ and npm. The design system is installed from a folder next to
this one (`file:../vuetify-design-system`), so clone both into the same parent folder:

```bash
git clone https://github.com/jenngreiner/vuetify-design-system.git
git clone https://github.com/jenngreiner/design-system-usage.git
```

```bash
cd vuetify-design-system && npm install && cd ..
cd design-system-usage && npm install
```

## Run it

```bash
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check with `vue-tsc`, then build to `dist/` |
| `npm run preview` | Serve the `dist/` build locally |

See the design system's README for how `vite.config.ts` and `main.ts` are set up.
