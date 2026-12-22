(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     05. DYNAMIC TEAM MODULE (Cached DOM, In-Place i18n)
     ------------------------------------------------------------------------ */
  ns.TeamModule = {
    refs: [],

    init() {
      this.mount();
    },

    getInitials(name) {
      return (name || 'CS')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0] || '')
        .join('')
        .toUpperCase();
    },

    getGridClasses(count) {
      if (count === 1) return 'grid grid-cols-1 max-w-md gap-4';
      if (count === 2) return 'grid grid-cols-1 sm:grid-cols-2 max-w-2xl gap-4';
      if (count === 4) return 'grid grid-cols-1 sm:grid-cols-2 gap-4';
      return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4';
    },

    mount() {
      const section = document.getElementById('team-section');
      const grid = document.getElementById('team-grid');
      if (!section || !grid) return;

      const members = Array.isArray(ns.CONFIG.team) ? ns.CONFIG.team : [];
      if (!members.length) {
        section.classList.add('hidden');
        return;
      }

      section.classList.remove('hidden');
      grid.className = this.getGridClasses(members.length);

      const pick = (v) => ns.LocalizationModule.pick(v);

      grid.innerHTML = members
        .map((member, idx) => {
          const name = member.name || 'Team Member';
          const role = pick(member.title);
          const initials = this.getInitials(name);
          const fallbackAvatar =
            member.photoFallback ||
            `https://placehold.co/160x160/111111/D4D4D4?text=${encodeURIComponent(initials)}`;
          const photoSrc = member.photo || fallbackAvatar;

          const socialsHtml = (member.socials || [])
            .map(
              (s) => `
              <a href="${s.url}" target="_blank" rel="noopener noreferrer"
                aria-label="${name} on ${s.label}" title="${s.label}"
                class="project-channel-pill inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                ${ns.SocialIcons.get(s.label, 'w-3.5 h-3.5')}
              </a>
            `
            )
            .join('');

          return `
            <article data-team-idx="${idx}" class="modern-card rounded-xl p-4 h-full flex items-start gap-4">
              <div class="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-lg overflow-hidden border border-[var(--hairline)] bg-[#080808]">
                <img
                  src="${photoSrc}"
                  alt="${name}"
                  loading="lazy"
                  decoding="async"
                  onerror="this.onerror=null;this.src='${fallbackAvatar}';"
                  class="w-full h-full object-cover grayscale contrast-110 block"
                />
              </div>
              <div class="min-w-0 flex-1 h-full flex flex-col">
                <h4 class="font-display font-medium text-base sm:text-lg leading-snug text-[var(--text-primary)] break-words">
                  ${name}
                </h4>
                <p data-field="role" class="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent)] leading-relaxed mt-0.5 break-words">
                  ${role}
                </p>
                ${socialsHtml ? `<div class="mt-auto pt-3 flex flex-wrap items-center gap-1.5">${socialsHtml}</div>` : ''}
              </div>
            </article>
          `;
        })
        .join('');

      this.refs = members
        .map((member, idx) => {
          const card = grid.querySelector(`[data-team-idx="${idx}"]`);
          return card ? { member, roleEl: card.querySelector('[data-field="role"]') } : null;
        })
        .filter(Boolean);
    },

    updateLocale() {
      const pick = (v) => ns.LocalizationModule.pick(v);
      this.refs.forEach((r) => {
        if (r.roleEl) r.roleEl.textContent = pick(r.member.title);
      });
    },
  };
})(window.Controversia = window.Controversia || {});
