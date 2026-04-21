# Portfolio UI/UX Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the Jekyll portfolio so it feels more elegant, visually consistent, and polished while keeping the liquid-glass aesthetic and full GitHub Pages compatibility.

**Architecture:** Keep the implementation concentrated in `index.html`, `_data/site.yml`, `_data/contact.yml`, `assets/css/site.css`, and `assets/js/site.js`. The site remains fully static, driven by Jekyll data files and placeholder visuals from `placehold.co`, with no unsupported plugins or build-time dependencies beyond standard GitHub Pages support.

**Tech Stack:** Jekyll, Liquid, HTML, CSS, JavaScript, Lucide via CDN, `placehold.co`

---

## File Structure

- Modify: `index.html`
  - Rework the `hero`, `about`, `tools`, `projects`, and `contact` sections.
- Modify: `assets/css/site.css`
  - Refine layout, hierarchy, component styling, and responsive behavior.
- Modify: `assets/js/site.js`
  - Improve the email copy interaction and user feedback.
- Modify: `_data/site.yml`
  - Adjust hero and about copy if the new layout needs stronger supporting content.
- Modify: `_data/contact.yml`
  - Add or refine contact labels and helper text if needed for the redesigned section.
- Verify: `_layouts/default.html`
  - Confirm Lucide already supports the `copy` icon with the existing CDN setup.
- Verify: `_config.yml`
  - Keep GitHub Pages compatibility unchanged.

### Task 1: Strengthen the Hero Section

**Files:**
- Modify: `index.html`
- Modify: `assets/css/site.css`
- Optional: `_data/site.yml`

- [ ] Replace the current simple hero composition with a stronger poster-like layout.
- [ ] Use a more dominant `placehold.co` placeholder image as the main visual anchor.
- [ ] Keep the text column narrower and more editorial, with stronger hierarchy between eyebrow, headline, and intro.
- [ ] Add one restrained supporting block in the hero, such as focus areas, availability, or operating principles.
- [ ] Reduce the feeling of decorative floating chips and make overlays feel more intentional.
- [ ] Verify that the hero still stacks cleanly on mobile.

**Expected result:**
- Stronger first impression.
- Better balance between copy and imagery.
- A more premium, less experimental-looking landing section.

### Task 2: Give the About Section Real Emphasis

**Files:**
- Modify: `index.html`
- Modify: `assets/css/site.css`
- Optional: `_data/site.yml`

- [ ] Turn `about` from a plain text block into a more editorial section.
- [ ] Add one clear visual emphasis element, such as a supporting statement, structured side note, or divider treatment.
- [ ] Separate the title and body more clearly through spacing and layout.
- [ ] Make the section contrast with the hero while staying in the same visual system.

**Expected result:**
- The section has its own presence.
- Better page rhythm between the hero and the informational grids.
- The profile reads as more intentional and memorable.

### Task 3: Differentiate the Tools Section

**Files:**
- Modify: `index.html`
- Modify: `assets/css/site.css`

- [ ] Keep the same content value but move `tools` away from looking like a clone of `technologies`.
- [ ] Reframe the section as operational workflow rather than another mirrored grouped grid.
- [ ] Use grouping and presentation that suggests environment, delivery, collaboration, or quality.
- [ ] Preserve readability and the current informative tone.

**Expected result:**
- `Technologies` and `Tools` no longer feel visually redundant.
- The page gains more variety without losing cohesion.
- `Tools` feels more practical and workflow-oriented.

### Task 4: Fix Project Action Hierarchy

**Files:**
- Modify: `index.html`
- Modify: `assets/css/site.css`

- [ ] Reevaluate the hierarchy between `Read more` and `GitHub`.
- [ ] Make one action clearly primary and the other clearly secondary.
- [ ] Improve spacing, icon treatment, hover behavior, and alignment.
- [ ] Avoid both buttons competing equally for attention.
- [ ] Verify button layout still works well on narrow screens.

**Expected result:**
- Clearer project CTAs.
- More polished cards.
- Less visual noise at the bottom of each project block.

### Task 5: Redesign the Contact Section

**Files:**
- Modify: `index.html`
- Modify: `assets/css/site.css`
- Modify: `assets/js/site.js`
- Optional: `_data/contact.yml`

- [ ] Rebuild the section as two balanced areas instead of a weak form-plus-list layout.
- [ ] Create a stronger left column with a concise contact message and supporting context.
- [ ] Improve the right column so email, GitHub, and LinkedIn share a cleaner visual system and alignment.
- [ ] Refine the form fields so they feel integrated with the rest of the page, not raw defaults.
- [ ] Add a dedicated copy-email button next to the email value.
- [ ] Use Lucide's `copy` icon for the new copy action.
- [ ] Improve the JavaScript feedback for the copy interaction while keeping `mailto:` as fallback.

**Expected result:**
- Contact is no longer the weakest section.
- The page closes with a stronger visual and functional impression.
- Copying the email becomes obvious and useful.

### Task 6: Polish the Shared Visual System

**Files:**
- Modify: `assets/css/site.css`

- [ ] Revisit glass surfaces, shadows, blur, and transparency so the system feels more deliberate.
- [ ] Reduce decorative noise where it competes with hierarchy.
- [ ] Improve section contrast and vertical rhythm.
- [ ] Recheck mobile responsiveness across every touched section.
- [ ] Keep the liquid-glass feel elegant instead of overloaded.

**Expected result:**
- A more cohesive page.
- A more mature liquid-glass treatment.
- Better presentation on desktop and mobile.

### Task 7: Verify Build and Behavior

**Files:**
- Verify only: `index.html`, `project-details.html`, `assets/css/site.css`, `assets/js/site.js`

- [ ] Run `bundle exec jekyll build` and confirm the site still builds successfully.
- [ ] Verify no unsupported GitHub Pages features were introduced.
- [ ] Check the updated hero on desktop and mobile widths.
- [ ] Check the visual emphasis in `about`.
- [ ] Check that `tools` is visually distinct from `technologies`.
- [ ] Check the project CTA hierarchy and wrapping behavior.
- [ ] Check the contact layout, alignment, and copy-email interaction.
- [ ] Confirm `project-details.html` still works and was not regressed.

**Verification commands:**
- `bundle exec jekyll build`
- Optional: `bundle exec jekyll serve`

**Acceptance criteria:**
- No new plugins or unsupported build requirements.
- No navigation regressions.
- Stable layout on desktop and mobile.
- Working copy-to-clipboard interaction with fallback.
- Full GitHub Pages compatibility preserved.

## Recommended Execution Order

1. Contact
2. Hero
3. About
4. Projects
5. Tools
6. Shared visual polish
7. Verification

## Implementation Notes

- Continue using `placehold.co` in the hero until final assets exist.
- Do not edit `_site`; only modify source files.
- Keep changing content in `_data` rather than hardcoding text unless the structure clearly requires markup changes.
- Do not add a JavaScript framework, build pipeline, or unsupported Jekyll plugin.
