# GitHub Pages Portfolio Design

## Overview

This document defines the updated design for a static personal portfolio website hosted on GitHub Pages using Jekyll. The site should feel modern, elegant, visually striking, and maintainable, with a cinematic glass-driven interface that remains responsive and practical.

The website will be written in English and initially use well-written placeholder content. It will include a stronger hero with image composition, enhanced glass effects, icon-rich technologies and tools sections, richer project cards with image areas and dual actions, and an upgraded contact panel with copy-email interaction.

## Goals

- Create a static website fully compatible with GitHub Pages.
- Use Jekyll in a simple, maintainable structure.
- Present a modern dark visual identity with a cinematic liquid-glass aesthetic inspired by premium system UI.
- Keep the site lightweight, responsive, and easy to update.
- Prepare the content model for future addition of real repositories and projects.
- Introduce stronger visual hierarchy with richer typography, iconography, and section-level design elements.

## Non-Goals

- No CMS or custom backend.
- No complex JavaScript framework.
- No animation-heavy experience that compromises performance.
- No dynamic project fetching from GitHub in this first version.
- No backend contact processing in this version.

## Audience And Use Case

The site is a personal profile page for professional presentation. It should work as a concise introduction for recruiters, collaborators, and visitors who want to quickly understand the profile, technical background, tools, and ways to get in touch.

## Technical Direction

### Platform

- Jekyll site configured for GitHub Pages.
- Static assets only: HTML, Liquid, CSS, and minimal JavaScript.
- No unsupported plugins or custom build requirements.

### Proposed Structure

- `_config.yml` for site configuration and GitHub Pages settings.
- `index.html` as the single-page entry point.
- `_layouts/default.html` for the global page shell.
- `_includes/` for reusable pieces such as header, footer, and section fragments.
- `_data/technologies.yml` for grouped technology items.
- `_data/tools.yml` for tools and workflow items.
- `_data/projects.yml` for temporary project cards and future real entries.
- `_data/contact.yml` for contact links and resume metadata.
- `_data/project_details.yml` for single detail-page content mapping.
- `assets/css/` for global styling.
- `assets/js/` for small progressive enhancements such as reveal effects.
- `assets/images/hero/` for hero visual assets.
- `assets/images/projects/` for project preview assets.
- `project-details.html` for the single reusable project details page.

### Content Model

Content that will likely change over time should live in `_data/` files rather than being hardcoded into templates. This includes technologies, tools, projects, contact links, resume metadata, and project detail content. That keeps the design stable while allowing later updates with small content edits.

## Visual Direction

### Visual Thesis

A dark, elegant cinematic portfolio with premium liquid-glass surfaces, layered depth, image-led hero composition, richer typography, and restrained but noticeable motion.

### Design Principles

- Brand and name are the most prominent elements in the first screen.
- The first viewport should feel like a polished poster, not a dashboard.
- Use glass surfaces with hierarchy: soft, strong, and frost variants for different interaction levels.
- Prefer spacing, contrast, type scale, and layering over decorative UI clutter.
- Keep copy concise and readable.
- Preserve strong contrast and accessibility despite translucent effects.
- Ensure each major section has one dominant visual anchor.

### Color And Surface Strategy

- Deep dark background with tonal variation rather than flat black.
- Primary luminous accent in the blue family.
- Secondary accent fixed to `#99C49A` for vivid contrast across actions and icon highlights.
- Glass effects built from translucent dark surfaces, multi-layer blur/saturation, fine borders, inner highlights, and soft specular glow.
- Hover states should sharpen highlights and lift depth without becoming flashy.

### Typography

- Use a display typeface for hero/headings and a readable body typeface for paragraphs.
- Type hierarchy should be strong and spacious, with the name and hero title carrying most of the visual weight.
- Supporting paragraphs should stay narrow for comfortable reading.
- Allow a lightweight utility style for labels/metadata to reinforce technical personality.

### Motion

Motion should remain minimal and purposeful:

- Hero entrance sequence for text and actions.
- Scroll-based reveal or fade-up for major sections.
- Refined hover transitions for links, buttons, icons, and project cards.
- Subtle parallax-like depth behavior for hero visual layers.

Motion must remain smooth on mobile and must not depend on large libraries.

## Information Architecture

The site will be a single-page portfolio with anchored navigation.

### 1. Hero

Purpose: establish identity immediately.

Content:

- Name as the dominant text.
- Short role or positioning statement.
- One short supporting paragraph in English.
- Primary actions: contact, GitHub, download resume.
- Hero visual stage with local image assets and layered floating glass elements.

Behavior:

- Occupies the strongest visual space on the page.
- Uses cinematic mixed composition: image-led panel plus floating glass chips.
- Remains readable and balanced on both desktop and mobile.
- On mobile, visual stage should stack gracefully while preserving impact.

### 2. About

Purpose: present a concise and human summary.

Content:

- Placeholder copy that sounds professional, adaptable, and technically grounded.
- Framed as a short introduction rather than a long biography.

Behavior:

- Editorial section with strong readability.
- Should visually contrast with the hero while staying within the same design language.

### 3. Technologies

Purpose: show technical breadth in a readable format.

Content:

- Grouped stack areas such as Linux, Web, backend, frontend, scripting, and related technical domains.
- Each group includes representative iconography.

Behavior:

- Organized in clear groups with icon-led headers instead of a badge cloud.
- Includes subtle hover elevation and highlight effects.
- Should scan quickly and feel curated.

### 4. Tools

Purpose: show the practical tooling used in day-to-day work.

Content:

- Items such as Git, Docker, terminal workflow, editors, and other relevant tools.
- Each group includes iconography aligned to the site palette.

Behavior:

- Separate from technologies to keep the profile structured.
- Presented in a clean, compact layout with visual emphasis through icon and panel states.

### 5. Projects

Purpose: prepare for future real portfolio entries.

Content:

- Structure ready to support real repositories later.
- Two or three temporary example projects for the initial version.
- Each entry includes image area, title, short description, stack, and dual actions.
- Dual actions:
  - `Read more` linking to the single reusable details page.
  - `Repository on GitHub` linking to the repository.

Behavior:

- Cards are acceptable here because each card represents a distinct content item.
- Visual treatment should still avoid generic SaaS dashboard styling.
- The section should make it obvious that this area can grow over time.
- Project cards should include stronger button emphasis and image-first hierarchy.
- `Read more` should pass project identity (query or slug) to a single detail page (`project-details.html`).

### 5.1 Project Details Page (Single Reusable)

Purpose: provide a deeper explanation for each project without creating one file per project.

Content:

- Single page template that renders details based on project id/slug.
- Main image, summary, stack, technical highlights, and outbound links.

Behavior:

- Works as a reusable destination from all `Read more` buttons.
- Uses local data source and lightweight JavaScript to select project content.
- Preserves GitHub Pages static compatibility.

### 6. Contact

Purpose: make contacting the profile owner straightforward.

Content:

- Static-friendly contact form.
- Direct contact links for email, GitHub, and LinkedIn.
- Resume download button.
- Explicit title inside contact links panel (`Contact`).
- Email action as click-to-copy with visual feedback.
- Iconography for contact actions aligned to palette.

Behavior:

- Contact form UX should be complete even though the site is static.
- The form implementation should allow one of these future behaviors without redesign:
  - `mailto:` fallback
  - external form service integration such as Formspree or Getform
- Copy-email interaction should have graceful fallback if clipboard API is unavailable.

## Navigation

- Minimal top navigation with anchor links to the main sections.
- Navigation should become sticky once the page scrolls past the main hero area.
- Mobile navigation should stay simple and lightweight.

## Responsive Behavior

- The design must work cleanly on mobile, tablet, and desktop.
- Hero content should stack naturally on small screens.
- Spacing and typography should scale smoothly.
- Glass effects must remain readable and not cause low-contrast text.
- Project cards should preserve image ratio and button readability on small screens.
- Icon-rich blocks should not collapse into clutter on mobile.

## Accessibility Requirements

- Strong text contrast across dark and translucent surfaces.
- Keyboard-accessible navigation and buttons.
- Clear focus styles.
- Semantic heading structure.
- Form labels and accessible link text.
- Motion should remain subtle enough to avoid distraction.
- Copy-email control should announce success state clearly.

## Content Strategy

- All UI copy is in English.
- Use well-written placeholder text in the first version.
- Placeholder projects should feel believable and aligned with the profile tone.
- The wording should avoid generic marketing language and stay closer to technical portfolio language.
- Project details copy should explain purpose, stack, and implementation intent.

## Jekyll Configuration Expectations

- Configure site title, description, and base URL appropriately for GitHub Pages.
- Preserve the existing `CNAME` for the custom domain.
- Keep configuration simple and compatible with the default GitHub Pages build pipeline.

## Implementation Notes

- Favor a minimal file structure over premature abstraction.
- Keep reusable components limited to clear layout boundaries.
- Use plain CSS unless the existing repo later introduces a compelling reason for preprocessing.
- Use small JavaScript only where CSS alone is insufficient.
- Icon strategy should use CDN-delivered icon library for fast integration.
- Image strategy should prioritize local assets under `assets/images/`.

## Verification Expectations

Before considering implementation complete, verify:

- Jekyll site builds locally.
- The generated site is compatible with GitHub Pages assumptions.
- Main sections render correctly on desktop and mobile widths.
- Contact actions and placeholder links are wired correctly.
- Resume button points to the expected static file path.
- Copy-email works with success feedback and fallback behavior.
- `Read more` routes to the single details page and loads the expected project content.

## Open Decisions Resolved

- Website language: English.
- Visual style: dark elegant cinematic glass treatment.
- Content type: well-written placeholder copy.
- Contact section: static-friendly form plus email, GitHub, LinkedIn, and resume download.
- Projects section: future-ready structure with temporary example entries plus image areas.
- Hero style: mixed composition (main image plus floating glass elements).
- Icon strategy: CDN-delivered icon library.
- Project details strategy: single reusable details page.
- Secondary accent color: `#99C49A`.
- Image source strategy: local assets in repository.

## Summary

The site will be a single-page Jekyll portfolio optimized for GitHub Pages, with a cinematic dark interface, premium liquid-glass styling, richer typography, icon-enhanced sections, and a data-driven structure that supports future growth. It will prioritize first impression, clarity, maintainability, and a polished professional presentation.
