# Obsidian Project Documentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a complete Portuguese-language Obsidian documentation set for `ViniciusTaglieri.github.io` under the user's vault.

**Architecture:** Create one dedicated project folder in `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/` and populate it with a compact set of thematic Markdown notes. Each note owns one documentation concern: index, overview, architecture, content/data, SEO, development/deploy, maintenance, technical comments, and work history.

**Tech Stack:** Markdown, Obsidian vault structure, filesystem operations, repository source files, git history

---

## File Structure

- Create: `/home/vini/ObsidianVault/Projetos/`
  - Container for project folders inside the vault.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/`
  - Root folder for this project's notes.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/00 - Índice.md`
  - Main navigation note.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/01 - Visão Geral.md`
  - High-level project description.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/02 - Arquitetura.md`
  - Repository architecture and rendering flow.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/03 - Conteúdo e Dados.md`
  - `_data` ownership and editing guidance.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/04 - SEO e Metadados.md`
  - Metadata model and SEO constraints.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/05 - Desenvolvimento e Deploy.md`
  - Local workflow and GitHub Pages publishing.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/06 - Manutenção.md`
  - Safe update workflow and source-of-truth notes.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/07 - Comentários Técnicos.md`
  - Decisions, risks, trade-offs, future improvements.
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/08 - Histórico de Trabalho.md`
  - Recent work summary and semantic commits.

### Task 1: Create Vault Folder Structure

**Files:**
- Create: `/home/vini/ObsidianVault/Projetos/`
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/`

- [ ] **Step 1: Verify the vault root exists**

Run: `ls "/home/vini/ObsidianVault"`
Expected: Directory listing containing existing vault entries such as `.obsidian/`, `Books/`, or `Ideias/`.

- [ ] **Step 2: Create the project documentation directories**

Create these exact directories:

```text
/home/vini/ObsidianVault/Projetos/
/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/
```

- [ ] **Step 3: Verify the new directories exist**

Run: `ls "/home/vini/ObsidianVault/Projetos"`
Expected: `ViniciusTaglieri.github.io/` appears in the listing.

### Task 2: Write Index and Overview Notes

**Files:**
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/00 - Índice.md`
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/01 - Visão Geral.md`

- [ ] **Step 1: Draft the index note with links to all planned notes**

Write this Markdown structure:

```md
# ViniciusTaglieri.github.io

## Navegação

- [[01 - Visão Geral]]
- [[02 - Arquitetura]]
- [[03 - Conteúdo e Dados]]
- [[04 - SEO e Metadados]]
- [[05 - Desenvolvimento e Deploy]]
- [[06 - Manutenção]]
- [[07 - Comentários Técnicos]]
- [[08 - Histórico de Trabalho]]
```

- [ ] **Step 2: Write the overview note**

Write a note covering purpose, stack, pages, strengths, and constraints.

```md
# Visão Geral

## Objetivo

Este projeto é um portfólio pessoal estático construído com Jekyll e publicado via GitHub Pages.

## Stack

- Jekyll
- Liquid
- HTML
- CSS
- JavaScript
- GitHub Pages
```

- [ ] **Step 3: Verify both notes were written**

Read both files back from disk.
Expected: Markdown files exist with Portuguese headings and working Obsidian wiki links.

### Task 3: Write Architecture and Data Notes

**Files:**
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/02 - Arquitetura.md`
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/03 - Conteúdo e Dados.md`

- [ ] **Step 1: Write the architecture note**

Cover repository structure and page rendering flow.

```md
# Arquitetura

## Estrutura principal

- `_config.yml`: configuração global e metadados
- `_layouts/default.html`: layout base e head SEO
- `_includes/`: header e footer
- `index.html`: página principal
- `project-details.html`: página genérica de detalhes
```

- [ ] **Step 2: Write the content/data note**

Cover `_data/site.yml`, `_data/contact.yml`, `_data/projects.yml`, `_data/project_details.yml`, `_data/technologies.yml`, and `_data/tools.yml`.

```md
# Conteúdo e Dados

## Arquivos de dados

- `_data/site.yml`: textos de perfil e apresentação
- `_data/contact.yml`: contatos e labels do formulário
- `_data/projects.yml`: cards de projetos da home
- `_data/project_details.yml`: detalhes aprofundados dos projetos
```

- [ ] **Step 3: Verify architecture/data note consistency**

Read both files back from disk.
Expected: The notes describe the current repository structure and data ownership without contradictions.

### Task 4: Write SEO and Operations Notes

**Files:**
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/04 - SEO e Metadados.md`
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/05 - Desenvolvimento e Deploy.md`

- [ ] **Step 1: Write the SEO note**

Document canonical, robots, Open Graph, Twitter Cards, JSON-LD, and the `project-details` limitation.

```md
# SEO e Metadados

## Metadados globais

O layout padrão emite:

- canonical
- robots
- Open Graph
- Twitter Cards
- JSON-LD
```

- [ ] **Step 2: Write the development/deploy note**

Document the Ruby path requirement, install/build/serve commands, and GitHub Pages deployment.

```md
# Desenvolvimento e Deploy

## Ambiente local

```bash
export PATH="$HOME/.local/share/gem/ruby/3.4.0/bin:$PATH"
bundle install
bundle exec jekyll serve
```
```

- [ ] **Step 3: Verify commands and notes align with repository docs**

Compare note contents against `README.md` and `_config.yml`.
Expected: Commands and deployment notes match the current repository state.

### Task 5: Write Maintenance and Technical Commentary Notes

**Files:**
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/06 - Manutenção.md`
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/07 - Comentários Técnicos.md`

- [ ] **Step 1: Write the maintenance note**

Document source-of-truth files, safe editing paths, and generated/local directories to avoid editing.

```md
# Manutenção

## Fontes de verdade

- `_data/*.yml` para conteúdo editável
- `_config.yml` para metadados globais
- `assets/css/site.css` para estilos
- `assets/js/site.js` para comportamento progressivo
```

- [ ] **Step 2: Write the technical comments note**

Document trade-offs, risks, and future improvements.

```md
# Comentários Técnicos

## Decisões importantes

- `project-details.html` permanece genérica e baseada em query string
- por isso, a página usa `noindex,follow`
- o site prioriza compatibilidade com GitHub Pages sem plugins adicionais
```

- [ ] **Step 3: Verify both notes are practical, not just descriptive**

Read both files back from disk.
Expected: The notes include actionable guidance and future-facing commentary.

### Task 6: Write Work History Note and Final Verification

**Files:**
- Create: `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/08 - Histórico de Trabalho.md`

- [ ] **Step 1: Write the work history note**

Summarize the recent repository hardening work and list semantic commits.

```md
# Histórico de Trabalho

## Resumo recente

Nesta fase, o projeto recebeu uma revisão estrutural com foco em SEO, limpeza de redundâncias, documentação e organização do repositório.

## Commits relevantes

- `fc1b937` `seo: strengthen metadata and content structure`
- `e87c923` `refactor: remove duplicated data and simplify js`
- `f60cc90` `docs: refresh repository guidance`
```

- [ ] **Step 2: Verify the full note set exists**

Run a directory listing on `/home/vini/ObsidianVault/Projetos/ViniciusTaglieri.github.io/`.
Expected: Notes `00` through `08` all exist.

- [ ] **Step 3: Read back all notes for consistency**

Read every created Markdown file.
Expected: The notes are in Portuguese, internally consistent, and match the repository's current state.

- [ ] **Step 4: Commit the plan document in the repository**

```bash
git add docs/superpowers/plans/2026-04-21-obsidian-project-documentation.md
git commit -m "docs: add obsidian documentation plan"
```
