# Story Authoring Handbook

This document defines how we write, classify, and maintain Storybook stories in this repository.

Use this as the operational standard for engineering, design, and PM collaboration.

## Goals

- Make component behavior and constraints explicit
- Keep stories discoverable for non-engineers
- Preserve long-term URL and taxonomy stability
- Catch regressions via interaction and accessibility checks

## Storybook Information Architecture

Sidebar order is defined in `.storybook/preview.ts` and expects:

1. `Introduction`
2. `Foundations`
3. `Atoms`
4. `Molecules`
5. `Organisms`
6. `Templates`
7. `Pages`
8. `Experimental`

Use `meta.title` to place stories under the correct root.

Examples:

- `Atoms/Forms/Input`
- `Molecules/Forms/InputField`
- `Organisms/Navigation/AppHeader`
- `Pages/Checkout/Payment`

## Stable Story IDs

Use explicit `meta.id` for long-lived components.

Why:

- Stable URLs even if `meta.title` changes
- Less churn in docs links and visual baselines

Example:

```tsx
const meta = {
  id: 'atoms-forms-input',
  title: 'Atoms/Forms/Input',
  component: Input,
} satisfies Meta<typeof Input>;
```

## Atomic Design Classification

Use this rubric pragmatically.

### Atom

Smallest useful primitive.

Characteristics:

- Usually a single element-level abstraction
- No wrapper semantics for neighboring elements
- Minimal contextual assumptions

Examples:

- `Button`
- `Input` (input only)
- `Icon`

Not atom signals:

- Requires label/helper/error wrappers
- Owns multi-part field composition
- Enforces layout semantics beyond the primitive

### Molecule

Small composition of atoms solving one local intent.

Characteristics:

- Composes 2+ atoms
- Owns local semantics between those atoms
- Still reusable across many product contexts

Examples:

- `InputField` (Label + Input + messaging)
- `SearchBox`
- `FormRow`

### Organism

Section-level assembly of molecules and atoms.

Characteristics:

- Handles richer behavior and orchestration
- Maps to a cohesive product section

Examples:

- `Header`
- `FilterPanel`

### Template

Page structure and slot composition with placeholder/mock data.

### Page

Scenario-level representation with realistic data and user states.

## What Makes a Story “Good”

A high-quality story acts as both:

- A sandbox for exploration
- A behavior spec for regressions

Minimum standard per story file:

- Accurate `meta.title` classification
- Stable `meta.id` for long-lived stories
- `Playground`
- Core state coverage (disabled, error, success, etc. where relevant)
- At least one comparison story (`SizeComparison`, `StateComparison`, etc.)
- At least one interaction test (`play`)
- Clear docs description
- Typed Storybook config (`Meta`, `StoryObj`)

## Canonical Story Structure

```tsx
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Component } from './Component';

const meta = {
  id: 'atoms-example-component',
  title: 'Atoms/Example/Component',
  component: Component,
  tags: ['autodocs', 'code-only'],
  parameters: {
    layout: 'centered',
    controls: {
      expanded: true,
      sort: 'requiredFirst',
    },
    docs: {
      description: {
        component: 'Describe what these stories prove about behavior and usage.',
      },
    },
  },
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('button');

    await userEvent.click(control);
    await expect(control).toBeInTheDocument();
  },
};
```

## Controls and ArgTypes

Recommended categories:

- `Content`
- `Appearance`
- `State`
- `Layout`
- `Events`

Guidelines:

- Hide low-signal controls with `control: false`
- Document defaults in `table.defaultValue`
- Keep controls readable for non-engineers

## Interaction Testing Standards

Prioritize tests that commonly regress:

- Keyboard navigation and submission
- Focus visibility/focus order
- Disabled and read-only behavior
- Callback firing semantics
- State transitions after user input

## Accessibility Expectations

`a11y.test = 'error'` is enabled globally.

Authoring expectations:

- Prefer role-based queries in `play` tests
- Include explicit accessible names
- Verify keyboard-only operation
- Verify RTL behavior when relevant (`locale = ar`)

## Toolbar Globals

Current globals (defined in `.storybook/preview.ts`):

- `theme`: `light | dark`
- `locale`: `en-US | ar`
- `motion`: `full | reduced`

Decorator currently sets:

- `document.documentElement.dataset.theme`
- `document.documentElement.lang`
- `document.documentElement.dir`
- `document.documentElement.dataset.motion`

### When to add a global

A value belongs in toolbar globals if it is:

- Cross-cutting across many components
- A review context toggle, not a single-component variant
- Commonly switched during QA/design review

Good candidates:

- `density`
- `motion` (`full` / `reduced`)
- `contrast`
- `timezone`
- `featureFlags`

### How to add a global

1. Add typed union for the new global in `.storybook/preview.ts`
2. Add `globalTypes` toolbar config
3. Add `initialGlobals` default
4. Apply it in `decorators`
5. Add CSS/token behavior for new context
6. Add one or more stories showing impact
7. Update docs (`README.md` and this file)

## Globals vs Args vs Parameters

| Need | Use | Why |
| --- | --- | --- |
| Cross-story environmental context | `globalTypes` | Shared context toggle |
| Component variation | `args` | Represents component API |
| Story-local setup or metadata | `parameters` | Story behavior, not API |
| Canvas wrappers | `decorators` | Composition concern |
| Async setup | `loaders` | Deterministic data setup |

Rule: if the same toggle should apply across many components during review, prefer a global.

## Story Naming Guidance

Story names should encode behavior/state, not internal implementation.

Prefer:

- `Disabled`
- `ValidationError`
- `KeyboardInteraction`
- `SizeComparison`

Avoid:

- `Test1`
- `StateA`
- `VariantX`

## Tags and Lifecycle

Use tags for maturity/lifecycle signals.

Examples:

- `new`
- `beta`
- `deprecated`
- `danger`
- `code-only`

Do not encode lifecycle in `meta.title`.

### Allowed `MetaTag` Type

Use only the following tag values in `meta.tags`:

```ts
type MetaTag =
  | 'autodocs'
  | 'new'
  | 'beta'
  | 'deprecated'
  | 'outdated'
  | 'danger'
  | 'stylish'
  | 'code-only';
```

Enforcement is automated via:

```bash
npm run storybook:verify-tags
```

This check runs automatically before `build-storybook`.

## Future Evolution (Expected)

As the system grows, likely updates include:

- Dedicated `Foundations/*` token stories (color, type, spacing, motion)
- Formal required-story matrix by atomic level
- CI checks for interaction tests and visual regression gates
- ADRs for taxonomy or global-context changes
- Deprecation migration notes for replaced components

## Decision Checklist Before You Publish a New Story File

1. Is the atomic classification correct?
2. Are title path and stable ID aligned with naming conventions?
3. Are core states and edge states represented?
4. Is there at least one interaction test?
5. Does behavior hold under all `theme`, `locale`, and `motion` review contexts?
6. Are controls readable and useful for non-engineers?
7. Have docs descriptions explained intent and boundaries?
