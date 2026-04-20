# Contributing

Thanks for contributing.

This repository is a Storybook system starter. Contributions should improve component clarity, reliability, and cross-team usability.

## Contribution Scope

Good contributions include:

- New components and stories following taxonomy rules
- Story quality improvements (states, docs, interactions)
- Accessibility and keyboard behavior fixes
- Storybook tooling improvements (globals, decorators, verification)
- Documentation improvements in `README.md` and `docs/`

## Before You Start

Read:

- `README.md`
- `STORY-AUTHORING.md`
- `.storybook/preview.ts`
- `.storybook/main.ts`

## Workflow

1. Align on atomic level (`Atom`, `Molecule`, `Organism`, etc.) before coding.
2. Create/update component and stories.
3. Add/update docs text for behavior, boundaries, and usage.
4. Run required checks.
5. Submit PR with clear summary and review notes.

## Required Checks

Run these before opening a PR:

```bash
npm run storybook:verify-tags
npx tsc --noEmit
npm run lint
```

## Story Definition of Done

For each new story file:

- Correct taxonomy path in `meta.title`
- Stable `meta.id` for long-lived components
- `Playground` story
- Core states represented
- At least one interaction (`play`) test
- Useful controls with sensible categories
- Clear `docs.description.component`

For details and examples, see `STORY-AUTHORING.md`.

## Component Classification Review

If classification is ambiguous, use this rule:

- Atom: primitive, minimal composition responsibility
- Molecule: small local composition of atoms
- Organism: section-level composition and orchestration

If a component owns label + input + helper/error relationships, it is usually a molecule, not an atom.

## Globals and Shared Context Changes

When adding/updating toolbar globals:

1. Update types and `globalTypes` in `.storybook/preview.ts`
2. Add/adjust `initialGlobals`
3. Update `decorators` behavior
4. Update stories that should react to the global
5. Document the new global in `README.md` and `STORY-AUTHORING.md`

## Pull Request Expectations

Include in PR description:

- What changed
- Why it changed
- Atomic classification decisions
- New globals (if any)
- Screenshots or short notes on key story states
- Validation steps you ran

## Review Guidance

Reviewers should verify:

- Taxonomy and naming consistency
- Interaction and keyboard behavior
- Accessibility basics (role/name/focus)
- Story clarity for design and PM audiences
- No unnecessary API or visual complexity

## Documentation Policy

Update docs whenever you:

- Introduce a new pattern
- Change taxonomy conventions
- Add or remove toolbar globals
- Change quality gates or authoring expectations

Keep docs and code aligned in the same PR.
