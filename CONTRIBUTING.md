# Contributing to UnseenUI

Thank you for considering a contribution to UnseenUI. Contributions that improve component quality, accessibility, documentation, and the developer experience are welcome.

## Before you begin

- Check the existing [README](README.md) and project guidance in [AGENTS.md](AGENTS.md).
- For substantial changes, open an issue first to discuss the approach and avoid duplicated work.
- Keep contributions focused. Avoid unrelated refactoring in feature or bug-fix changes.

## Development setup

UnseenUI requires Node.js 26 or newer and pnpm 12 or newer.

```bash
git clone https://github.com/Achraftic/unseen-ui.git
cd unseen-ui
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the local site.

Use pnpm for package management and project scripts. Do not use npm or yarn to install dependencies.

## What to contribute

You can help by:

- Fixing bugs or improving existing components.
- Adding carefully scoped, reusable blocks.
- Improving accessibility, responsive behavior, and documentation.
- Reporting reproducible issues or suggesting enhancements.

## Adding or updating a component block

Blocks are authored in `content/components/`, which is the source of truth for registry items. When adding a block:

1. Place it in the appropriate category directory and give it a clear, descriptive filename.
2. Include the block's `@title` and `@description` metadata.
3. Keep the block self-contained and use existing project patterns and dependencies where practical.
4. Follow the project design conventions:
   - Use shadcn semantic CSS variables for site UI, such as `bg-card`, `text-foreground`, and `border-border`.
   - Use the shadcn `Button` component rather than raw `<button>` elements.
   - Keep surfaces borderless and avoid drop shadows.
   - Use spacious, responsive layouts and ensure the block works in light and dark themes.
   - Do not add a "Jump to" bar to category pages.
5. Add or update the matching skeleton in the appropriate file under `src/components/skeletons/`, then register it with the skeleton dispatcher.
6. Regenerate the registry and block data after changing any block:

   ```bash
   pnpm run generate:registry
   pnpm run generate:blocks
   ```

If extracting a block from another project, preserve its original design while making it independent of the host theme and proprietary application state. Review the external component guidance in `AGENTS.md` before starting.

## Code and content standards

- Follow the existing folder structure, naming, formatting, and component patterns.
- Prefer focused changes that address the reported problem without changing unrelated behavior.
- Preserve accessibility, keyboard operation, and responsive behavior.
- Use clear, benefit-oriented copy and action-focused labels.
- Avoid em dashes in titles, descriptions, headlines, and captions.
- Do not add dependencies unless they are necessary for the contribution.
- Never include secrets, credentials, or personal data in source files or commits.

## Validation

Run the checks relevant to your change before opening a pull request:

```bash
pnpm tsc --noEmit
pnpm build
```

For changes to `content/components/`, run the registry generators before validation:

```bash
pnpm run generate:registry && pnpm run generate:blocks
```

If a check cannot be run, mention that in the pull request and explain why.

## Pull requests

When your change is ready:

1. Create a focused branch from the current default branch.
2. Make commits with concise messages that describe the change.
3. Open a pull request with a clear summary, the motivation, and any relevant issue links.
4. Include screenshots or a short recording for visual changes when useful.
5. List the validation commands you ran and their results.
6. Call out any behavior changes, limitations, or follow-up work.

Please keep pull requests focused and respond to review feedback constructively. Maintainers may request changes or additional validation before merging.

## Reporting issues

When filing an issue, include the steps to reproduce it, the behavior you expected, what happened instead, and relevant environment details. For visual or responsive issues, screenshots and viewport information are helpful. Do not include secrets or sensitive user data.
