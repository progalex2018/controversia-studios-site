(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     06. SCROLL REVEAL MODULE
     ------------------------------------------------------------------------ */
  ns.ScrollRevealModule = {
    observer: null,

    init() {
      if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              this.observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );

      this.observeAll();
    },

    observeAll() {
      if (!this.observer) return;
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        this.observer.observe(el);
      });
    },
  };
})(window.Controversia = window.Controversia || {});
