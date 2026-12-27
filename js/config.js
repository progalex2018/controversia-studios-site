(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     00. STUDIO CONFIGURATION (Games, Team, Showreel, Channels & i18n)
     ------------------------------------------------------------------------ */
  ns.CONFIG = {
    email: 'contact@controversiastudios.com',

    studioChannels: [
      // { label: 'Steam', url: 'https://store.steampowered.com/' },
      { label: 'Instagram', url: 'https://www.instagram.com/controversiastudios?evlk=MWFrcGg0cjVmdXBrYw==' },
      { label: 'X', url: 'https://x.com/controversiastd' },
      { label: 'TikTok', url: 'https://www.tiktok.com/@controversia.studios?_r=1&_t=ZP-9CYd3Hfc6tr' },
    ],

    // Replace `src` with your own looping showreel (e.g., "assets/videos/studio-showreel.mp4")
    heroVideo: {
      src: 'assets/videos/screensaver-game.mp4',
      fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4',
    },

    projects: [
      {
        id: 'project-01',
        thumbnail: 'assets/images/misterios-del-encanto.png',
        thumbnailFallback: 'https://placehold.co/1200x675/111111/D4D4D4?text=Project+01+%E2%80%94+In+Production',
        thumbnailAlt: {
          'en-US': 'Misterios del Encanto key art thumbnail',
          'es-PR': 'Miniatura del arte principal de Misterios del Encanto',
        },
        telemetry: {
          code: 'PRJ-01',
          status: { 'en-US': 'In Production', 'es-PR': 'En Producción' },
          platforms: 'PC / Steam',
        },
        title: { 'en-US': 'Misterios del Encanto', 'es-PR': 'Misterios del Encanto' },
        genre: {
          'en-US': 'Unannounced Debut Title',
          'es-PR': 'Título Debut Sin Anunciar',
        },
        description: {
          'en-US':
            'Our debut original title, currently in active production in Corozal, Puerto Rico. Built around deliberate mechanics, atmospheric tension, and meaningful player choice.',
          'es-PR':
            'Nuestro título debut original, actualmente en producción activa en Corozal, Puerto Rico. Construido sobre mecánicas precisas, tensión atmosférica y decisiones significativas.',
        },
        teaserVideoUrl: 'assets/videos/puerto-rico.mp4',
        teaserHeadline: {
          'en-US': 'Reveal Trailer Coming Soon',
          'es-PR': 'Tráiler de Revelación Muy Pronto',
        },
        teaserCopy: {
          'en-US':
            'Footage from Misterios del Encanto is currently under wraps. Follow its dedicated channels for the first gameplay look and development updates.',
          'es-PR':
            'El material de Misterios del Encanto sigue bajo reserva. Sigue sus canales dedicados para el primer vistazo de jugabilidad y actualizaciones.',
        },
        channels: [
          // { label: 'Steam', url: 'https://store.steampowered.com/' },
          { label: 'Instagram', url: 'https://www.instagram.com/controversiastudios?evlk=MWFrcGg0cjVmdXBrYw==' },
          // { label: 'X', url: 'https://x.com/' },
          { label: 'TikTok', url: 'https://www.tiktok.com/@controversia.studios?_r=1&_t=ZP-9CYd3Hfc6tr' },
        ],
      },
      // {
      //   id: 'project-02',
      //   thumbnail: 'assets/images/project-02.png',
      //   thumbnailFallback: 'https://placehold.co/1200x675/111111/D4D4D4?text=Project+02+%E2%80%94+In+Production',
      //   thumbnailAlt: {
      //     'en-US': 'Dimension Drifter key art thumbnail',
      //     'es-PR': 'Miniatura del arte principal de Dimension Drifter',
      //   },
      //   telemetry: {
      //     code: 'PRJ-02',
      //     status: { 'en-US': 'Pre-Production', 'es-PR': 'En Pre-Producción' },
      //     platforms: 'Android / iOS',
      //   },
      //   title: { 'en-US': 'Dimension Drifter', 'es-PR': 'Dimension Drifter' },
      //   genre: {
      //     'en-US': 'Unannounced Title',
      //     'es-PR': 'Título Sin Anunciar',
      //   },
      //   description: {
      //     'en-US':
      //       'Our second original title, currently in pre-production in Corozal, Puerto Rico. Built around fast-paced gameplay, casual engagement, and immersive worlds.',
      //     'es-PR':
      //       'Nuestro segundo título original, actualmente en pre-producción en Corozal, Puerto Rico. Construido sobre jugabilidad rápida, compromiso casual y mundos inmersivos.',
      //   },
      //   // Replace with your own reveal trailer URL (e.g., "assets/videos/project-02-teaser.mp4")
      //   teaserVideoUrl: '',
      //   teaserHeadline: {
      //     'en-US': 'Reveal Trailer Coming Soon',
      //     'es-PR': 'Tráiler de Revelación Muy Pronto',
      //   },
      //   teaserCopy: {
      //     'en-US':
      //       'Footage from Dimension Drifter is currently under wraps. Follow its dedicated channels for the first gameplay look and development updates.',
      //     'es-PR':
      //       'El material de Dimension Drifter sigue bajo reserva. Sigue sus canales dedicados para el primer vistazo de jugabilidad y actualizaciones.',
      //   },
      //   channels: [
      //     // { label: 'Google Play', url: 'https://play.google.com/' },
      //     // { label: 'App Store', url: 'https://www.apple.com/app-store/' },
      //     { label: 'Instagram', url: 'https://instagram.com/' },
      //     // { label: 'X', url: 'https://x.com/' },
      //     { label: 'TikTok', url: 'https://tiktok.com/' },
      //   ],
      // },
    ],

    // Add or remove team members freely; the grid adapts automatically.
    // Team section is hidden while this array is empty.
    team: [
      /*
      {
        name: 'Alexander Matos Gorritz',
        title: {
          'en-US': 'Creative Producer & Lead Programmer',
          'es-PR': 'Productor Creativo y Programador Principal',
        },
        photo: '',
        socials: [
          { label: 'X', url: 'https://x.com/' },
          { label: 'LinkedIn', url: 'https://linkedin.com/' },
          { label: 'GitHub', url: 'https://github.com/' },
        ],
      },
      {
        name: 'Gabriel Robles Hernandez',
        title: {
          'en-US': 'Creative Director & Lead Artist',
          'es-PR': 'Director Creativo y Artista Principal',
        },
        photo: '',
        socials: [
          { label: 'X', url: 'https://x.com/' },
          { label: 'LinkedIn', url: 'https://linkedin.com/' },
          { label: 'GitHub', url: 'https://github.com/' },
        ],
      },
      */
    ],

    i18n: {
      storageKey: 'controversia_lang',
      defaultLocale: 'en-US',
      supported: ['en-US', 'es-PR'],
      strings: {
        'en-US': {
          metaTitle: 'Controversia Studios — Independent Game Studio',
          metaDesc:
            'Controversia Studios is an independent video game studio based in Corozal, Puerto Rico. Built on the collision of ideas that shapes better, more deliberate games.',
          'nav.games': 'Games',
          'nav.studio': 'Studio',
          'nav.contact': 'Contact',
          'hero.eyebrow': 'Independent Game Studio · Puerto Rico',
          'hero.scrollCue': 'Explore Games &#8595;',
          'games.kicker': 'In Development',
          'games.heading': 'Games',
          'games.subtitle': 'Original titles built around tight mechanics, high-stakes tension, and unforgettable player moments.',
          'games.watchTeaser': 'Watch Teaser',
          'games.statusLabel': 'Status',
          'games.platformLabel': 'Platform',
          'games.channelsLabel': 'Follow Project',
          'studio.kicker': 'About',
          'studio.heading': 'Studio',
          'studio.p1': 'Controversia Studios is an independent game studio based in Corozal, Puerto Rico.',
          'studio.p2':
            'We build focused, atmospheric games where gameplay systems and worldbuilding constantly push against each other—creating tense, responsive experiences that stay with players long after the credits roll.',
          'studio.nameKicker': 'On the Name',
          'studio.nameCopy':
            'To us, controversia is the productive collision of ideas—challenging conventions, pitting opposing perspectives against one another, and using creative friction to forge stronger mechanics, worlds, and games.',
          'studio.teamKicker': 'Crew',
          'studio.teamHeading': 'The Team',
          'contact.kicker': 'Inquiries',
          'contact.heading': 'Contact',
          'contact.copy':
            'For press, publishing, collaborations, or general inquiries, follow our studio channels.',
          'contact.copyTitle': 'Click to copy email address',
          'contact.copied': 'Copied',
          'contact.copyHint': 'Click email address to copy',
          'comingSoon.metaTitle': 'Controversia Studios — Coming Soon',
          'comingSoon.metaDesc':
            'Controversia Studios is an independent video game studio based in Corozal, Puerto Rico. Our website is coming soon.',
          'comingSoon.badge': 'Coming Soon',
          'comingSoon.copy':
            'Our website is currently in development. Original games are taking shape in Corozal, Puerto Rico—follow our channels or reach out directly for inquiries.',
          'nav.skip': 'Skip to content',
          'footer.backToTop': 'Top &#8593;',
          'notFound.metaTitle': '404 — Controversia Studios',
          'notFound.kicker': 'Error 404',
          'notFound.heading': 'Page Not Found',
          'notFound.copy': 'The page you are looking for does not exist or has been moved.',
          'notFound.cta': 'Return to Studio &#8594;',
        },
        'es-PR': {
          metaTitle: 'Controversia Studios — Estudio Independiente de Videojuegos',
          metaDesc:
            'Controversia Studios es un estudio independiente de videojuegos en Corozal, Puerto Rico. Nacido del choque de ideas que da forma a mejores juegos.',
          'nav.games': 'Juegos',
          'nav.studio': 'Estudio',
          'nav.contact': 'Contacto',
          'hero.eyebrow': 'Estudio Independiente de Videojuegos · Puerto Rico',
          'hero.scrollCue': 'Explorar Juegos &#8595;',
          'games.kicker': 'En Desarrollo',
          'games.heading': 'Juegos',
          'games.subtitle': 'Títulos originales construidos sobre mecánicas precisas, tensión constante y momentos inolvidables.',
          'games.watchTeaser': 'Ver Adelanto',
          'games.statusLabel': 'Estado',
          'games.platformLabel': 'Plataforma',
          'games.channelsLabel': 'Seguir Proyecto',
          'studio.kicker': 'Nosotros',
          'studio.heading': 'Estudio',
          'studio.p1': 'Controversia Studios es un estudio independiente de videojuegos basado en Corozal, Puerto Rico.',
          'studio.p2':
            'Creamos juegos enfocados y atmosféricos donde las mecánicas y el mundo se desafían mutuamente, dando vida a experiencias tensas y memorables que se quedan con el jugador mucho después de los créditos.',
          'studio.nameKicker': 'Sobre el Nombre',
          'studio.nameCopy':
            'Para nosotros, la controversia es el choque productivo de ideas: cuestionar convenciones, enfrentar perspectivas opuestas y usar la fricción creativa para forjar mejores mecánicas, mundos y juegos.',
          'studio.teamKicker': 'Equipo',
          'studio.teamHeading': 'El Equipo',
          'contact.kicker': 'Consultas',
          'contact.heading': 'Contacto',
          'contact.copy':
            'Para prensa, publicación, colaboraciones o consultas generales, sigue los canales del estudio.',
          'contact.copyTitle': 'Haz clic para copiar el correo electrónico',
          'contact.copied': 'Copiado',
          'contact.copyHint': 'Haz clic en el correo para copiar',
          'comingSoon.metaTitle': 'Controversia Studios — Próximamente',
          'comingSoon.metaDesc':
            'Controversia Studios es un estudio independiente de videojuegos basado en Corozal, Puerto Rico. Nuestro sitio web estará disponible muy pronto.',
          'comingSoon.badge': 'Próximamente',
          'comingSoon.copy':
            'Nuestro sitio web está actualmente en desarrollo. Juegos originales toman forma en Corozal, Puerto Rico—sigue nuestros canales o escríbenos directamente para consultas.',
          'nav.skip': 'Ir al contenido',
          'footer.backToTop': 'Arriba &#8593;',
          'notFound.metaTitle': '404 — Controversia Studios',
          'notFound.kicker': 'Error 404',
          'notFound.heading': 'Página No Encontrada',
          'notFound.copy': 'La página que buscas no existe o fue movida.',
          'notFound.cta': 'Volver al Estudio &#8594;',
        },
      },
    },
  };
})(window.Controversia = window.Controversia || {});
