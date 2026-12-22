(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     04. PROJECTS & STUDIO CHANNELS MODULE (Cached DOM, In-Place i18n)
     ------------------------------------------------------------------------ */
  ns.ProjectsModule = {
    refs: [],

    init() {
      this.mountProjects();
      this.renderStudioChannels();
    },

    mountProjects() {
      const container = document.getElementById('projects-container');
      if (!container) return;

      const pick = (v) => ns.LocalizationModule.pick(v);
      const t = (k) => ns.LocalizationModule.t(k);

      container.innerHTML = ns.CONFIG.projects
        .map((project) => {
          const fallbackThumb =
            project.thumbnailFallback ||
            'https://placehold.co/1200x675/111111/D4D4D4?text=Project+Thumbnail';

          const channelsHtml = (project.channels || [])
            .map(
              (ch) => `
              <a href="${ch.url}" target="_blank" rel="noopener noreferrer"
                class="project-channel-pill inline-flex items-center gap-2 px-3 py-2 rounded-lg font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-primary)]">
                ${ns.SocialIcons.get(ch.label, 'w-3.5 h-3.5')}
                <span>${ch.label}</span>
              </a>
            `
            )
            .join('');

          return `
            <article data-project-card="${project.id}" class="modern-card reveal rounded-2xl overflow-hidden">
              <div class="grid grid-cols-1 lg:grid-cols-12">
                <!-- 16:9 Key Art Thumbnail & Teaser Trigger -->
                <button type="button" data-open-teaser="${project.id}"
                  aria-label="${t('games.watchTeaser')} — ${pick(project.title)}"
                  class="game-banner-trigger group relative lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[340px] w-full overflow-hidden bg-[#080808] text-left focus:outline-none">
                  <img
                    src="${project.thumbnail}"
                    alt="${pick(project.thumbnailAlt)}"
                    loading="lazy"
                    decoding="async"
                    onerror="this.onerror=null;this.src='${fallbackThumb}';"
                    class="banner-thumb w-full h-full object-cover block"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/20 to-transparent"></div>

                  <!-- Corner Reticles -->
                  <span class="pointer-events-none absolute top-3.5 left-3.5 w-3 h-3 border-t border-l border-white/40" aria-hidden="true"></span>
                  <span class="pointer-events-none absolute top-3.5 right-3.5 w-3 h-3 border-t border-r border-white/40" aria-hidden="true"></span>
                  <span class="pointer-events-none absolute bottom-3.5 left-3.5 w-3 h-3 border-b border-l border-white/40" aria-hidden="true"></span>
                  <span class="pointer-events-none absolute bottom-3.5 right-3.5 w-3 h-3 border-b border-r border-white/40" aria-hidden="true"></span>

                  <!-- Watch Teaser Action Pill -->
                  <div class="teaser-pill absolute bottom-4 left-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#080808]/80 border border-[var(--hairline-accent)] text-[var(--text-primary)] font-mono text-[10px] tracking-[0.2em] uppercase">
                    <span aria-hidden="true">&#9654;</span>
                    <span data-field="watchTeaser">${t('games.watchTeaser')}</span>
                  </div>
                </button>

                <!-- Project Editorial Details -->
                <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <p data-field="genre" class="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--accent)] mb-2">
                      ${pick(project.genre)}
                    </p>
                    <h3 data-field="title" class="font-display font-semibold text-2xl sm:text-3xl tracking-[0.02em] text-[var(--text-primary)] mb-3.5">
                      ${pick(project.title)}
                    </h3>
                    <p data-field="description" class="font-sans font-normal text-sm text-[var(--text-secondary)] leading-[1.75]">
                      ${pick(project.description)}
                    </p>

                    <!-- Development Status & Platform -->
                    <div class="mt-5 pt-4 border-t border-[var(--hairline)] grid grid-cols-2 gap-4">
                      <div>
                        <p data-field="statusHeading" class="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--text-secondary)] mb-1">
                          ${t('games.statusLabel')}
                        </p>
                        <p data-field="statusValue" class="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--text-primary)]">
                          ${pick(project.telemetry.status)}
                        </p>
                      </div>
                      <div>
                        <p data-field="platformHeading" class="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--text-secondary)] mb-1">
                          ${t('games.platformLabel')}
                        </p>
                        <p class="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--text-primary)]">
                          ${project.telemetry.platforms}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="pt-5 border-t border-[var(--hairline)]">
                    <p data-field="channelsHeading" class="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--text-secondary)] mb-3">
                      ${t('games.channelsLabel')}
                    </p>
                    <div class="flex flex-wrap gap-2">
                      ${channelsHtml}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      // Cache element references so language switches never re-decode images
      this.refs = ns.CONFIG.projects
        .map((project) => {
          const card = container.querySelector(`[data-project-card="${project.id}"]`);
          if (!card) return null;
          return {
            project,
            trigger: card.querySelector('[data-open-teaser]'),
            img: card.querySelector('img'),
            watchTeaser: card.querySelector('[data-field="watchTeaser"]'),
            genre: card.querySelector('[data-field="genre"]'),
            title: card.querySelector('[data-field="title"]'),
            description: card.querySelector('[data-field="description"]'),
            statusHeading: card.querySelector('[data-field="statusHeading"]'),
            statusValue: card.querySelector('[data-field="statusValue"]'),
            platformHeading: card.querySelector('[data-field="platformHeading"]'),
            channelsHeading: card.querySelector('[data-field="channelsHeading"]'),
          };
        })
        .filter(Boolean);

      ns.ScrollRevealModule.observeAll();
    },

    updateLocale() {
      const pick = (v) => ns.LocalizationModule.pick(v);
      const t = (k) => ns.LocalizationModule.t(k);

      this.refs.forEach((r) => {
        const titleText = pick(r.project.title);
        const watchText = t('games.watchTeaser');
        if (r.trigger) r.trigger.setAttribute('aria-label', `${watchText} — ${titleText}`);
        if (r.img) r.img.alt = pick(r.project.thumbnailAlt);
        if (r.watchTeaser) r.watchTeaser.textContent = watchText;
        if (r.genre) r.genre.textContent = pick(r.project.genre);
        if (r.title) r.title.textContent = titleText;
        if (r.description) r.description.textContent = pick(r.project.description);
        if (r.statusHeading) r.statusHeading.textContent = t('games.statusLabel');
        if (r.statusValue) r.statusValue.textContent = pick(r.project.telemetry.status);
        if (r.platformHeading) r.platformHeading.textContent = t('games.platformLabel');
        if (r.channelsHeading) r.channelsHeading.textContent = t('games.channelsLabel');
      });
    },

    renderStudioChannels() {
      const container = document.getElementById('studio-channels');
      if (!container) return;

      container.innerHTML = ns.CONFIG.studioChannels
        .map(
          (ch) => `
          <a href="${ch.url}" target="_blank" rel="noopener noreferrer"
            class="project-channel-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-primary)]">
            ${ns.SocialIcons.get(ch.label, 'w-3.5 h-3.5')}
            <span>${ch.label}</span>
          </a>
        `
        )
        .join('');
    },
  };
})(window.Controversia = window.Controversia || {});
