# Portfolio SEO and Quality Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve the portfolio's SEO, remove redundant content structures, and apply maintainability best practices without changing layout or functionality.

**Architecture:** Keep the work concentrated in existing Jekyll source files. Strengthen metadata generation in the shared layout, refine page-level front matter and content copy, simplify duplicated `_data` structures, and tighten progressive enhancement logic in `assets/js/site.js` without changing rendered UI behavior.

**Tech Stack:** Jekyll, Liquid, HTML, YAML, CSS, JavaScript, GitHub Pages

---

## File Structure

- Modify: `_config.yml`
  - Add site-wide SEO inputs and clean metadata defaults.
- Modify: `_layouts/default.html`
  - Emit stronger head metadata and structured data.
- Modify: `index.html`
  - Add page-specific metadata front matter and semantic hardening.
- Modify: `project-details.html`
  - Add page-specific metadata front matter and safe semantic hardening.
- Modify: `_data/site.yml`
  - Improve editorial copy and add any safe SEO-supporting metadata fields.
- Modify: `_data/contact.yml`
  - Remove duplicate contact definitions and keep one source of truth.
- Modify: `_data/projects.yml`
  - Refine project summaries if needed for homepage SEO clarity.
- Modify: `_data/project_details.yml`
  - Keep detailed project content aligned with the summary layer.
- Modify: `assets/js/site.js`
  - Remove repeated helper logic while preserving behavior.
- Modify: `README.md`
  - Align docs with the real structure and maintenance workflow.

### Task 1: Establish Site-Wide SEO Metadata

**Files:**
- Modify: `_config.yml`
- Modify: `_layouts/default.html`

- [ ] **Step 1: Add failing verification target for metadata output**

Document expected generated head output to verify after implementation:

```text
Expected in built homepage HTML:
- canonical link
- og:title
- og:description
- og:type
- og:url
- twitter:card
- robots
- JSON-LD script
```

- [ ] **Step 2: Run build baseline before changes**

Run: `bundle exec jekyll build`
Expected: PASS and generated files in `_site/`

- [ ] **Step 3: Add minimal site-wide metadata fields**

Add fields in `_config.yml` for title, description, url, locale, author identity, and social preview defaults used by the layout.

```yml
title: Vinicius Taglieri
description: Web developer portfolio focused on Linux-first workflows, maintainable web systems, and practical software delivery.
url: "https://taglieri.me"
baseurl: ""
lang: en
author:
  name: Vinicius Taglieri
  role: Web Developer
```

- [ ] **Step 4: Emit head metadata from the default layout**

Add canonical, Open Graph, Twitter, robots, and JSON-LD using page values with site fallbacks.

```html
<link rel="canonical" href="{{ page.url | absolute_url }}">
<meta property="og:title" content="{{ page.title | default: site.title }}">
<meta property="og:description" content="{{ page.description | default: site.description }}">
<meta property="og:type" content="website">
<meta property="og:url" content="{{ page.url | absolute_url }}">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow">
```

- [ ] **Step 5: Rebuild and verify metadata exists**

Run: `bundle exec jekyll build`
Expected: PASS and generated homepage head contains the expected metadata set.

- [ ] **Step 6: Commit metadata foundation**

```bash
git add _config.yml _layouts/default.html
git commit -m "seo: strengthen global metadata"
```

### Task 2: Harden Page-Level SEO and Semantic Inputs

**Files:**
- Modify: `index.html`
- Modify: `project-details.html`
- Modify: `_data/site.yml`
- Modify: `_data/projects.yml`
- Modify: `_data/project_details.yml`

- [ ] **Step 1: Add page-level front matter values for homepage**

Set an explicit homepage title and description aligned with the portfolio purpose.

```yml
---
layout: default
title: Portfolio
description: Portfolio of Vinicius Taglieri, a web developer focused on Linux workflows, maintainable interfaces, and reliable delivery practices.
---
```

- [ ] **Step 2: Add page-level front matter values for project details**

Keep the details page generic but more descriptive for crawlers and social previews.

```yml
---
layout: default
title: Project Details
description: Detailed project highlights, stack, and repository links from the Vinicius Taglieri portfolio.
---
```

- [ ] **Step 3: Improve editorial copy in `_data/site.yml`**

Use more descriptive language tied to the developer's specialties without changing the visible structure.

```yml
headline: Web Developer
hero_intro: I design and build maintainable web products with clear interface hierarchy, Linux-first delivery workflows, and practical architecture for long-term growth.
```

- [ ] **Step 4: Tighten project summary/detail copy where needed**

Update summary text only if it improves clarity and keyword specificity while preserving the same card/detail layout.

```yml
description: Static-first documentation portal built for clear information architecture, fast navigation, and long-term maintainability.
```

- [ ] **Step 5: Rebuild and verify generated page metadata**

Run: `bundle exec jekyll build`
Expected: PASS and generated `index.html` plus `project-details/index.html` contain page-specific title/description values.

- [ ] **Step 6: Commit page-level SEO refinements**

```bash
git add index.html project-details.html _data/site.yml _data/projects.yml _data/project_details.yml
git commit -m "seo: refine page metadata and portfolio copy"
```

### Task 3: Remove Redundant Data Structures

**Files:**
- Modify: `_data/contact.yml`
- Modify: `index.html`

- [ ] **Step 1: Inspect duplicate contact structures**

Identify overlapping fields between top-level entries and `links` and keep only the structure consumed by the templates.

```yml
email:
  label: Email
  url: vinicius.taglieri@gmail.com
github:
  label: GitHub
  url: https://github.com/ViniciusTaglieri
linkedin:
  label: LinkedIn
  url: https://www.linkedin.com/in/vinicius-m-59aa061b4/
```

- [ ] **Step 2: Remove unused duplicate contact collection**

Delete the unused `links` list if templates do not read from it.

```yml
copy:
  default_label: Copy email
  success_label: Email copied
```

- [ ] **Step 3: Verify template references still resolve correctly**

Run: `bundle exec jekyll build`
Expected: PASS with no Liquid errors and unchanged contact rendering.

- [ ] **Step 4: Commit redundancy cleanup**

```bash
git add _data/contact.yml index.html
git commit -m "refactor: remove duplicated contact data"
```

### Task 4: Tighten Progressive Enhancement Logic

**Files:**
- Modify: `assets/js/site.js`

- [ ] **Step 1: Isolate repeated icon refresh behavior**

Replace repeated inline checks with one small helper.

```js
const refreshIcons = () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
};
```

- [ ] **Step 2: Reuse the helper in copy-email flows**

Preserve the current UX while reducing duplication.

```js
copyEmailButton.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
refreshIcons();
```

- [ ] **Step 3: Rebuild and sanity-check behavior**

Run: `bundle exec jekyll build`
Expected: PASS and no functional change in sticky header, reveal behavior, email copy, or project details rendering.

- [ ] **Step 4: Commit JavaScript cleanup**

```bash
git add assets/js/site.js
git commit -m "refactor: simplify progressive enhancement script"
```

### Task 5: Align Repository Documentation

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Update documentation to match real source structure**

Clarify source-of-truth files, generated output, and editable content ownership.

```md
## Structure

- `_config.yml`: site config and metadata defaults
- `_data/`: editable content for profile, contact, tools, technologies, and projects
- `_layouts/default.html`: shared document shell and SEO metadata
- `index.html`: homepage
- `project-details.html`: shared project details entry
```

- [ ] **Step 2: Add maintenance notes relevant to this pass**

Document that `_site/` is generated output and should not be edited manually.

```md
- `_site/` is generated by Jekyll and should not be edited directly.
```

- [ ] **Step 3: Commit README update**

```bash
git add README.md
git commit -m "docs: refresh project maintenance notes"
```

### Task 6: Final Verification

**Files:**
- Verify only: `_config.yml`, `_layouts/default.html`, `index.html`, `project-details.html`, `_data/site.yml`, `_data/contact.yml`, `_data/projects.yml`, `_data/project_details.yml`, `assets/js/site.js`, `README.md`

- [ ] **Step 1: Run the full build**

Run: `bundle exec jekyll build`
Expected: PASS

- [ ] **Step 2: Verify homepage metadata in generated output**

Run: `rg -n "canonical|og:|twitter:|application/ld\+json|robots" _site/index.html`
Expected: Matches for the new metadata tags.

- [ ] **Step 3: Verify project details page still renders in build output**

Run: `rg -n "data-project-details|PROJECT_DETAILS|Back to projects" _site/project-details/index.html`
Expected: Matches confirming the page shell and serialized data remain present.

- [ ] **Step 4: Verify no unsupported GitHub Pages features were introduced**

Run: `bundle exec github-pages versions`
Expected: Command succeeds in the current environment.

- [ ] **Step 5: Review working tree and commit any remaining intentional changes**

```bash
git status --short
```

- [ ] **Step 6: Create final verification commit if needed**

```bash
git add <remaining-files>
git commit -m "chore: finalize portfolio quality hardening"
```
