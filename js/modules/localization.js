(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     02. LOCALIZATION MODULE (en-US / es-PR — In-Place Text Updates)
     ------------------------------------------------------------------------ */
  ns.LocalizationModule = {
    currentLocale: ns.CONFIG.i18n.defaultLocale,

    init() {
      this.currentLocale = this.detectInitialLocale();
      document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-lang-btn');
          if (target) this.setLocale(target);
        });
      });
      this.apply();
    },

    detectInitialLocale() {
      try {
        const saved = localStorage.getItem(ns.CONFIG.i18n.storageKey);
        if (saved && ns.CONFIG.i18n.supported.includes(saved)) return saved;
      } catch (err) {
        // Ignore storage restrictions
      }
      const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
      return browserLang.startsWith('es') ? 'es-PR' : ns.CONFIG.i18n.defaultLocale;
    },

    setLocale(locale) {
      if (!ns.CONFIG.i18n.supported.includes(locale) || locale === this.currentLocale) return;
      this.currentLocale = locale;
      try {
        localStorage.setItem(ns.CONFIG.i18n.storageKey, locale);
      } catch (err) {
        // Ignore storage restrictions
      }
      this.apply();
      if (ns.ProjectsModule) ns.ProjectsModule.updateLocale();
      if (ns.TeamModule) ns.TeamModule.updateLocale();
    },

    t(key) {
      const dict = ns.CONFIG.i18n.strings[this.currentLocale] || ns.CONFIG.i18n.strings[ns.CONFIG.i18n.defaultLocale];
      return dict[key] || ns.CONFIG.i18n.strings[ns.CONFIG.i18n.defaultLocale][key] || key;
    },

    pick(val) {
      if (typeof val === 'string') return val;
      if (!val || typeof val !== 'object') return '';
      return val[this.currentLocale] || val[ns.CONFIG.i18n.defaultLocale] || Object.values(val)[0] || '';
    },

    apply() {
      document.documentElement.lang = this.currentLocale;
      const titleKey = document.documentElement.getAttribute('data-meta-title-key') || 'metaTitle';
      const descKey = document.documentElement.getAttribute('data-meta-desc-key') || 'metaDesc';
      document.title = this.t(titleKey);

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', this.t(descKey));

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = this.t(el.getAttribute('data-i18n'));
      });

      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        el.innerHTML = this.t(el.getAttribute('data-i18n-html'));
      });

      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        el.setAttribute('title', this.t(el.getAttribute('data-i18n-title')));
      });

      document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
        const active = btn.getAttribute('data-lang-btn') === this.currentLocale;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('text-[var(--accent)]', active);
        btn.classList.toggle('text-[var(--text-secondary)]', !active);
      });
    },
  };
})(window.Controversia = window.Controversia || {});
