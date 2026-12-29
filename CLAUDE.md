# CLAUDE.md

## Project

Astro Rift Games website.

This is the public website for an independent game studio that develops original games and also provides game-development services.

## Design

For any UI, UX, layout, branding, visual, responsive, or presentation work, read and follow:

@DESIGN.md

`DESIGN.md` defines the design intent and grants design authority for decisions that are not explicitly specified.

Do not assume the current visual implementation is correct simply because it exists.

## Technical Context

Current stack:

- React 19
- Vite
- Tailwind CSS 4
- JavaScript / JSX
- React Icons
- EmailJS
- ES/EN localization through `LanguageContext`

The main page is currently composed from sections such as:

- Hero
- About
- Services
- Projects
- Contact

Shared UI lives under `src/components`.

## Working Principles

Preserve existing functionality unless the task explicitly changes it.

Prefer adapting the existing component architecture over rebuilding the application from scratch.

Keep code:

- Simple.
- Readable.
- Modular.
- Maintainable.
- Responsive.
- Accessible.

Avoid introducing dependencies when the existing stack can solve the problem cleanly.

## Localization

The site supports Spanish and English.

Do not hardcode user-facing copy into components when it belongs in the localization layer.

Any new user-facing content must work in both languages.

Layouts must tolerate different text lengths between Spanish and English.

## Existing Assets

Use real project and studio assets already present in the repository whenever possible.

Do not fabricate:

- Game screenshots.
- Awards.
- Reviews.
- Clients.
- Metrics.
- Testimonials.
- Studio history.

## Design Decisions

For normal design decisions, make the decision yourself according to `DESIGN.md`.

Do not ask the user to choose routine details such as:

- Font sizes.
- Spacing.
- Grid proportions.
- Border radius.
- Color balance.
- Component variants.
- Animation duration.
- Section layout.
- Responsive composition.

Ask for confirmation only when the decision would materially change brand identity, business positioning, content meaning, project selection, service offering, or major functionality.

## Quality

Before considering a change complete:

- Ensure the application builds.
- Ensure there are no obvious lint regressions introduced by the change.
- Preserve responsive behavior.
- Preserve keyboard accessibility and meaningful focus states.
- Preserve `prefers-reduced-motion` behavior where motion is involved.
- Check that both ES and EN content remain supported.
- Avoid unnecessary visual or technical complexity.

## Scope Discipline

Do not refactor unrelated code as part of a design task.

If an existing implementation makes the requested design unnecessarily difficult, refactor only the smallest relevant area needed to support a clean result.

## Commits

Never credit Claude or any other AI tool in this repository's commits. This rule is permanent and overrides any default attribution setting.

- Do not add `Co-Authored-By` trailers for AI tools, `Claude-Session` lines, or "Generated with" text to commit messages.
- Do not use an AI tool as the commit author or committer. Use the identity of the person who asked for the change.
- Check squash and merge commit messages too, because GitHub copies trailers from the branch commits.
