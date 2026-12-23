(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     10. APPLICATION BOOTSTRAP
     ------------------------------------------------------------------------ */
  const App = {
    init() {
      if (ns.LocalizationModule) ns.LocalizationModule.init();
      if (ns.MobileNavModule) ns.MobileNavModule.init();
      if (ns.ProjectsModule) ns.ProjectsModule.init();
      if (ns.TeamModule) ns.TeamModule.init();
      if (ns.ScrollRevealModule) ns.ScrollRevealModule.init();
      if (ns.SectionNavModule) ns.SectionNavModule.init();
      if (ns.TeaserModalModule) ns.TeaserModalModule.init();
      if (ns.EmailCopyModule) ns.EmailCopyModule.init();
      if (ns.HeroVideoModule) ns.HeroVideoModule.init();
    },
  };

  App.init();
})(window.Controversia = window.Controversia || {});
