# ViniciusTaglieri.github.io

Personal portfolio website built with Jekyll and hosted on GitHub Pages.

## Local development

```bash
export PATH="$HOME/.local/share/gem/ruby/3.4.0/bin:$PATH"
bundle install
bundle exec jekyll serve
```

## Build

```bash
export PATH="$HOME/.local/share/gem/ruby/3.4.0/bin:$PATH"
bundle exec jekyll build
```

## Structure

- `_config.yml`: site configuration and metadata defaults
- `index.html`: single-page portfolio homepage
- `_layouts/`: base layout
- `_includes/`: header and footer
- `_data/`: editable content for profile, technologies, tools, projects, and contact
- `assets/css/site.css`: visual styles and responsive behavior
- `assets/js/site.js`: sticky nav and reveal interactions
- `project-details.html`: shared project details entry page
- `_site/`: generated Jekyll output, not a source file
- Hero image is served from `placehold.co`.
- Project images are served from `placehold.co`.
- `assets/files/resume.pdf`: placeholder resume file

## Visual assets

- Hero image: `https://placehold.co/1400x1600/png?text=Cinematic+Hero`
- Project images: `https://placehold.co/1280x720/png?text=Infra+Pulse`, `https://placehold.co/1280x720/png?text=Atlas+Docs`, `https://placehold.co/1280x720/png?text=Flow+Containers`
- Note: these remote placeholders can be swapped for final photography or exports later.

## Project details page

- Shared details page: `project-details.html`
- Data source: `_data/project_details.yml`
- Routing style: `project-details.html?project=<id>`

## Icons

Lucide icons are loaded by CDN in the default layout and mapped through:

- `_data/technologies.yml`
- `_data/tools.yml`
- `_data/contact.yml`

## Deploy to GitHub Pages

1. Push changes to the repository default branch.
2. In GitHub, enable Pages for the repository (if not already enabled).
3. Keep the existing `CNAME` file to preserve the custom domain (`taglieri.me`).

## Customize content

Update text and links in:

- `_data/site.yml`
- `_data/technologies.yml`
- `_data/tools.yml`
- `_data/projects.yml`
- `_data/contact.yml`
