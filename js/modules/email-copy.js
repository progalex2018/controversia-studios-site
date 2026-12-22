(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     08. ONE-CLICK EMAIL COPY MODULE (Modern Clipboard API + Fallback)
     ------------------------------------------------------------------------ */
  ns.EmailCopyModule = {
    timer: null,

    init() {
      const btn = document.getElementById('copy-email-btn');
      const emailEl = document.getElementById('studio-email');
      const statusEl = document.getElementById('copy-status');
      if (!btn || !emailEl || !statusEl) return;

      emailEl.textContent = ns.CONFIG.email;

      const showCopiedFeedback = () => {
        statusEl.classList.remove('hidden');
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          statusEl.classList.add('hidden');
        }, 2200);
      };

      const fallbackCopy = (text) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          if (document.execCommand('copy')) showCopiedFeedback();
        } catch (err) {
          console.error('Copy failed:', err);
        } finally {
          document.body.removeChild(textarea);
        }
      };

      btn.addEventListener('click', () => {
        const text = emailEl.textContent.trim();
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(showCopiedFeedback).catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      });
    },
  };
})(window.Controversia = window.Controversia || {});
