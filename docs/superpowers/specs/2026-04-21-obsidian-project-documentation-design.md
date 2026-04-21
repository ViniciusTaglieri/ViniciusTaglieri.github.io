# Obsidian Project Documentation Design

## Overview

This document defines the documentation structure for the `ViniciusTaglieri.github.io` project inside the user's Obsidian vault at `/home/vini/ObsidianVault`.

The goal is to create a complete, practical, Portuguese-language documentation set for the project, organized as a small knowledge base that is easy to browse and maintain inside Obsidian.

The documentation must cover both the current technical state of the repository and the recent work history, including technical comments, decisions, risks, and commit context.

## Goals

- Create a dedicated project folder inside the Obsidian vault.
- Organize the project documentation into clear thematic notes.
- Write all notes in Portuguese.
- Document the current architecture, data model, SEO setup, development workflow, and maintenance guidance.
- Add separate notes for technical comments and work history.
- Make the documentation useful for future maintenance, not just descriptive.

## Non-Goals

- No automatic synchronization between the Git repository and the Obsidian vault.
- No generated diagrams or browser-based assets in this first pass.
- No exhaustive line-by-line CSS or JavaScript commentary.
- No duplication of repository files unless needed for explanation.

## Target Location

The documentation will be created in the user's vault under:

- `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/`

If `Projetos/` does not exist, it will be created.

## Proposed Structure

The documentation will use one folder with a small set of complete notes.

### Folder

- `Projetos/ViniciusTaglieri.github.io/`

### Notes

- `00 - Índice.md`
- `01 - Visão Geral.md`
- `02 - Arquitetura.md`
- `03 - Conteúdo e Dados.md`
- `04 - SEO e Metadados.md`
- `05 - Desenvolvimento e Deploy.md`
- `06 - Manutenção.md`
- `07 - Comentários Técnicos.md`
- `08 - Histórico de Trabalho.md`

This structure favors discoverability and low maintenance overhead while still keeping topics separated enough for future growth.

## Note Responsibilities

### 00 - Índice

Acts as the entry point for the project documentation.

It should include:

- Project name.
- Short summary.
- Links to all other notes.
- A quick “where to start” section.

### 01 - Visão Geral

Explains what the project is and how it works at a high level.

It should include:

- Project purpose.
- Stack summary.
- Current pages and flows.
- Current strengths and important constraints.

### 02 - Arquitetura

Describes how the repository is organized and how rendering happens.

It should include:

- Jekyll structure.
- Role of `_config.yml`, layouts, includes, pages, `_data`, and assets.
- How homepage rendering works.
- How `project-details.html` works with query string plus serialized data.

### 03 - Conteúdo e Dados

Documents the editable content model.

It should include:

- What each `_data/*.yml` file controls.
- Which content belongs in which file.
- How project summaries differ from project detail data.
- Editing guidance for future updates.

### 04 - SEO e Metadados

Documents the current SEO strategy and its limitations.

It should include:

- Site-wide metadata configuration.
- Canonical, robots, Open Graph, Twitter Cards, and JSON-LD.
- Homepage metadata behavior.
- Why `project-details.html` is `noindex,follow`.
- Current SEO limitations caused by query-string-driven project detail rendering.

### 05 - Desenvolvimento e Deploy

Documents the practical workflow for local development and publishing.

It should include:

- Ruby/Bundler setup detail relevant to this machine.
- Local commands for install, serve, and build.
- GitHub Pages deployment model.
- Domain/CNAME note.

### 06 - Manutenção

Documents how to safely evolve the project.

It should include:

- How to update copy, technologies, tools, projects, and contact data.
- What files are source-of-truth.
- What generated or local files should not be edited.
- Maintenance cautions and recommended workflow.

### 07 - Comentários Técnicos

Captures commentary and engineering notes that do not belong in formal architecture sections.

It should include:

- Technical decisions.
- Trade-offs.
- Known risks.
- Improvement ideas.
- Points that may matter in future refactors.

### 08 - Histórico de Trabalho

Captures recent implementation history.

It should include:

- Summary of the recent hardening pass.
- Semantic commits created.
- Why those changes were made.
- Notes about repository cleanup and `.gitignore` adoption.

## Writing Style

- Language: Portuguese.
- Tone: technical, direct, practical.
- Use Markdown suitable for Obsidian.
- Prefer concise sections and lists over long prose blocks.
- Use wiki links between related notes when useful.

## Source Material

The notes should be based on the current repository state, including:

- `README.md`
- `_config.yml`
- `index.html`
- `project-details.html`
- `_layouts/default.html`
- `_includes/*.html`
- `_data/*.yml`
- `assets/js/site.js`
- `assets/css/site.css`
- Recent git commits created in this session

## Constraints

- The documentation is written into the Obsidian vault, not the repository.
- The documentation should reflect the current real state of the project.
- Avoid redundant notes that restate the same information without adding context.
- Keep the structure complete but not bloated.

## Success Criteria

- The vault contains a dedicated `Projetos/ViniciusTaglieri.github.io/` folder.
- The folder contains the planned note set.
- The notes are internally consistent, readable, and useful for maintenance.
- The notes cover both technical structure and recent project history.
- The documentation can serve as the main project reference inside Obsidian.
