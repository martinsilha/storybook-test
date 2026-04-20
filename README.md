# Storybook System Starter

A Storybook-first Next.js starter for building UI with clear taxonomy, explicit states, strong interaction coverage, and predictable cross-team review.

This project is designed to be reused as a baseline across product teams.

## Primary Docs

- Story authoring standards: [`STORY-AUTHORING.md`](STORY-AUTHORING.md)
- Contribution workflow: [`CONTRIBUTING.md`](CONTRIBUTING.md)

## Quick Start

Install dependencies:

```bash
npm install
```

Run Storybook:

```bash
npm run storybook
```

Build Storybook:

```bash
npm run build-storybook
```

Run app locally (optional):

```bash
npm run dev
```

## Core Conventions (Summary)

- Story taxonomy follows Atomic Design roots in this order:
  - `Introduction`
  - `Foundations`
  - `Atoms`
  - `Molecules`
  - `Organisms`
  - `Templates`
  - `Pages`
  - `Experimental`
- Use stable `meta.id` for long-lived stories.
- Current toolbar globals are `theme`, `locale`, and `motion`.

## Required Validation

Before opening a PR:

```bash
npm run storybook:verify-tags
npx tsc --noEmit
npm run lint
```

## Repository Notes

- Storybook framework: `@storybook/nextjs-vite` (Storybook 10)
- Accessibility checks are enabled globally (`a11y.test = 'error'`)
- Next.js is on v16; consult local docs in `node_modules/next/dist/docs/` before framework-sensitive changes
