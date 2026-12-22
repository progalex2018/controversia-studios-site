(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     09. VIEWPORT-AWARE HERO VIDEO + ZERO-IDLE-COST FALLBACK CANVAS
     ------------------------------------------------------------------------ */
  ns.HeroVideoModule = {
    video: null,
    isHeroVisible: true,
    isVideoPlaying: false,
    rafId: null,

    init() {
      const heroSection = document.getElementById('hero');
      const video = document.getElementById('hero-bg-video');
      const cfg = ns.CONFIG.heroVideo;
      this.video = video;

      // Pause video & ambient canvas whenever #hero scrolls out of view
      if (heroSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              this.isHeroVisible = entry.isIntersecting;
              this.syncPlaybackState();
            });
          },
          { threshold: 0.05 }
        );
        observer.observe(heroSection);
      }

      // Pause video & ambient canvas when browser tab is hidden
      document.addEventListener('visibilitychange', () => {
        this.syncPlaybackState();
      });

      this.initFallbackCanvas();

      if (!video || !cfg || !cfg.src) return;

      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');

      let usingFallback = false;

      const onVideoReady = () => {
        video.classList.add('is-active');
        this.tryPlayVideo();
      };

      const onVideoPlaying = () => {
        this.isVideoPlaying = true;
        video.classList.add('is-active');
        // Stop the ambient canvas loop once the video covers it
        this.stopCanvasLoop();
      };

      const switchToFallback = () => {
        if (usingFallback || !cfg.fallbackSrc) {
          this.isVideoPlaying = false;
          video.classList.remove('is-active');
          this.startCanvasLoop();
          return;
        }
        usingFallback = true;
        video.src = cfg.fallbackSrc;
        video.load();
        this.tryPlayVideo();
      };

      video.addEventListener('loadeddata', onVideoReady);
      video.addEventListener('canplay', onVideoReady);
      video.addEventListener('playing', onVideoPlaying);
      video.addEventListener('error', switchToFallback);

      // Single clean network assignment after listeners are attached
      video.src = cfg.src;
      video.load();
      this.tryPlayVideo();
    },

    tryPlayVideo() {
      if (!this.video || !this.isHeroVisible || document.hidden) return;
      const p = this.video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          const unlock = () => {
            if (this.video && this.isHeroVisible && !document.hidden) {
              this.video.muted = true;
              this.video.play().catch(() => {});
            }
          };
          window.addEventListener('pointerdown', unlock, { once: true });
        });
      }
    },

    syncPlaybackState() {
      const canRun = this.isHeroVisible && !document.hidden;

      if (this.video) {
        if (canRun) {
          this.tryPlayVideo();
        } else if (!this.video.paused) {
          this.video.pause();
        }
      }

      if (canRun && !this.isVideoPlaying) {
        this.startCanvasLoop();
      } else {
        this.stopCanvasLoop();
      }
    },

    initFallbackCanvas() {
      const canvas = document.getElementById('hero-reel-fallback-canvas');
      const stage = document.getElementById('hero-reel-stage');
      if (!canvas || !stage) return;

      const ctx = canvas.getContext('2d');
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let w = 0;
      let h = 0;

      const drawFrame = (ts) => {
        const t = ts * 0.00025;
        ctx.clearRect(0, 0, w, h);

        const x1 = w * (0.28 + Math.sin(t) * 0.12);
        const y1 = h * (0.42 + Math.cos(t * 0.8) * 0.08);
        const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, Math.max(w, h) * 0.52);
        g1.addColorStop(0, 'rgba(245, 245, 245, 0.065)');
        g1.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        const x2 = w * (0.72 + Math.cos(t * 0.9) * 0.12);
        const y2 = h * (0.58 + Math.sin(t * 0.7) * 0.08);
        const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, Math.max(w, h) * 0.56);
        g2.addColorStop(0, 'rgba(160, 160, 160, 0.08)');
        g2.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);
      };

      const resize = () => {
        const rect = stage.getBoundingClientRect();
        // dpr = 1 avoids 4x GPU fill-rate cost on soft radial gradients
        w = Math.max(1, Math.floor(rect.width));
        h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        if (reducedMotion || !this.rafId) {
          drawFrame(0);
        }
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });

      if (reducedMotion) {
        drawFrame(0);
        return;
      }

      this._drawAmbient = (ts) => {
        if (this.isVideoPlaying || !this.isHeroVisible || document.hidden) {
          this.rafId = null;
          return;
        }
        drawFrame(ts);
        this.rafId = requestAnimationFrame(this._drawAmbient);
      };

      this.startCanvasLoop();
    },

    startCanvasLoop() {
      if (this.rafId || !this._drawAmbient || this.isVideoPlaying || !this.isHeroVisible || document.hidden) return;
      this.rafId = requestAnimationFrame(this._drawAmbient);
    },

    stopCanvasLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    },
  };
})(window.Controversia = window.Controversia || {});
