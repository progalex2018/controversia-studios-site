(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     11. SECTION NAVIGATION, SCROLL-SPY & DEEP-LINK REVEAL MODULE
     ------------------------------------------------------------------------ */
  ns.SectionNavModule = {
    links: [],
    sections: [],

    init() {
      const links = Array.from(document.querySelectorAll('[data-nav-link]'));
      if (!links.length) return;

      this.links = links;

      const ids = Array.from(
        new Set(
          links
            .map((a) => (a.getAttribute('href') || '').trim())
            .filter((href) => href.startsWith('#') && href.length > 1)
            .map((href) => href.slice(1))
        )
      );

      this.sections = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (!this.sections.length) return;

      // Sync immediately if the visitor landed directly on #games / #studio / #contact (e.g., from Google Search)
      this.handleHash(false);
      window.addEventListener('hashchange', () => this.handleHash(true));

      if (!('IntersectionObserver' in window)) return;

      const hero = document.getElementById('hero');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            if (hero && entry.target === hero) {
              this.setActive('');
            } else if (entry.target.id) {
              this.setActive(entry.target.id);
            }
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
      );

      if (hero) observer.observe(hero);
      this.sections.forEach((section) => observer.observe(section));
    },

    handleHash(smooth) {
      const id = (window.location.hash || '').replace(/^#/, '');
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      // Ensure deep-linked section content is visible immediately without waiting for scroll
      target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));

      if (this.sections.includes(target)) {
        this.setActive(id);
      }

      if (smooth && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },

    setActive(activeId) {
      const targetHref = activeId ? `#${activeId}` : '';
      this.links.forEach((link) => {
        const isMatch = Boolean(targetHref) && link.getAttribute('href') === targetHref;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
  };
})(window.Controversia = window.Controversia || {});
