# AGENTS.md

## Project Overview

This project is a static business website for **NV Mont**, a company specializing in PVC joinery, fences, gates, railings, canopies, and steel structures.

- Framework: Astro
- Language: TypeScript
- Styling: Vanilla CSS
- Rendering: Static site generation (SSG)
- Primary language: Serbian (Latin script)
- Target market: Serbia

The website should be modern, professional, responsive, accessible, and optimized for performance and SEO.

## Architecture

- Use Astro components (`.astro`) as the primary UI building blocks.
- Use TypeScript for application data, shared types, and configuration.
- Keep the website static. Do not introduce a backend or unnecessary client-side JavaScript.
- Do not introduce React or other UI frameworks unless explicitly requested.
- Prefer Astro's built-in features over additional dependencies.
- Use semantic HTML wherever possible.
- Keep components focused on a clear responsibility.
- Avoid unnecessary abstractions and premature component extraction.
- Prefer simple, maintainable solutions over complex implementations.

## Project Structure

Follow the existing project structure:

```text
src/
├── assets/
│   ├── logo/
│   └── projects/
├── components/
│   ├── layout/
│   ├── ui/
│   ├── home/
│   └── services/
├── data/
├── layouts/
├── pages/
│   ├── index.astro
│   ├── galerija.astro
│   ├── o-nama.astro
│   ├── kontakt.astro
│   └── usluge/
│       └── [slug].astro
└── styles/
    └── global.css
```

Folder responsibilities:

- `assets/`: Images, logos, and other static assets imported by components.
- `components/layout/`: Shared layout components such as Header and Footer.
- `components/ui/`: Reusable, generic UI components.
- `components/home/`: Components specific to the homepage.
- `components/services/`: Components specific to service pages.
- `data/`: Structured content, navigation data, and shared configuration.
- `layouts/`: Shared page layouts.
- `pages/`: Astro pages and routes.
- `styles/`: Global styles, design tokens, and shared CSS.

Keep the existing structure unless there is a clear reason to change it.

## Styling Conventions

- Use vanilla CSS. Do not introduce Tailwind or CSS frameworks unless explicitly requested.
- Use CSS custom properties defined in `src/styles/global.css` for shared design tokens.
- Global styles belong in `global.css`.
- Component-specific styles should be kept in separate CSS files next to their respective components when appropriate.
- Import component-specific CSS directly into the corresponding Astro component.
- Keep component styles scoped by using the component's root class as a selector prefix when importing standalone CSS files.
- Avoid duplicating CSS selectors and declarations.
- Keep one primary CSS rule block per selector. Place responsive overrides inside appropriate media queries.
- Use mobile-first or clearly organized responsive styles.
- Avoid inline styles unless there is a specific reason.
- Respect `prefers-reduced-motion` for animations and transitions.

## Design Guidelines

- Follow the approved NV Mont visual direction and existing design.
- Use the existing brand colors and design tokens instead of introducing arbitrary colors.
- Maintain visual consistency across all pages and components.
- Prefer subtle, purposeful animations and transitions.
- Avoid unnecessary visual effects, excessive gradients, and decorative elements.
- Ensure sufficient contrast and readable typography.
- Design for desktop, tablet, and mobile screen sizes.
- Do not change the approved visual design unless explicitly requested.

## Astro Guidelines

- Use `.astro` components for static UI.
- Use Astro props and TypeScript interfaces for component inputs.
- Use `Astro.url.pathname` when route-aware behavior is needed.
- Use `getStaticPaths()` for dynamic routes that should be generated at build time.
- Prefer importing local images from `src/assets/` and using `astro:assets` for image optimization.
- Use descriptive page titles and meta descriptions.
- Keep page-specific metadata configurable through shared layouts where appropriate.
- Avoid adding client-side scripts when native HTML and CSS can achieve the desired behavior.
- When client-side JavaScript is necessary, keep it minimal and isolated.

## Navigation and Data

- Keep shared navigation data in `src/data/navigation.ts`.
- Avoid duplicating navigation links between desktop and mobile navigation.
- Use structured TypeScript data for repeated content when appropriate.
- Keep content separate from presentation when it improves maintainability.
- Do not introduce a CMS or content collection system unless the project requirements justify it.

## Accessibility

- Use semantic HTML elements (`header`, `nav`, `main`, `section`, `footer`, etc.).
- Provide meaningful `alt` text for informative images.
- Use empty alt text for purely decorative images.
- Ensure interactive elements are keyboard accessible.
- Use appropriate ARIA attributes when native HTML semantics are insufficient.
- Maintain visible focus states.
- Use utility classes such as `.sr-only` when content should be available to assistive technologies but visually hidden.

## Performance and SEO

- Prioritize fast loading and minimal JavaScript.
- Optimize images and avoid unnecessarily large assets.
- Use appropriate image dimensions and responsive image handling.
- Avoid layout shifts where possible.
- Use descriptive URLs and meaningful heading hierarchies.
- Add relevant metadata to every page.
- Use descriptive link text instead of generic labels where appropriate.

## Development Workflow

- Make changes incrementally.
- Before implementing larger architectural changes, explain the proposed approach and its trade-offs.
- Do not modify unrelated files or refactor unrelated code as part of a task.
- Do not add dependencies without a clear technical reason.
- Preserve existing functionality when refactoring.
- Verify responsive behavior when changing shared layout components or styles.
- Run `npm run build` after completing significant changes.
- Resolve build errors before considering a task complete.
- Do not claim that a change has been tested unless it has actually been tested.

## Development

When starting the dev server, use background mode:

```bash
astro dev --background
```

Manage the background server with:

```bash
astro dev stop
astro dev status
astro dev logs
```

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
