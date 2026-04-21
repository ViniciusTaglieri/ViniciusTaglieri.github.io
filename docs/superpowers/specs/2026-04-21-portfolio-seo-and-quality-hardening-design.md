# Portfolio SEO and Quality Hardening Design

## Overview

This document defines a safe hardening pass over the Jekyll portfolio project with three goals: remove internal redundancy, improve technical and on-page SEO, and apply maintainability and accessibility best practices.

The work must preserve the current layout, interaction model, and user-visible feature set. Editorial improvements to copy and metadata are allowed when they improve clarity, search positioning, or consistency.

## Goals

- Improve SEO metadata, page semantics, and crawlability without changing the visual design.
- Remove unnecessary duplication in content structures and client-side logic.
- Strengthen maintainability through clearer data ownership and cleaner template responsibilities.
- Improve accessibility and progressive enhancement where it can be done without altering behavior.
- Keep full GitHub Pages and Jekyll compatibility.

## Non-Goals

- No redesign of the homepage or project details page.
- No changes to existing user-facing functionality.
- No migration away from Jekyll or GitHub Pages.
- No introduction of unsupported plugins, frameworks, or build tooling.
- No conversion of query-string project details into per-project static routes in this pass.

## Constraints

- The current layout, section ordering, styling language, and interactions must remain intact.
- Existing features such as sticky navigation, reveal transitions, copy-email behavior, and project detail rendering must continue to work.
- Changes should be incremental and minimal, favoring small edits over broad refactors.
- The generated `_site/` output is not a source of truth and must not be manually edited.

## Current-State Findings

### SEO Gaps

- `_layouts/default.html` currently provides only a title, description, viewport, and theme color.
- There is no canonical URL, Open Graph metadata, Twitter card metadata, robots guidance, or structured data.
- The document language is set to `en`, which is correct for the current content, but page-level metadata is too generic.
- `project-details.html` relies on JavaScript for content rendering, limiting project-specific SEO value.

### Redundancy Gaps

- `_data/contact.yml` contains both top-level contact entries and a `links` collection with overlapping information.
- Project summary data is split across `_data/projects.yml` and `_data/project_details.yml`; this is acceptable only if each file owns a clearly different concern.
- `assets/js/site.js` includes repeated icon recreation and some logic that can be tightened without changing behavior.

### Content and Semantics Gaps

- Some copy is generic from an SEO perspective and does not fully capitalize on domain-specific search terms.
- Landmarks and headings are broadly acceptable, but page metadata can align more tightly with page purpose.
- External links already include safe `rel` attributes, which should be preserved.

## Proposed Approach

### 1. Global SEO Foundation

Add a stronger metadata foundation in `_layouts/default.html` and `_config.yml`.

This includes:

- Better title construction with sensible fallbacks.
- Canonical URL generation.
- Open Graph metadata.
- Twitter card metadata.
- Robots metadata.
- Optional author/site-name metadata when sourced cleanly from config or data.
- Structured data for the site owner and website when it can be emitted safely from static data.

The implementation must remain static-friendly and compatible with GitHub Pages.

### 2. Page-Level Semantic and Editorial Hardening

Improve `index.html` and `project-details.html` so the current visual structure gains stronger semantic value and better editorial clarity.

This includes:

- Making sure page titles and descriptions are page-appropriate.
- Refining visible copy in `_data/site.yml` and related content files to use more descriptive and discoverable language.
- Preserving current section structure while improving semantic cues where possible.
- Adding any safe metadata hooks needed by the default layout.

Because the project details page is query-based, it will still be weaker for search indexing than static per-project pages. The design accepts this limitation and focuses on making the page technically cleaner rather than changing routing architecture.

### 3. Redundancy Removal and Source-of-Truth Cleanup

Reduce duplicated content definitions where one structure can own the data without changing rendering behavior.

This includes:

- Removing or consolidating duplicate contact data in `_data/contact.yml`.
- Verifying that project summary data and project detail data each serve distinct purposes; if a field is duplicated without need, centralize or derive it from one source.
- Updating templates to read from the cleaned structure with minimal disruption.

The priority is clarity of ownership, not maximizing normalization.

### 4. JavaScript and Maintainability Hardening

Refine `assets/js/site.js` for maintainability while keeping the same UX.

This includes:

- Consolidating repeated icon-refresh logic.
- Keeping guards around optional DOM elements.
- Preserving progressive enhancement behavior for browsers without certain APIs.
- Avoiding any new runtime dependency or architectural rewrite.

### 5. Documentation and Project Hygiene

Update `README.md` so the repository documentation matches the real structure and current maintenance model.

This includes:

- Clarifying source files versus generated output.
- Explaining content ownership in `_data/`.
- Documenting build and local serve commands.
- Reflecting any new SEO-related config conventions if introduced.

## File Responsibilities

- `_config.yml`
  - Owns site-wide identity and default metadata inputs.
- `_layouts/default.html`
  - Owns global document shell and SEO/head metadata emission.
- `index.html`
  - Owns homepage semantic structure and page-level metadata front matter.
- `project-details.html`
  - Owns project details shell and page-level metadata front matter.
- `_data/site.yml`
  - Owns homepage profile and descriptive copy.
- `_data/contact.yml`
  - Owns contact methods and copy labels with no duplicate parallel structure.
- `_data/projects.yml`
  - Owns homepage project-card summary content.
- `_data/project_details.yml`
  - Owns detailed project content required by the reusable detail page.
- `assets/js/site.js`
  - Owns progressive enhancement only.
- `README.md`
  - Owns contributor-facing project documentation.

## Data Flow

1. Site-wide metadata is sourced from `_config.yml` and, when appropriate, `_data/site.yml`.
2. The default layout emits head metadata using page front matter plus site defaults.
3. Homepage sections render from `_data/*` files as they do today.
4. The project details page continues to use static data serialized into `window.PROJECT_DETAILS` and selected by query string.
5. JavaScript remains enhancement-oriented and must not become required for core homepage rendering.

## Error Handling and Edge Cases

- Missing optional metadata fields must degrade gracefully to sensible defaults.
- Missing project ids on `project-details.html` should keep the current fallback behavior.
- Invalid repository URLs must continue to hide the repository action rather than rendering broken links.
- Clipboard failures must continue to fall back to `mailto:`.

## Testing and Verification

Verification should confirm both quality and non-regression.

- Run `bundle exec jekyll build` successfully.
- Confirm no unsupported GitHub Pages features were introduced.
- Review the generated homepage and project details page for unchanged layout and interactions.
- Verify metadata output in generated HTML for title, description, canonical, Open Graph, and structured data.
- Verify contact copy behavior and project-details rendering still work.

## Commit Strategy

Use semantic commits that reflect the construction of the project changes. A reasonable split is:

- `docs:` for the spec document.
- `refactor:` for redundancy removal and maintainability cleanup.
- `seo:` for metadata and discoverability improvements.
- `docs:` for README alignment, if separated.

## Success Criteria

- The site builds cleanly with Jekyll.
- No layout regressions are introduced.
- No user-visible function is removed or changed in behavior.
- Metadata coverage is substantially stronger than the current baseline.
- Redundant content structures are simplified.
- The repository is easier to understand and maintain after the pass.
