/* ==========================================================================
   Mouli Arora — Personal Portfolio Interactions
   Clean, lightweight, accessible vanilla JavaScript
   ========================================================================== */

(() => {
  'use strict';

  const body = document.body;
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const toast = document.getElementById('toast');
  const currentYear = document.getElementById('currentYear');

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Reading Progress Line
     ------------------------------------------------------------------------ */
  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min((scrollY / maxScroll) * 100, 100) : 0;
      scrollProgress.style.width = `${progress}%`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setDrawerState(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isExpanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) {
        setDrawerState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Link Highlighting on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === activeId);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Welcome Screen Gate & Staggered Portfolio Entrance
     ------------------------------------------------------------------------ */
  const welcomeScreen = document.getElementById('welcomeScreen');
  const enterPortfolioBtn = document.getElementById('enterPortfolioBtn');
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealsInitialized = false;

  function initScrollReveals() {
    if (revealsInitialized) return;
    revealsInitialized = true;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  function dismissWelcome(immediate = false) {
    if (!welcomeScreen) {
      initScrollReveals();
      return;
    }

    body.classList.remove('is-welcoming');
    if (immediate) {
      welcomeScreen.style.display = 'none';
      welcomeScreen.setAttribute('aria-hidden', 'true');
      initScrollReveals();
      return;
    }

    welcomeScreen.classList.add('is-leaving');
    welcomeScreen.setAttribute('aria-hidden', 'true');

    setTimeout(() => {
      initScrollReveals();
    }, 180);

    setTimeout(() => {
      welcomeScreen.style.display = 'none';
    }, 980);
  }

  // Skip the welcome screen automatically if linking straight to a specific section
  const hasDirectSectionHash =
    window.location.hash &&
    window.location.hash !== '#hero' &&
    Boolean(document.querySelector(window.location.hash));

  if (welcomeScreen && !hasDirectSectionHash) {
    body.classList.add('is-welcoming');
    if (enterPortfolioBtn) {
      enterPortfolioBtn.addEventListener('click', () => dismissWelcome(false));
    }
    document.addEventListener('keydown', (event) => {
      if (
        body.classList.contains('is-welcoming') &&
        (event.key === 'Enter' || event.key === 'Escape') &&
        document.activeElement !== enterPortfolioBtn
      ) {
        dismissWelcome(false);
      }
    });
  } else {
    dismissWelcome(true);
  }

  /* ------------------------------------------------------------------------
     Interactive "Currently Exploring" Expandable Cards
     ------------------------------------------------------------------------ */
  const exploreCards = Array.from(document.querySelectorAll('[data-explore-card]'));

  function toggleExploreCard(card) {
    const isCurrentlyActive = card.classList.contains('is-active');
    card.classList.toggle('is-active', !isCurrentlyActive);
    card.setAttribute('aria-expanded', String(!isCurrentlyActive));
  }

  exploreCards.forEach((card) => {
    card.addEventListener('click', () => toggleExploreCard(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleExploreCard(card);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Graceful Placeholder Link Feedback for Project Slots
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-placeholder-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        event.preventDefault();
        const label = link.getAttribute('data-placeholder-link') || 'link';
        showToast(`Placeholder ${label} — update it in index.html when your project is ready.`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     One-Click Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'mouliarora07@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copied!';
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      } finally {
        setTimeout(() => {
          if (copyEmailLabel) copyEmailLabel.textContent = 'Copy Email';
        }, 2000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Contact Modal (mailto draft composer)
     ------------------------------------------------------------------------ */
  const contactModal = document.getElementById('contactModal');
  const openContactModal = document.getElementById('openContactModal');
  const closeContactModal = document.getElementById('closeContactModal');
  const contactForm = document.getElementById('contactForm');
  let lastFocusedElement = null;

  function openModal(overlay, focusSelector) {
    if (!overlay) return;
    lastFocusedElement = document.activeElement;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    const focusTarget = focusSelector ? overlay.querySelector(focusSelector) : overlay.querySelector('button');
    if (focusTarget) {
      setTimeout(() => focusTarget.focus(), 60);
    }
  }

  function closeModal(overlay) {
    if (!overlay || !overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (openContactModal && contactModal) {
    openContactModal.addEventListener('click', () => openModal(contactModal, '#senderName'));
  }

  if (closeContactModal && contactModal) {
    closeContactModal.addEventListener('click', () => closeModal(contactModal));
  }

  if (contactModal) {
    contactModal.addEventListener('click', (event) => {
      if (event.target === contactModal) closeModal(contactModal);
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      // Update this recipient email when you add your real email address
      const recipient = copyEmailBtn
        ? copyEmailBtn.getAttribute('data-email')
        : 'mouliarora07@gmail.com';

      const subject = encodeURIComponent(`Hello from ${name} — Portfolio`);
      const bodyText = encodeURIComponent(
        `Hi Mouli,\n\n${message}\n\nBest,\n${name}\n(${email})`
      );

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${bodyText}`;
      closeModal(contactModal);
      contactForm.reset();
      showToast('Opening your email app with your message...');
    });
  }

  /* ------------------------------------------------------------------------
     Gallery Lightbox (Beyond Technology)
     ------------------------------------------------------------------------ */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!lightboxModal || !lightboxImg) return;
      lightboxImg.src = trigger.getAttribute('data-lightbox-src') || '';
      lightboxImg.alt = trigger.getAttribute('data-lightbox-title') || '';
      if (lightboxTitle) lightboxTitle.textContent = trigger.getAttribute('data-lightbox-title') || '';
      if (lightboxCaption) lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';
      openModal(lightboxModal, '#closeLightbox');
    });
  });

  if (closeLightbox && lightboxModal) {
    closeLightbox.addEventListener('click', () => closeModal(lightboxModal));
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (event) => {
      if (event.target === lightboxModal) closeModal(lightboxModal);
    });
  }

  /* ------------------------------------------------------------------------
     Global Escape Key Handling
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal(contactModal);
      closeModal(lightboxModal);
      setDrawerState(false);
    }
  });
})();
