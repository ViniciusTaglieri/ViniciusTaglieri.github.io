document.addEventListener('DOMContentLoaded', () => {
  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  refreshIcons();

  const header = document.querySelector('[data-site-header]');
  const revealItems = document.querySelectorAll('[data-reveal]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-site-nav]');

  const syncStickyHeader = () => {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 56);
  };

  let revealObserver = null;

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
  }

  revealItems.forEach((item) => {
    if (revealObserver) {
      revealObserver.observe(item);
    } else {
      item.classList.add('is-visible');
    }
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  const copyEmailButton = document.querySelector('[data-copy-email]');

  if (copyEmailButton) {
    const email = copyEmailButton.getAttribute('data-email') || '';
    const defaultLabel = copyEmailButton.getAttribute('aria-label') || 'Copy email';
    const copiedLabel = copyEmailButton.getAttribute('data-copied-label') || 'Copied!';
    const defaultIconMarkup = copyEmailButton.innerHTML;
    let restoreTimeoutId = null;

    const renderCopyIcon = (iconName) => {
      copyEmailButton.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      refreshIcons();
    };

    const restoreCopyState = () => {
      copyEmailButton.setAttribute('aria-pressed', 'false');
      copyEmailButton.setAttribute('aria-label', defaultLabel);
      copyEmailButton.setAttribute('title', defaultLabel);
      copyEmailButton.classList.remove('is-copied');
      copyEmailButton.innerHTML = defaultIconMarkup;
      refreshIcons();
    };

    copyEmailButton.addEventListener('click', async () => {
      try {
        if (!email || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
          throw new Error('Clipboard API unavailable.');
        }

        await navigator.clipboard.writeText(email);
        copyEmailButton.setAttribute('aria-pressed', 'true');
        copyEmailButton.setAttribute('aria-label', copiedLabel);
        copyEmailButton.setAttribute('title', copiedLabel);
        copyEmailButton.classList.add('is-copied');
        renderCopyIcon('check');

        if (restoreTimeoutId) {
          window.clearTimeout(restoreTimeoutId);
        }

        restoreTimeoutId = window.setTimeout(() => {
          restoreCopyState();
        }, 1400);
      } catch {
        copyEmailButton.setAttribute('title', 'Opening email client');
        window.location.href = `mailto:${email}`;
      }
    });

    restoreCopyState();
  }

  const detailsRoot = document.querySelector('[data-project-details]');

  if (detailsRoot) {
    const allDetails = Array.isArray(window.PROJECT_DETAILS) ? window.PROJECT_DETAILS : [];
    if (!allDetails.length) {
      syncStickyHeader();
      window.addEventListener('scroll', syncStickyHeader, { passive: true });
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('project');

    const matchedProject = allDetails.find((project) => project && project.id === projectId);
    const requestedUnknown = Boolean(projectId) && !matchedProject;
    const selectedProject = matchedProject || allDetails[0];

    const title = detailsRoot.querySelector('[data-project-title]');
    const subtitle = detailsRoot.querySelector('[data-project-subtitle]');
    const summary = detailsRoot.querySelector('[data-project-summary]');
    const image = detailsRoot.querySelector('[data-project-image]');
    const highlights = detailsRoot.querySelector('[data-project-highlights]');
    const stack = detailsRoot.querySelector('[data-project-stack]');
    const repository = detailsRoot.querySelector('[data-project-repository]');

    const renderTextList = (container, items) => {
      if (!container) return;
      container.textContent = '';
      if (!Array.isArray(items) || !items.length) {
        container.hidden = true;
        return;
      }
      container.hidden = false;
      items.forEach((item) => {
        const listItem = document.createElement('li');
        listItem.textContent = item;
        container.appendChild(listItem);
      });
    };

    const isValidExternalHttpUrl = (value) => {
      if (typeof value !== 'string' || !value.trim()) return false;
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    };

    if (title) {
      title.textContent = requestedUnknown
        ? 'Project not found'
        : selectedProject.title || 'Project details';
    }

    if (subtitle) {
      subtitle.textContent = requestedUnknown
        ? 'The requested project id does not exist. Showing fallback content below.'
        : selectedProject.subtitle || '';
    }

    if (summary) {
      summary.textContent = selectedProject.summary || '';
    }

    if (image) {
      if (selectedProject.image) {
        image.hidden = false;
        image.setAttribute('src', selectedProject.image);
        image.setAttribute(
          'alt',
          selectedProject.title ? `${selectedProject.title} preview image` : 'Project preview image'
        );
      } else {
        image.hidden = true;
        image.removeAttribute('src');
        image.setAttribute('alt', '');
      }
    }

    renderTextList(highlights, selectedProject.highlights);
    renderTextList(stack, selectedProject.stack);

    if (repository) {
      if (isValidExternalHttpUrl(selectedProject.repository_url)) {
        repository.hidden = false;
        repository.setAttribute('href', selectedProject.repository_url);
      } else {
        repository.hidden = true;
        repository.removeAttribute('href');
      }
    }
  }

  syncStickyHeader();
  window.addEventListener('scroll', syncStickyHeader, { passive: true });
});
