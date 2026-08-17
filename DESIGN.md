# Astro Rift Games — Design Direction

## Purpose

This document defines the design intent for the Astro Rift Games website.

It is not a rigid visual specification. Its purpose is to give a designer or design agent enough context to make strong visual decisions independently while preserving the identity, goals, and content of Astro Rift Games.

When a visual decision is not explicitly defined here, make the decision using professional web, brand, and game-studio design judgment.

Do not ask the user to choose between typography, spacing, composition, color balance, component styling, visual hierarchy, or similar design details unless the choice would fundamentally change the identity or purpose of Astro Rift Games.

## Studio

Astro Rift Games is an independent game studio.

The website has two equally important goals:

1. Present our original games to players, publishers, partners, and other studios.
2. Present our game-development services to studios, brands, and teams.

The site must clearly feel like the website of a game studio first.

It must not feel like a generic software agency, SaaS company, cyberpunk template, or technology startup.

## Design Goals

The site should feel:

- Indie.
- Professional.
- Clearly related to videogames.
- Modern.
- Distinctive.
- Credible for publishers, clients, studios, and partners.
- Focused on the studio's games and work rather than decorative UI effects.

The visual system should support the content instead of competing with it.

## Existing Identity

The current site uses:

- A dark/space-oriented visual identity.
- Black backgrounds.
- Violet and indigo accents.
- Orbitron typography.
- Particle effects.
- Neon/glow effects.
- Sci-fi styled controls.
- Astro Rift Games logos and isotype.

Treat these as existing brand material, not immutable design rules.

You may reinterpret, simplify, reduce, replace, or remove any of these elements if doing so improves the site's visual hierarchy, usability, professionalism, or identity.

The final result must still feel recognizably connected to Astro Rift Games.

## Design Authority

You have authority to make visual and UX decisions independently.

You may decide:

- Typography and type scale.
- Whether Orbitron should remain the primary typeface, become a display typeface, or be replaced.
- Color balance and supporting colors.
- Layout and grid.
- Spacing system.
- Section composition.
- Navigation design.
- Cards, borders, radius, surfaces, and elevation.
- Image treatment.
- Video presentation.
- Motion and transitions.
- Density.
- CTA hierarchy.
- Responsive behavior.
- Whether decorative particles, glows, gradients, or space motifs should remain.
- How much visual emphasis each section receives.

Do not preserve a weak existing choice simply because it already exists in the codebase.

Preserve product meaning and brand identity, not implementation accidents.

## Core Principle

The games should become the visual protagonists of the website.

Screenshots, logos, trailers, videos, artwork, and real project material should carry more visual weight than decorative effects.

The website itself should frame the work rather than trying to look like a videogame HUD.

## Homepage Structure

The current information architecture is useful and may be evolved:

- Hero
- Games / Projects
- Studio / About
- Services
- Contact
- Footer

You may change visual composition, spacing, ordering, or grouping when it produces a stronger user journey.

Do not remove major business content without a clear reason.

## Hero

The first viewport should make these points understandable within a few seconds:

- This is Astro Rift Games.
- We create videogames.
- We also build games and interactive experiences for clients and partners.
- Visitors can immediately discover our games.

The hero should not rely primarily on abstract particles, gradients, or logo decoration.

Use real studio/game material when it creates a stronger first impression.

Maintain:

- A primary path toward Games.
- A secondary path toward Services.
- Clear Astro Rift Games branding.

Slash 'em Out may be used as the current featured release.

## Games

Games should be one of the strongest sections of the website.

Slash 'em Out is currently the featured/latest release and should have greater visual importance than older or secondary projects.

Project presentation should prioritize:

- Visual identity.
- Gameplay media.
- Genre.
- Core hook.
- Platform.
- Release/status information.
- Relevant CTA.

Avoid reducing every project to a generic card.

When appropriate, use editorial layouts, large media, asymmetry, alternating compositions, or other portfolio patterns that give each game room to breathe.

## Studio

The Studio/About section should explain who Astro Rift Games is without becoming a long corporate biography.

It should communicate:

- Independent studio identity.
- Game-development focus.
- Relevant technical and creative capabilities.
- Ability to collaborate professionally.

Keep it visually quieter than the Games section.

## Services

Services should be clearly distinguishable from the original-games portfolio.

Current service areas include:

- Custom game development.
- Advergames and branded interactive experiences.
- Unity and C# development support.
- Production and outsourcing support.

This section should build trust with potential clients while keeping the overall website centered on videogames.

Avoid generic agency language and generic SaaS visual patterns.

## Contact

Contact should feel like the natural conclusion of the homepage.

It should work for:

- Client inquiries.
- Studio collaboration.
- Publishers.
- Partners.
- Outsourcing opportunities.
- General professional contact.

Prioritize clarity and low friction.

## Navigation

Maintain access to:

- Games.
- Studio.
- Services.
- Contact.
- ES/EN language switching.

The navigation should feel simple and professional.

Avoid unnecessary visual effects that compete with the content.

## Typography

Typography should support both game-studio personality and readability.

Do not use a display or futuristic typeface everywhere simply because it reinforces a game-related aesthetic.

It is acceptable to pair a distinctive display face with a more readable text face.

Prioritize clear hierarchy and comfortable reading.

## Color

The existing violet/indigo identity may remain as an accent.

Do not saturate every component, border, background, CTA, and effect with the accent color.

Use color intentionally to create hierarchy.

Dark design is preferred unless a substantially stronger direction justifies changing it.

## Space Motif

The Astro Rift name provides a natural connection to space.

Space can remain part of the visual identity, but it should be interpreted as brand atmosphere rather than constant decoration.

Prefer subtle, deliberate applications over persistent particle fields or excessive sci-fi effects.

## Motion

Motion should:

- Support hierarchy.
- Add polish.
- Reveal content naturally.
- Provide useful interaction feedback.

Avoid:

- Constant distracting animation.
- Excessive glow animation.
- Motion used only to make the site appear more technically complex.

Respect `prefers-reduced-motion`.

## Responsive Design

Desktop and mobile should both be intentional designs.

Do not treat mobile as only a stacked version of desktop.

Maintain:

- Clear hierarchy.
- Good typography.
- Appropriate spacing.
- Comfortable touch targets.
- Accessible navigation.
- Strong game imagery.

## Accessibility

Preserve or improve:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Color contrast.
- Alternative text.
- Reduced-motion support.
- Usable interactive targets.

Do not remove focus indication for aesthetic reasons.

## Content and Localization

The website supports Spanish and English.

Preserve the existing localization system unless there is a strong technical reason to refactor it.

Do not hardcode translated copy directly into redesigned components when the content already belongs to the localization layer.

Design layouts must tolerate differences in text length between languages.

## Assets

Prefer real assets already present in the repository:

- Astro Rift Games branding.
- Game logos.
- Screenshots.
- Videos.
- Trailers.
- Store badges.
- Existing project artwork.

Do not replace real game material with generic stock imagery or invented game screenshots.

If an asset is insufficient, design around the limitation rather than fabricating misleading material.

## Implementation Context

Current stack:

- React 19.
- Vite.
- Tailwind CSS 4.
- React Icons.
- Existing React component/section architecture.
- Existing ES/EN localization context.

Prefer evolving the current architecture rather than rebuilding the site from scratch without justification.

Keep components maintainable and avoid unnecessary dependencies.

## Avoid

Do not default to:

- Generic startup landing-page design.
- Generic game launcher UI.
- Cyberpunk HUD aesthetics.
- Excessive neon.
- Excessive glow.
- Glassmorphism everywhere.
- Cards for every content block.
- Decorative gradients without purpose.
- Excessive particle effects.
- Over-designed buttons.
- Visual complexity used as a substitute for hierarchy.
- Fake testimonials, fake awards, fake metrics, or invented studio history.

## Decision Rule

When multiple valid visual solutions exist, choose the one that best improves:

1. Clarity.
2. Game-studio identity.
3. Quality of project presentation.
4. Professional credibility.
5. Visual hierarchy.
6. Responsiveness.
7. Accessibility.
8. Maintainability.

Do not ask for approval on ordinary design decisions.

Ask for confirmation only when a decision would materially change:

- Astro Rift Games' brand identity.
- The business positioning of the studio.
- The meaning of existing content.
- Which projects or services are presented.
- A major functional behavior.

## Definition of Done

A redesign is successful when:

- A new visitor immediately understands that Astro Rift Games creates videogames.
- Real games are visually more important than decorative UI effects.
- The site feels distinctive without relying on excessive sci-fi styling.
- Games and services are both easy to discover.
- The design works intentionally on desktop and mobile.
- Spanish and English remain supported.
- Accessibility is preserved or improved.
- Existing brand and project assets are used meaningfully.
- The result feels credible for players, publishers, clients, and other studios.
