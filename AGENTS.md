<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio project instructions

This repository is a personal portfolio built with Next.js 16.3.1, React 19, TypeScript, Tailwind CSS v4/PostCSS, and Lucide React. Preserve the existing dark visual direction and use the design references in `colors.txt`, `typography.txt`, and `spacing.txt` as the source of truth for visual decisions.

## Working process

1. Inspect the relevant route, component, styles, assets, `package.json`, and nearby instructions before editing. Reuse existing components and tokens before introducing new abstractions.
2. Before writing Next.js code, read the relevant version-matched guide under `node_modules/next/dist/docs/`. At minimum, consult the App Router guides for project structure, layouts/pages, server and client components, images, fonts, metadata, and accessibility when the change touches those areas.
3. Keep changes scoped to the requested feature. Preserve user-authored work, existing copy, image choices, and visual hierarchy unless the task explicitly asks for a redesign.
4. After implementation, run the project checks from `package.json` that apply to the change. At minimum, run `npm run lint`; for route, layout, metadata, styling, or build-sensitive changes, also run `npm run build`.
5. Treat a task as complete only when the changed route works at desktop and mobile widths, lint passes, the production build passes when applicable, and no images, links, keyboard interactions, or console errors are left broken.

## Next.js architecture

- Use the App Router conventions already present in `app/`: `page.tsx` for routes, `layout.tsx` for shared shells, and colocated components for route-specific UI. Add `loading.tsx`, `error.tsx`, or `not-found.tsx` when a route needs those states.
- Keep components Server Components by default. Add `"use client"` only for browser-only APIs, event handlers, state, effects, or interactive animation. Keep the client boundary as small as possible and pass serializable data into it.
- Prefer semantic HTML and normal links. Use `next/link` for internal navigation and `next/image` for content images. Use direct `<img>` only when an intentional exception is documented.
- Do not add API routes, fetching, a database, or external state management for static portfolio content unless the requirement genuinely needs it. Keep project data in typed local structures when that is sufficient.
- Use stable, meaningful component names and props. Avoid giant page components; split repeated sections such as navigation, project cards, buttons, and case-study sections into focused components.
- Keep route-specific implementation near its route. Use shared components only when the UI or behavior is genuinely reused.

## Portfolio UX and visual quality

- The portfolio should communicate who the designer is, what they do, selected work, outcomes, and how to contact them within a few seconds. Prioritize clear hierarchy over decorative effects.
- Follow the established tokens: dark background `#191919`, light headings, muted body text, orange highlight `#df3d00`, subtle borders, and the spacing scale in `spacing.txt`. Add a token before adding a one-off value that will be reused.
- Make layouts responsive from the narrowest practical viewport upward. Avoid fixed widths, clipped content, horizontal page overflow, hover-only information, and absolute positioning that breaks when text wraps.
- Keep motion purposeful and subtle. Respect `prefers-reduced-motion`; never make essential content or navigation depend on animation.
- Use real project imagery and preserve its intended aspect ratio. Give project cards and case studies a clear title, role/context, and outcome where available.

## Images, fonts, and performance

- Use `next/image` with accurate `alt`, dimensions or `fill` plus a positioned parent, and an appropriate `sizes` value. Set `priority` only for the above-the-fold hero image or another image proven to be critical.
- Keep large source assets optimized and avoid loading an image larger than the rendered layout requires. Do not use remote image hosts without configuring them in `next.config.ts` and confirming the need.
- Use `next/font` for Google or local fonts so font loading is optimized. Match the typography documented in `typography.txt`; avoid introducing a second font system without a design reason.
- Keep the initial page light: prefer CSS and server-rendered markup over client-side JavaScript, large animation libraries, or unnecessary dependencies. Measure before adding performance complexity.

## Accessibility and SEO

- Use one descriptive `h1` per page and a logical heading order. Use landmarks such as `header`, `nav`, `main`, and `footer` where appropriate.
- Every meaningful image needs useful alt text; decorative images should use empty alt text. Icon-only controls need an accessible label. Ensure all interactions work with keyboard focus and have visible focus states.
- Maintain readable contrast, respect reduced motion, keep targets comfortably tappable, and never communicate meaning through color alone.
- Give every public route unique, accurate metadata with `title` and `description`. Add canonical metadata, Open Graph/Twitter images, `robots`, and `sitemap` when the site is ready for indexing. Keep metadata exports in Server Components as required by Next.js.
- Use descriptive link text and meaningful URLs for projects. Verify that social previews, favicon, page title, and description represent the portfolio rather than placeholder content.

## Content and safety

- Treat portfolio copy and project claims as user-owned content. Do not invent clients, metrics, testimonials, awards, dates, or outcomes. If information is missing, use neutral wording or leave a clearly scoped placeholder for the user.
- Never commit secrets or private contact data. Read environment variables through server-side code only when needed and keep local env files untracked.
- Avoid unnecessary tracking, third-party embeds, or external requests; explain the user-visible reason before adding them.

## Change handoff

When handing off work, summarize what changed, name any assumptions or placeholders, report the checks run and their results, and call out any remaining limitation that requires user input.
