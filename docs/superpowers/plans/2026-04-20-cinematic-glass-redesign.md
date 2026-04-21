# Cinematic Glass Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the existing GitHub Pages Jekyll portfolio to a cinematic glass design with richer hero visuals, icon-led sections, stronger project interactions, and improved contact UX.

**Architecture:** Keep the current single-page Jekyll structure and evolve it incrementally: update data files, expand markup, and rework CSS/JS behavior while preserving static hosting compatibility. Add one reusable project details page powered by local data and lightweight client-side selection by id/slug. Use local image assets and CDN icons for visual quality without introducing a framework.

**Tech Stack:** Jekyll, Liquid, HTML, CSS, vanilla JavaScript, CDN-delivered icon library

---

## Planned File Structure

- Modify: `index.html` - richer hero, icon slots, project card image/actions, contact panel updates.
- Modify: `_layouts/default.html` - add icon CDN and updated font stack references.
- Modify: `_data/projects.yml` - add image path, id/slug, action labels.
- Create: `_data/project_details.yml` - detailed content used by single details page.
- Modify: `_data/technologies.yml` - add icon references per group.
- Modify: `_data/tools.yml` - add icon references per group.
- Modify: `_data/contact.yml` - copy-email metadata and icon metadata.
- Create: `project-details.html` - reusable details page for all projects.
- Modify: `assets/css/site.css` - cinematic glass, typography, richer section styles.
- Modify: `assets/js/site.js` - copy-email behavior, project details loader, refined interactions.
- Create: `assets/images/hero/hero-main.jpg` - hero placeholder image.
- Create: `assets/images/projects/project-1.jpg`
- Create: `assets/images/projects/project-2.jpg`
- Create: `assets/images/projects/project-3.jpg`
- Modify: `README.md` - include details page/data and image asset notes.

### Task 1: Add Data Model For Icons, Project Images, And Details

**Files:**
- Modify: `_data/technologies.yml`
- Modify: `_data/tools.yml`
- Modify: `_data/projects.yml`
- Modify: `_data/contact.yml`
- Create: `_data/project_details.yml`

- [ ] **Step 1: Write the failing data references in templates**

Update `index.html` so it references new fields before data exists:

```html
<i data-lucide="{{ group.icon }}" aria-hidden="true"></i>
<img src="{{ project.image | relative_url }}" alt="{{ project.title }} preview">
<a href="{{ '/project-details.html' | relative_url }}?project={{ project.id }}">Read more</a>
<button type="button" data-copy-email>{{ contact.copy_email_label }}</button>
```

This should intentionally create missing-data rendering gaps.

- [ ] **Step 2: Run build to verify expected missing-field behavior**

Run: `bundle exec jekyll build`
Expected: PASS if Jekyll tolerates empty fields, but rendered HTML shows empty icon/image/id-dependent content. If stricter settings fail, observe a Liquid/data warning tied to missing keys.

- [ ] **Step 3: Write the minimal complete data implementation**

Update `_data/technologies.yml` to include icon names:

```yml
- name: Linux And Systems
  icon: cpu
  items:
    - Linux
    - Shell scripting
    - Service orchestration
    - Networking fundamentals

- name: Web Engineering
  icon: globe
  items:
    - HTML
    - CSS
    - JavaScript
    - Accessibility

- name: Software Foundations
  icon: workflow
  items:
    - REST APIs
    - Git workflows
    - CI mindset
    - Documentation-first delivery
```

Update `_data/tools.yml`:

```yml
- name: Core Workflow
  icon: wrench
  items:
    - Git
    - GitHub
    - Terminal
    - VS Code

- name: DevOps And Delivery
  icon: container
  items:
    - Docker
    - GitHub Actions
    - Static deployments

- name: Productivity Stack
  icon: notebook-pen
  items:
    - Markdown
    - Task planning
    - Issue tracking
```

Update `_data/projects.yml`:

```yml
- id: infra-pulse
  title: Infra Pulse
  description: A concept dashboard for tracking service health, deployment events, and operational confidence.
  image: /assets/images/projects/project-1.jpg
  stack:
    - Linux
    - Bash
    - Web UI
  read_more_label: Read more
  repository_label: Repository on GitHub
  repository_url: https://github.com/your-handle/infra-pulse

- id: atlas-docs
  title: Atlas Docs
  description: A static-first documentation portal focused on clear structure, fast navigation, and long-term maintainability.
  image: /assets/images/projects/project-2.jpg
  stack:
    - Jekyll
    - Markdown
    - CSS
  read_more_label: Read more
  repository_label: Repository on GitHub
  repository_url: https://github.com/your-handle/atlas-docs

- id: flow-containers
  title: Flow Containers
  description: A starter toolkit for reproducible local environments and cleaner handoff between development and deployment.
  image: /assets/images/projects/project-3.jpg
  stack:
    - Docker
    - GitHub Actions
    - Shell
  read_more_label: Read more
  repository_label: Repository on GitHub
  repository_url: https://github.com/your-handle/flow-containers
```

Update `_data/contact.yml` with copy metadata and icons:

```yml
email: hello@example.com
copy_email_label: Click to copy email
copied_email_label: Copied!
github:
  label: GitHub
  url: https://github.com/your-handle
  icon: github
linkedin:
  label: LinkedIn
  url: https://linkedin.com/in/your-handle
  icon: linkedin
resume:
  label: Download Resume
  url: /assets/files/resume.pdf
  icon: file-down
form:
  action: mailto:hello@example.com
  method: post
  submit_label: Send Message
links:
  - key: email
    label: Email
    value: hello@example.com
    url: mailto:hello@example.com
    icon: mail
  - key: github
    label: GitHub
    value: github.com/your-handle
    url: https://github.com/your-handle
    icon: github
  - key: linkedin
    label: LinkedIn
    value: linkedin.com/in/your-handle
    url: https://linkedin.com/in/your-handle
    icon: linkedin
```

Create `_data/project_details.yml`:

```yml
- id: infra-pulse
  title: Infra Pulse
  subtitle: Service health and deployment confidence for Linux-first teams.
  image: /assets/images/projects/project-1.jpg
  summary: Infra Pulse is designed to centralize runtime service visibility and make deployment risk easier to reason about.
  highlights:
    - Unified status overview for critical services.
    - Deployment timeline with contextual annotations.
    - Lightweight architecture suitable for static documentation companions.
  stack:
    - Linux
    - Bash
    - Web UI
  repository_url: https://github.com/your-handle/infra-pulse

- id: atlas-docs
  title: Atlas Docs
  subtitle: Structured documentation with fast navigation and long-term clarity.
  image: /assets/images/projects/project-2.jpg
  summary: Atlas Docs focuses on information architecture and sustainable content growth for engineering documentation.
  highlights:
    - Section-first architecture for discoverability.
    - Readability-focused visual system.
    - Workflow optimized for incremental content updates.
  stack:
    - Jekyll
    - Markdown
    - CSS
  repository_url: https://github.com/your-handle/atlas-docs

- id: flow-containers
  title: Flow Containers
  subtitle: Reproducible development environments with practical automation.
  image: /assets/images/projects/project-3.jpg
  summary: Flow Containers standardizes local setup and smooths collaboration between development and delivery flows.
  highlights:
    - Repeatable local environments.
    - Clean handoff path to CI pipelines.
    - Developer-focused command ergonomics.
  stack:
    - Docker
    - GitHub Actions
    - Shell
  repository_url: https://github.com/your-handle/flow-containers
```

- [ ] **Step 4: Run build to verify new content model passes**

Run: `bundle exec jekyll build`
Expected: PASS with icon and project metadata available in rendered templates.

- [ ] **Step 5: Commit the new data model**

```bash
git add _data/technologies.yml _data/tools.yml _data/projects.yml _data/contact.yml _data/project_details.yml
git commit -m "feat: expand portfolio data model for cinematic redesign"
```

### Task 2: Rebuild Hero And Section Markup For Cinematic Composition

**Files:**
- Modify: `index.html`
- Modify: `_layouts/default.html`

- [ ] **Step 1: Write the failing markup for new visual and icon hooks**

Add hero visual structure and icon placeholders in `index.html` before CSS/JS updates:

```html
<section id="hero" class="hero-section reveal" data-reveal>
  <div class="hero-content">...</div>
  <aside class="hero-visual-stage" data-hero-stage>
    <img src="{{ '/assets/images/hero/hero-main.jpg' | relative_url }}" alt="Hero visual" class="hero-main-image">
    <div class="glass-float float-a">...</div>
    <div class="glass-float float-b">...</div>
  </aside>
</section>
```

Update technologies/tools cards to include icon wrappers:

```html
<header class="card-head">
  <span class="icon-wrap"><i data-lucide="{{ group.icon }}" aria-hidden="true"></i></span>
  <h3>{{ group.name }}</h3>
</header>
```

Update project actions with two buttons and image slot:

```html
<figure class="project-media">
  <img src="{{ project.image | relative_url }}" alt="{{ project.title }} preview">
</figure>
<div class="project-actions">
  <a class="button button-secondary" href="{{ '/project-details.html' | relative_url }}?project={{ project.id }}">{{ project.read_more_label }}</a>
  <a class="button button-primary" href="{{ project.repository_url }}" target="_blank" rel="noreferrer">{{ project.repository_label }}</a>
</div>
```

Update contact links panel heading and copy-email button:

```html
<div class="glass-panel contact-links">
  <h3>Contact</h3>
  <button type="button" class="copy-email" data-copy-email data-email="{{ contact.email }}">{{ contact.copy_email_label }}</button>
  ...
</div>
```

- [ ] **Step 2: Run build to verify structure compiles before visual polish**

Run: `bundle exec jekyll build`
Expected: PASS with unpolished but complete semantic structure.

- [ ] **Step 3: Add icon CDN and type stack loading in layout**

Update `_layouts/default.html` head with icon library and revised fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Outfit:wght@500;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest"></script>
```

- [ ] **Step 4: Run build and inspect head output**

Run: `bundle exec jekyll build`
Expected: PASS and `_site/index.html` includes new font and icon script tags.

- [ ] **Step 5: Commit markup and layout updates**

```bash
git add index.html _layouts/default.html
git commit -m "feat: update markup for cinematic hero and richer sections"
```

### Task 3: Implement Cinematic Glass Styling, Typography, And Visual Elements

**Files:**
- Modify: `assets/css/site.css`

- [ ] **Step 1: Write the failing visual expectations with current CSS**

Confirm that current CSS does not satisfy the redesigned hierarchy by checking these classes exist in HTML but are not fully styled yet:

```text
.hero-visual-stage
.hero-main-image
.glass-float
.card-head
.icon-wrap
.project-media
.project-actions
.copy-email
```

- [ ] **Step 2: Run build to verify baseline still passes while visuals are incomplete**

Run: `bundle exec jekyll build`
Expected: PASS.

- [ ] **Step 3: Write the minimal final cinematic visual system**

Replace and/or extend `assets/css/site.css` to include:

```css
:root {
  --accent-primary: #88a9ff;
  --accent-secondary: #99c49a;
  --glass-bg: rgba(20, 29, 45, 0.5);
  --glass-border: rgba(255, 255, 255, 0.22);
  --glass-inner: rgba(255, 255, 255, 0.18);
  --display-font: "Outfit", "DM Sans", sans-serif;
  --body-font: "DM Sans", "Segoe UI", sans-serif;
  --utility-font: "JetBrains Mono", monospace;
}

.glass-panel,
.glass-strip,
.glass-float {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04));
  border: 1px solid var(--glass-border);
  box-shadow: 0 30px 100px rgba(0, 0, 0, 0.45), inset 0 1px 0 var(--glass-inner);
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
}

.hero-visual-stage {
  position: relative;
  min-height: 520px;
  border-radius: 28px;
  overflow: hidden;
}

.hero-main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.glass-float {
  position: absolute;
  border-radius: 18px;
  padding: 0.8rem 1rem;
}

.float-a { top: 1rem; right: 1rem; }
.float-b { bottom: 1rem; left: 1rem; }

.icon-wrap {
  width: 2.1rem;
  height: 2.1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: rgba(153, 196, 154, 0.14);
  color: var(--accent-secondary);
}

.button-primary { background: var(--accent-primary); }
.button-secondary { background: var(--accent-secondary); color: #0b1a12; }

.project-media {
  margin: 0;
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
}

.project-actions {
  margin-top: 1rem;
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.copy-email {
  width: 100%;
  border-radius: 14px;
  border: 1px solid rgba(153, 196, 154, 0.4);
  background: rgba(153, 196, 154, 0.12);
  color: #d9f5dc;
  padding: 0.8rem 1rem;
}
```

Include additional decorative layers (radial glows, section separators, subtle pseudo-element light sweeps) while preserving readability.

- [ ] **Step 4: Run build and responsive visual verification**

Run: `bundle exec jekyll build`
Expected: PASS.

Run: `bundle exec jekyll serve`
Expected: server starts; manually verify:

- hero image composition works on desktop and mobile
- glass hierarchy appears stronger and premium
- secondary color `#99C49A` is visible in strategic UI elements
- technologies/tools cards are visually richer and remain legible

- [ ] **Step 5: Commit visual redesign styles**

```bash
git add assets/css/site.css
git commit -m "feat: implement cinematic glass visual system"
```

### Task 4: Add Interactive Behaviors (Icons, Copy Email, Project Details Routing)

**Files:**
- Modify: `assets/js/site.js`
- Create: `project-details.html`

- [ ] **Step 1: Write the failing behavior test setup using manual script checks**

Add hooks in `project-details.html` expecting JS-driven render:

```html
<main class="details-shell" data-project-details>
  <h1 data-project-title></h1>
  <p data-project-summary></p>
  <ul data-project-highlights></ul>
</main>
```

Before implementing loader logic, open `/project-details.html?project=infra-pulse` and confirm fields are empty.

- [ ] **Step 2: Run build and verify the empty state exists (expected fail behavior)**

Run: `bundle exec jekyll build`
Expected: PASS build, but details page content placeholders are empty in the browser until JS is implemented.

- [ ] **Step 3: Write minimal final JS interactions**

Update `assets/js/site.js` with:

```js
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  const copyEmailButton = document.querySelector('[data-copy-email]');
  if (copyEmailButton) {
    const email = copyEmailButton.getAttribute('data-email') || '';
    const defaultLabel = copyEmailButton.textContent;
    copyEmailButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyEmailButton.textContent = 'Copied!';
      } catch {
        window.location.href = `mailto:${email}`;
      }
      window.setTimeout(() => {
        copyEmailButton.textContent = defaultLabel;
      }, 1400);
    });
  }

  const detailsRoot = document.querySelector('[data-project-details]');
  if (detailsRoot) {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('project');
    const all = window.PROJECT_DETAILS || [];
    const selected = all.find((item) => item.id === projectId) || all[0];
    if (selected) {
      document.querySelector('[data-project-title]').textContent = selected.title;
      document.querySelector('[data-project-summary]').textContent = selected.summary;
      const list = document.querySelector('[data-project-highlights]');
      list.innerHTML = selected.highlights.map((item) => `<li>${item}</li>`).join('');
    }
  }
});
```

Create `project-details.html` and expose `_data/project_details.yml` as JSON for JS:

```html
---
layout: default
title: Project Details
---

<script>
  window.PROJECT_DETAILS = {{ site.data.project_details | jsonify }};
</script>

<main class="page-shell details-shell" data-project-details>
  <a class="button button-ghost" href="{{ '/' | relative_url }}#projects">Back to projects</a>
  <section class="glass-panel details-panel">
    <h1 data-project-title></h1>
    <p data-project-summary></p>
    <ul data-project-highlights></ul>
    <a class="button button-primary" data-project-repository target="_blank" rel="noreferrer">Repository on GitHub</a>
  </section>
</main>
```

Then extend JS to populate repository URL and optional image/stack placeholders.

- [ ] **Step 4: Run build and behavior verification**

Run: `bundle exec jekyll build`
Expected: PASS.

Run: `bundle exec jekyll serve`
Expected: PASS and verify manually:

- icons render from CDN
- copy-email button copies and shows success text
- copy fallback opens mailto when clipboard fails
- `Read more` opens details page and loads matching project content

- [ ] **Step 5: Commit interactive behavior updates**

```bash
git add assets/js/site.js project-details.html index.html
git commit -m "feat: add project details page and contact interactions"
```

### Task 5: Add Local Image Assets And Final Documentation

**Files:**
- Create: `assets/images/hero/hero-main.jpg`
- Create: `assets/images/projects/project-1.jpg`
- Create: `assets/images/projects/project-2.jpg`
- Create: `assets/images/projects/project-3.jpg`
- Modify: `README.md`

- [ ] **Step 1: Write failing image references check**

Confirm all referenced paths exist in markup/data but files are missing.

Run: `git grep -n "assets/images"`
Expected: path references found before asset files are added.

- [ ] **Step 2: Run build to verify missing image files do not break build but create broken visuals**

Run: `bundle exec jekyll build`
Expected: PASS build, but browser shows missing image placeholders (expected pre-fix state).

- [ ] **Step 3: Add local placeholder image files and documentation update**

Add local image placeholders at exact paths listed above (real images or valid placeholders).

Update `README.md` with:

```md
## Visual Assets

- Hero image: `assets/images/hero/hero-main.jpg`
- Project images: `assets/images/projects/project-1.jpg`, `project-2.jpg`, `project-3.jpg`

## Project Details Page

- Shared details page: `project-details.html`
- Data source: `_data/project_details.yml`
- Routing style: `project-details.html?project=<id>`

## Icons

Lucide icons are loaded via CDN and mapped through `_data/technologies.yml`, `_data/tools.yml`, and `_data/contact.yml`.
```

- [ ] **Step 4: Run final verification commands**

Run: `bundle exec jekyll build`
Expected: PASS.

Run: `git status --short`
Expected: only intended redesign files are modified/added.

- [ ] **Step 5: Commit final redesign completion**

```bash
git add assets/images README.md
git commit -m "docs: finalize cinematic redesign assets and notes"
```

## Self-Review

- Spec coverage check: plan addresses hero image composition, premium glass effects, icon-rich technologies/tools, project cards with image + dual actions, reusable details page, copy-email contact behavior, richer fonts, secondary color `#99C49A`, and additional visual elements.
- Placeholder scan: no TBD/TODO placeholders remain in execution steps.
- Type consistency check: `project.id`, details query param `project`, icon keys, and contact copy-email keys are consistent across data, markup, and JS.
