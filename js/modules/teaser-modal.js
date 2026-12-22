(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     07. PLAYABLE TEASER MODAL MODULE
     ------------------------------------------------------------------------ */
  ns.TeaserModalModule = {
    modal: null,
    closeBtn: null,
    titleEl: null,
    mediaContainer: null,
    defaultMediaHtml: '',

    init() {
      this.modal = document.getElementById('teaser-modal');
      this.closeBtn = document.getElementById('modal-close-btn');
      this.titleEl = document.getElementById('modal-project-title');
      this.mediaContainer = document.getElementById('modal-media-container');
      if (!this.modal || !this.mediaContainer) return;

      this.defaultMediaHtml = this.mediaContainer.innerHTML;

      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open-teaser]');
        if (trigger) {
          this.open(trigger.getAttribute('data-open-teaser'));
        }
      });

      if (this.closeBtn) {
        this.closeBtn.addEventListener('click', () => this.close());
      }

      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.close();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !this.modal.classList.contains('hidden')) {
          this.close();
        }
      });
    },

    open(projectId) {
      const project = ns.CONFIG.projects.find((p) => p.id === projectId);
      if (!project || !this.modal) return;

      const pick = (v) => ns.LocalizationModule.pick(v);
      if (this.titleEl) this.titleEl.textContent = pick(project.title);

      if (project.teaserVideoUrl) {
        this.mediaContainer.innerHTML = `
          <video src="${project.teaserVideoUrl}" controls autoplay playsinline class="w-full h-full object-cover"></video>
        `;
      } else {
        this.mediaContainer.innerHTML = this.defaultMediaHtml;
        const status = this.mediaContainer.querySelector('#modal-status-label');
        const headline = this.mediaContainer.querySelector('#modal-headline');
        const copy = this.mediaContainer.querySelector('#modal-copy');
        if (status) status.textContent = pick(project.telemetry.status);
        if (headline) headline.textContent = pick(project.teaserHeadline);
        if (copy) copy.textContent = pick(project.teaserCopy);
      }

      this.modal.classList.remove('hidden');
      this.modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    },

    close() {
      if (!this.modal) return;
      this.modal.classList.add('hidden');
      this.modal.classList.remove('flex');
      document.body.style.overflow = '';

      const vid = this.mediaContainer ? this.mediaContainer.querySelector('video') : null;
      if (vid) {
        vid.pause();
        vid.removeAttribute('src');
        vid.load();
      }
    },
  };
})(window.Controversia = window.Controversia || {});
