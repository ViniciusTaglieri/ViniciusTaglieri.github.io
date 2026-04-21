# GitHub Pages Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static single-page Jekyll portfolio for GitHub Pages with a modern dark liquid-glass interface, placeholder content in English, and future-ready sections for projects and contact.

**Architecture:** Keep the site as a single-page Jekyll build centered on `index.html`, with reusable layout/includes and structured content in `_data/` files. Use plain CSS plus a small amount of vanilla JavaScript for sticky navigation and reveal behavior so the result stays GitHub Pages compatible and easy to maintain.

**Tech Stack:** Jekyll, Liquid, HTML, CSS, vanilla JavaScript, GitHub Pages

---

## Planned File Structure

- Create: `_config.yml` - GitHub Pages-compatible Jekyll configuration.
- Create: `index.html` - the single-page portfolio entry point.
- Create: `_layouts/default.html` - page shell, metadata, asset loading.
- Create: `_includes/header.html` - anchor navigation and resume CTA.
- Create: `_includes/footer.html` - footer signature and repeated contact affordance.
- Create: `_data/site.yml` - hero and about content.
- Create: `_data/technologies.yml` - grouped technologies.
- Create: `_data/tools.yml` - grouped tools.
- Create: `_data/projects.yml` - temporary projects and future-ready project schema.
- Create: `_data/contact.yml` - email, GitHub, LinkedIn, resume, and form metadata.
- Create: `assets/css/site.css` - full visual system, responsive layout, liquid-glass treatment.
- Create: `assets/js/site.js` - sticky nav state and scroll reveal.
- Create: `assets/files/resume.pdf` - placeholder resume download target.
- Modify: `README.md` - local run/deploy notes after the site is in place.

### Task 1: Scaffold Jekyll Site And Base Content Model

**Files:**
- Create: `_config.yml`
- Create: `_layouts/default.html`
- Create: `_includes/header.html`
- Create: `_includes/footer.html`
- Create: `_data/site.yml`
- Create: `_data/contact.yml`
- Create: `index.html`

- [ ] **Step 1: Write the failing site shell build inputs**

Create `_config.yml` with the minimum GitHub Pages-safe configuration:

```yml
title: Vinicius Taglieri
description: Personal portfolio and profile website.
url: "https://taglieri.me"
baseurl: ""
permalink: pretty
markdown: kramdown
exclude:
  - Gemfile
  - Gemfile.lock
```

Create `index.html` with front matter that points to a layout that does not exist yet:

```html
---
layout: default
title: Home
---

<main>
  <section id="hero"></section>
</main>
```

- [ ] **Step 2: Run build to verify it fails for the missing layout**

Run: `bundle exec jekyll build`
Expected: FAIL with a layout-related error similar to `Layout 'default' requested in index.html does not exist`.

- [ ] **Step 3: Write the minimal page shell implementation**

Create `_layouts/default.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ page.title | default: site.title }} | {{ site.title }}</title>
    <meta name="description" content="{{ site.description }}">
    <link rel="stylesheet" href="{{ '/assets/css/site.css' | relative_url }}">
    <script src="{{ '/assets/js/site.js' | relative_url }}" defer></script>
  </head>
  <body>
    {% include header.html %}
    {{ content }}
    {% include footer.html %}
  </body>
</html>
```

Create `_includes/header.html`:

```html
{% assign contact = site.data.contact %}
<header class="site-header" data-site-header>
  <div class="nav-shell">
    <a class="brand" href="#hero">Vinicius Taglieri</a>
    <nav class="site-nav" aria-label="Primary">
      <a href="#about">About</a>
      <a href="#technologies">Technologies</a>
      <a href="#tools">Tools</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
    <a class="resume-link" href="{{ contact.resume.url | relative_url }}" download>{{ contact.resume.label }}</a>
  </div>
</header>
```

Create `_includes/footer.html`:

```html
<footer class="site-footer">
  <p>Built with Jekyll for GitHub Pages.</p>
</footer>
```

Create `_data/site.yml`:

```yml
name: Vinicius Taglieri
role: Systems, web, and open-source minded developer
hero_intro: Building elegant, practical digital experiences across Linux, the web, and modern developer tooling.
about_title: About
about_body: I enjoy turning ideas into reliable experiences, combining technical curiosity with a clean, maintainable approach to software. My work is shaped by experimentation, thoughtful engineering, and a strong interest in tools that improve how people build on the web.
```

Create `_data/contact.yml`:

```yml
email: hello@example.com
github:
  label: GitHub
  url: https://github.com/your-handle
linkedin:
  label: LinkedIn
  url: https://linkedin.com/in/your-handle
resume:
  label: Download Resume
  url: /assets/files/resume.pdf
form:
  action: mailto:hello@example.com
  method: post
```

Replace `index.html` with the first working section shell:

```html
---
layout: default
title: Home
---

{% assign profile = site.data.site %}

<main class="page-shell">
  <section id="hero" class="hero-section">
    <div class="hero-copy">
      <p class="eyebrow">{{ profile.name }}</p>
      <h1>{{ profile.role }}</h1>
      <p class="hero-intro">{{ profile.hero_intro }}</p>
    </div>
  </section>
</main>
```

- [ ] **Step 4: Run build to verify the shell passes**

Run: `bundle exec jekyll build`
Expected: PASS and `_site/index.html` is generated.

- [ ] **Step 5: Commit the scaffold**

```bash
git add _config.yml _layouts/default.html _includes/header.html _includes/footer.html _data/site.yml _data/contact.yml index.html
git commit -m "feat: scaffold jekyll portfolio structure"
```

### Task 2: Implement Hero, About, Technologies, And Tools Sections

**Files:**
- Modify: `index.html`
- Create: `_data/technologies.yml`
- Create: `_data/tools.yml`

- [ ] **Step 1: Write the failing content references for missing data files**

Expand `index.html` to reference technologies and tools collections before the files exist:

```html
  <section id="about" class="content-section">
    <h2>{{ profile.about_title }}</h2>
    <p>{{ profile.about_body }}</p>
  </section>

  <section id="technologies" class="content-section">
    <h2>Technologies</h2>
    {% for group in site.data.technologies %}
      <h3>{{ group.name }}</h3>
      <ul>
        {% for item in group.items %}
          <li>{{ item }}</li>
        {% endfor %}
      </ul>
    {% endfor %}
  </section>

  <section id="tools" class="content-section">
    <h2>Tools</h2>
    {% for group in site.data.tools %}
      <h3>{{ group.name }}</h3>
      <ul>
        {% for item in group.items %}
          <li>{{ item }}</li>
        {% endfor %}
      </ul>
    {% endfor %}
  </section>
```

- [ ] **Step 2: Run build to verify it fails because the data collections are missing**

Run: `bundle exec jekyll build`
Expected: FAIL with a Liquid/data error when iterating `site.data.technologies` or `site.data.tools`.

- [ ] **Step 3: Write the minimal section data and markup**

Create `_data/technologies.yml`:

```yml
- name: Systems
  items:
    - Linux
    - Shell scripting
    - Networking fundamentals
- name: Web
  items:
    - HTML
    - CSS
    - JavaScript
    - Responsive design
- name: Development
  items:
    - Git-based workflows
    - API integration
    - Static site architecture
```

Create `_data/tools.yml`:

```yml
- name: Core Workflow
  items:
    - Git
    - GitHub
    - Terminal
- name: Containers And Delivery
  items:
    - Docker
    - GitHub Pages
    - CI-friendly workflows
- name: Editing And Productivity
  items:
    - VS Code
    - Markdown
    - CLI-first tooling
```

Refine the related section markup in `index.html` so each group has its own wrapper:

```html
  <section id="technologies" class="content-section section-grid">
    <div class="section-heading">
      <p class="section-kicker">Stack</p>
      <h2>Technologies that shape how I build.</h2>
    </div>
    <div class="group-grid">
      {% for group in site.data.technologies %}
        <article class="glass-panel list-panel">
          <h3>{{ group.name }}</h3>
          <ul>
            {% for item in group.items %}
              <li>{{ item }}</li>
            {% endfor %}
          </ul>
        </article>
      {% endfor %}
    </div>
  </section>

  <section id="tools" class="content-section section-grid">
    <div class="section-heading">
      <p class="section-kicker">Workflow</p>
      <h2>Tools I rely on to keep delivery sharp.</h2>
    </div>
    <div class="group-grid">
      {% for group in site.data.tools %}
        <article class="glass-panel list-panel">
          <h3>{{ group.name }}</h3>
          <ul>
            {% for item in group.items %}
              <li>{{ item }}</li>
            {% endfor %}
          </ul>
        </article>
      {% endfor %}
    </div>
  </section>
```

- [ ] **Step 4: Run build to verify the sections pass**

Run: `bundle exec jekyll build`
Expected: PASS with the hero, about, technologies, and tools sections rendered into `_site/index.html`.

- [ ] **Step 5: Commit the section content model**

```bash
git add index.html _data/technologies.yml _data/tools.yml
git commit -m "feat: add profile content sections"
```

### Task 3: Add Projects, Contact Form, And Resume Download Target

**Files:**
- Modify: `index.html`
- Modify: `_data/contact.yml`
- Create: `_data/projects.yml`
- Create: `assets/files/resume.pdf`

- [ ] **Step 1: Write the failing project and contact references**

Extend `index.html` with project and contact loops before the project data file exists:

```html
  <section id="projects" class="content-section section-grid">
    <div class="section-heading">
      <p class="section-kicker">Selected Work</p>
      <h2>Project space prepared for future repositories.</h2>
    </div>
    <div class="project-grid">
      {% for project in site.data.projects %}
        <article class="project-card">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
        </article>
      {% endfor %}
    </div>
  </section>

  <section id="contact" class="content-section contact-section">
    <form action="{{ site.data.contact.form.action }}" method="{{ site.data.contact.form.method }}">
      <label for="name">Name</label>
      <input id="name" name="name" type="text">
      <label for="email">Email</label>
      <input id="email" name="email" type="email">
      <label for="message">Message</label>
      <textarea id="message" name="message"></textarea>
      <button type="submit">Send message</button>
    </form>
  </section>
```

- [ ] **Step 2: Run build to verify it fails on the missing projects data file**

Run: `bundle exec jekyll build`
Expected: FAIL with a Liquid/data error when iterating `site.data.projects`.

- [ ] **Step 3: Write the minimal projects and contact implementation**

Create `_data/projects.yml`:

```yml
- title: System Monitor Dashboard
  description: A compact interface concept for monitoring Linux services, resource usage, and deployment health.
  stack:
    - Linux
    - Shell
    - Web UI
  primary_link:
    label: Repository
    url: https://github.com/your-handle/system-monitor-dashboard
- title: Static Documentation Hub
  description: A clean documentation-first site structure focused on maintainability, speed, and clear content hierarchy.
  stack:
    - Jekyll
    - Markdown
    - CSS
  primary_link:
    label: Repository
    url: https://github.com/your-handle/static-docs-hub
- title: Container Workflow Toolkit
  description: A starter toolkit for local development environments with repeatable container-based workflows.
  stack:
    - Docker
    - GitHub Actions
    - Bash
  primary_link:
    label: Repository
    url: https://github.com/your-handle/container-workflow-toolkit
```

Update `_data/contact.yml` to support a richer contact area:

```yml
email: hello@example.com
github:
  label: GitHub
  url: https://github.com/your-handle
linkedin:
  label: LinkedIn
  url: https://linkedin.com/in/your-handle
resume:
  label: Download Resume
  url: /assets/files/resume.pdf
form:
  action: mailto:hello@example.com
  method: post
  submit_label: Send message
links:
  - label: Email
    value: hello@example.com
    url: mailto:hello@example.com
  - label: GitHub
    value: github.com/your-handle
    url: https://github.com/your-handle
  - label: LinkedIn
    value: linkedin.com/in/your-handle
    url: https://linkedin.com/in/your-handle
```

Refine `index.html` so projects and contact links are complete:

```html
  <section id="projects" class="content-section section-grid">
    <div class="section-heading">
      <p class="section-kicker">Selected Work</p>
      <h2>Temporary examples now, real repositories later.</h2>
    </div>
    <div class="project-grid">
      {% for project in site.data.projects %}
        <article class="glass-panel project-card">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <ul class="tag-list">
            {% for item in project.stack %}
              <li>{{ item }}</li>
            {% endfor %}
          </ul>
          <a href="{{ project.primary_link.url }}" target="_blank" rel="noreferrer">{{ project.primary_link.label }}</a>
        </article>
      {% endfor %}
    </div>
  </section>

  <section id="contact" class="content-section contact-section">
    <div class="section-heading">
      <p class="section-kicker">Contact</p>
      <h2>Let’s build something thoughtful.</h2>
    </div>
    <div class="contact-layout">
      <form class="glass-panel contact-form" action="{{ site.data.contact.form.action }}" method="{{ site.data.contact.form.method }}">
        <label for="name">Name</label>
        <input id="name" name="name" type="text" required>
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5" required></textarea>
        <button type="submit">{{ site.data.contact.form.submit_label }}</button>
      </form>

      <div class="glass-panel contact-links">
        {% for item in site.data.contact.links %}
          <a href="{{ item.url }}" target="_blank" rel="noreferrer">
            <span>{{ item.label }}</span>
            <strong>{{ item.value }}</strong>
          </a>
        {% endfor %}
        <a class="resume-link secondary" href="{{ site.data.contact.resume.url | relative_url }}" download>{{ site.data.contact.resume.label }}</a>
      </div>
    </div>
  </section>
```

Create `assets/files/resume.pdf` as a placeholder asset. Use a tiny valid PDF or a real placeholder document so the download link resolves successfully.

- [ ] **Step 4: Run build to verify projects and contact pass**

Run: `bundle exec jekyll build`
Expected: PASS with projects rendered, contact links present, and the resume asset copied into `_site/assets/files/resume.pdf`.

- [ ] **Step 5: Commit the growth-ready portfolio sections**

```bash
git add index.html _data/contact.yml _data/projects.yml assets/files/resume.pdf
git commit -m "feat: add portfolio projects and contact area"
```

### Task 4: Implement The Visual System, Responsive Layout, And Small Interactions

**Files:**
- Create: `assets/css/site.css`
- Create: `assets/js/site.js`
- Modify: `index.html`

- [ ] **Step 1: Write the failing visual hooks for behavior that does not exist yet**

Update `index.html` to include attributes and classes used by the final CSS and JS:

```html
<main class="page-shell">
  <section id="hero" class="hero-section reveal" data-reveal>
    <div class="hero-copy">
      <p class="eyebrow">{{ profile.name }}</p>
      <h1>{{ profile.role }}</h1>
      <p class="hero-intro">{{ profile.hero_intro }}</p>
      <div class="hero-actions glass-strip">
        <a class="button button-primary" href="#contact">Contact</a>
        <a class="button button-secondary" href="{{ site.data.contact.github.url }}" target="_blank" rel="noreferrer">GitHub</a>
        <a class="button button-ghost" href="{{ site.data.contact.resume.url | relative_url }}" download>{{ site.data.contact.resume.label }}</a>
      </div>
    </div>
    <div class="hero-panel glass-panel">
      <p>Focused on practical systems, modern web experiences, and tooling that stays elegant under real-world use.</p>
    </div>
  </section>
</main>
```

This step intentionally leaves the page visually unfinished.

- [ ] **Step 2: Run build and inspect to verify the page is structurally correct but visually incomplete**

Run: `bundle exec jekyll build`
Expected: PASS. Open `_site/index.html` in a browser or run `bundle exec jekyll serve` and confirm the new classes render unstyled, proving the CSS/JS is still missing.

- [ ] **Step 3: Write the minimal final visual system and interaction code**

Create `assets/css/site.css`:

```css
:root {
  --bg: #07111f;
  --bg-soft: #0d1830;
  --panel: rgba(16, 24, 42, 0.45);
  --panel-strong: rgba(18, 28, 48, 0.72);
  --border: rgba(255, 255, 255, 0.16);
  --text: #f5f7fb;
  --muted: #9aa7bd;
  --accent: #8ea4ff;
  --accent-strong: #bfd0ff;
  --shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
  --radius: 24px;
  --nav-height: 5rem;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background:
    radial-gradient(circle at top left, rgba(142, 164, 255, 0.18), transparent 32%),
    radial-gradient(circle at top right, rgba(111, 228, 255, 0.1), transparent 24%),
    linear-gradient(180deg, var(--bg) 0%, #040914 100%);
  color: var(--text);
}

a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }

.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  padding: 1rem 1.25rem;
  transition: background-color 180ms ease, backdrop-filter 180ms ease, border-color 180ms ease;
}

.site-header.is-stuck .nav-shell {
  background: rgba(8, 15, 28, 0.74);
  backdrop-filter: blur(18px);
  border-color: rgba(255, 255, 255, 0.12);
}

.nav-shell,
.glass-panel,
.glass-strip {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.04));
  border: 1px solid var(--border);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow);
}

.nav-shell {
  max-width: 1180px;
  margin: 0 auto;
  min-height: var(--nav-height);
  padding: 0 1.25rem;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand { font-weight: 700; letter-spacing: 0.02em; }
.site-nav { display: flex; gap: 1.25rem; color: var(--muted); }
.site-nav a:hover,
.site-nav a:focus-visible,
.brand:hover,
.brand:focus-visible { color: var(--text); }

.page-shell {
  width: min(1180px, calc(100% - 2rem));
  margin: 0 auto;
  padding-bottom: 5rem;
}

.hero-section {
  min-height: calc(100svh - var(--nav-height) - 2rem);
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
  align-items: center;
  gap: 2rem;
  padding: 4rem 0 2rem;
}

.eyebrow,
.section-kicker {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--accent-strong);
  font-size: 0.78rem;
}

h1 {
  margin: 0.5rem 0 1rem;
  font-size: clamp(3rem, 7vw, 5.8rem);
  line-height: 0.95;
  max-width: 10ch;
}

h2 {
  margin: 0;
  font-size: clamp(2rem, 3vw, 3rem);
  line-height: 1.05;
}

.hero-intro,
.section-heading,
.content-section p,
.contact-links span,
.site-footer {
  color: var(--muted);
}

.hero-intro,
.hero-panel p,
.content-section p {
  max-width: 62ch;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
  width: fit-content;
  padding: 0.75rem;
  border-radius: 999px;
}

.button,
.resume-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.75rem 1.1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: transform 180ms ease, border-color 180ms ease, background-color 180ms ease;
}

.button:hover,
.button:focus-visible,
.resume-link:hover,
.resume-link:focus-visible {
  transform: translateY(-1px);
  border-color: rgba(255, 255, 255, 0.28);
}

.button-primary { background: var(--accent); color: #0a1020; }
.button-secondary,
.button-ghost,
.resume-link,
.secondary { background: rgba(255, 255, 255, 0.04); color: var(--text); }

.hero-panel,
.list-panel,
.project-card,
.contact-form,
.contact-links {
  border-radius: var(--radius);
  padding: 1.5rem;
}

.content-section {
  padding: 4rem 0;
}

.section-grid {
  display: grid;
  gap: 1.5rem;
}

.group-grid,
.project-grid,
.contact-layout {
  display: grid;
  gap: 1.25rem;
}

.group-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.project-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.contact-layout { grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr); }

.list-panel ul,
.tag-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
}

.list-panel li,
.tag-list li {
  padding: 0.45rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.tag-list li {
  border-top: 0;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
}

.contact-form {
  display: grid;
  gap: 0.75rem;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  padding: 0.9rem 1rem;
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
}

.contact-links {
  display: grid;
  gap: 0.9rem;
  align-content: start;
}

.contact-links a {
  padding: 1rem 1.1rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 500ms ease, transform 500ms ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.site-footer {
  width: min(1180px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 0 0 2rem;
}

@media (max-width: 960px) {
  .hero-section,
  .contact-layout,
  .group-grid,
  .project-grid {
    grid-template-columns: 1fr;
  }

  .nav-shell {
    min-height: auto;
    padding: 1rem;
    border-radius: 28px;
    flex-direction: column;
    align-items: stretch;
  }

  .site-nav {
    flex-wrap: wrap;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition: none !important; }
  .reveal { opacity: 1; transform: none; }
}
```

Create `assets/js/site.js`:

```js
const header = document.querySelector('[data-site-header]');
const revealItems = document.querySelectorAll('[data-reveal]');

const syncHeaderState = () => {
  if (!header) return;
  header.classList.toggle('is-stuck', window.scrollY > 48);
};

const observer = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 })
  : null;

revealItems.forEach((item) => {
  if (observer) {
    observer.observe(item);
  } else {
    item.classList.add('is-visible');
  }
});

syncHeaderState();
window.addEventListener('scroll', syncHeaderState, { passive: true });
```

Update `index.html` so each major section includes the reveal hook:

```html
  <section id="about" class="content-section reveal" data-reveal>
  <section id="technologies" class="content-section section-grid reveal" data-reveal>
  <section id="tools" class="content-section section-grid reveal" data-reveal>
  <section id="projects" class="content-section section-grid reveal" data-reveal>
  <section id="contact" class="content-section contact-section reveal" data-reveal>
```

- [ ] **Step 4: Run build and manual verification for the final presentation**

Run: `bundle exec jekyll build`
Expected: PASS.

Then run: `bundle exec jekyll serve --livereload`
Expected: local server starts successfully. Verify manually at desktop and mobile widths that:

- the hero fills the first viewport cleanly
- the header becomes sticky after scrolling
- glass panels remain legible
- section reveals trigger once and do not feel heavy

- [ ] **Step 5: Commit the visual implementation**

```bash
git add index.html assets/css/site.css assets/js/site.js
git commit -m "feat: add liquid glass portfolio styling"
```

### Task 5: Finalize Docs And GitHub Pages Readiness

**Files:**
- Modify: `README.md`
- Verify: `CNAME`

- [ ] **Step 1: Write the failing documentation gap**

Open `README.md` and note that it currently lacks local run instructions, structure overview, and deployment notes for GitHub Pages.

- [ ] **Step 2: Run a final build before changing docs**

Run: `bundle exec jekyll build`
Expected: PASS so documentation describes a known-good state.

- [ ] **Step 3: Write the minimal final documentation**

Replace `README.md` with:

```md
# ViniciusTaglieri.github.io

Personal portfolio website built with Jekyll and designed for GitHub Pages.

## Local development

```bash
bundle install
bundle exec jekyll serve
```

## Build

```bash
bundle exec jekyll build
```

## Structure

- `index.html`: single-page portfolio
- `_layouts/`: page shell
- `_includes/`: header and footer partials
- `_data/`: editable content for profile, stack, tools, projects, and contact
- `assets/css/site.css`: complete visual system
- `assets/js/site.js`: sticky navigation and reveal behavior

## Deployment

Push to the repository default branch and let GitHub Pages build the site. The existing `CNAME` file preserves the custom domain configuration.
```

Verify `CNAME` still contains:

```text
taglieri.me
```

- [ ] **Step 4: Run the final verification commands**

Run: `bundle exec jekyll build`
Expected: PASS.

Run: `git status --short`
Expected: only the intended new and modified site files appear.

- [ ] **Step 5: Commit the final GitHub Pages-ready state**

```bash
git add README.md CNAME
git commit -m "docs: add portfolio development notes"
```

## Self-Review

- Spec coverage check: the plan covers GitHub Pages/Jekyll compatibility, dark liquid-glass styling, single-page structure, hero/about/technologies/tools/projects/contact, placeholder English copy, resume download, sticky navigation, responsiveness, accessibility considerations, and final verification.
- Placeholder scan: no `TODO`, `TBD`, or unresolved references remain in the plan.
- Type consistency check: data file names, section ids, CSS classes, and JS selectors are consistent across tasks.
