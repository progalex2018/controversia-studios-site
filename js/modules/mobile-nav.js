(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     03. MOBILE NAVIGATION MODULE
     ------------------------------------------------------------------------ */
  ns.MobileNavModule = {
    init() {
      const btn = document.getElementById('mobile-menu-btn');
      const drawer = document.getElementById('mobile-nav-drawer');
      const iconOpen = document.getElementById('mobile-menu-icon-open');
      const iconClose = document.getElementById('mobile-menu-icon-close');
      if (!btn || !drawer) return;

      const setOpen = (isOpen) => {
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        drawer.classList.toggle('hidden', !isOpen);
        if (iconOpen) iconOpen.classList.toggle('hidden', isOpen);
        if (iconClose) iconClose.classList.toggle('hidden', !isOpen);
      };

      btn.addEventListener('click', () => {
        const currentlyOpen = btn.getAttribute('aria-expanded') === 'true';
        setOpen(!currentlyOpen);
      });

      drawer.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
          setOpen(false);
        }
      });
    },
  };
})(window.Controversia = window.Controversia || {});
