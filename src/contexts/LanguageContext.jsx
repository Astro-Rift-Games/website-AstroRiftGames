import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe ser usado dentro de LanguageProvider');
  }
  return context;
};

// Traducciones completas
const translations = {
  es: {
    nav: {
      games: "Juegos",
      studio: "Estudio",
      services: "Servicios",
      contact: "Contacto",
      playSlash: "Jugar Slash 'em Out",
      followUs: "Seguinos en:",
      primaryLabel: "Navegación principal",
      sectionLabel: "Secciones",
      homeLabel: "Ir al inicio",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      switchLanguage: "ES / EN: cambiar a inglés"
    },
    hero: {
      headlineLine1: "Juegos originales.",
      headlineLine2: "Experiencias interactivas.",
      supportingText: "Creamos juegos para jugadores y experiencias a medida para marcas, estudios y equipos.",
      viewGames: "Ver juegos",
      viewServices: "Ver servicios",
      latestReleaseLabel: "Último lanzamiento:",
      latestReleaseTitle: "Slash 'em Out en Google Play",
      videoLabel: "Gameplay de Slash 'em Out",
      playVideo: "Reproducir video",
      pauseVideo: "Pausar video"
    },
    about: {
      eyebrow: "Estudio",
      title: "Un estudio independiente que hace juegos propios y para otros",
      description: "Creamos juegos originales con foco en el gameplay y la atmósfera. Esa misma experiencia es la que ponemos en los proyectos de otros estudios, marcas y equipos.",
      facts: {
        games: {
          label: "Juegos publicados",
          value: "Slash 'em Out!, Project C.O.R.V.U.S. y Müecas Game."
        },
        technology: {
          label: "Tecnología",
          value: "Unity y C#."
        },
        collaboration: {
          label: "Cómo colaboramos",
          value: "Desde un prototipo o un sistema puntual hasta el desarrollo completo."
        }
      }
    },
    services: {
      eyebrow: "Servicios",
      title: "También hacemos juegos para marcas, estudios y equipos",
      subtitle: "Podemos encargarnos del proyecto completo o sumarnos al tuyo.",
      items: {
        custom: {
          title: "Desarrollo de juegos a medida",
          description: "Diseñamos y desarrollamos tu juego desde cero, según tus objetivos creativos, técnicos y comerciales."
        },
        advergames: {
          title: "Advergames y experiencias de marca",
          description: "Juegos promocionales y experiencias interactivas para que el público juegue con tu marca en lugar de solo verla."
        },
        production: {
          title: "Unity y soporte de producción",
          description: "Outsourcing para equipos en desarrollo: prototipos, sistemas de gameplay y features en Unity y C# listas para producción."
        }
      },
      cta: "Contanos tu proyecto"
    },
    projects: {
      eyebrow: "Juegos",
      title: "Nuestros juegos",
      subtitle: "El último lanzamiento y nuestros proyectos anteriores.",
      latestRelease: "Último lanzamiento",
      otherProjects: "Otros proyectos",
      watchTrailer: "Ver tráiler",
      viewOnItch: "Ver en itch.io",
      facts: {
        genre: "Género",
        status: "Estado",
        statusVal: "Lanzado",
        platform: "Plataforma",
        platformVal: "Android"
      },
      games: {
        corvus: {
          title: "Project C.O.R.V.U.S.",
          description: "Un thriller de supervivencia en 2D con foco en la tensión, la atmósfera y la historia.",
          genre: "Terror de supervivencia, 2D"
        },
        muecas: {
          title: "Müecas Game",
          description: "Un endless runner de supervivencia en 2D: aguantá lo más que puedas y volvé a intentarlo.",
          genre: "Corredor infinito, 2D"
        },
        slash: {
          title: "Slash 'em Out!",
          hook: "Moverse es atacar.",
          description: "Cada salto elimina enemigos, así que cada salto cuenta. Un juego de acción casual que mezcla reflejos, estrategia y un ritmo frenético.",
          genre: "Acción casual, 2D",
          storeLabel: "Disponible en Google Play",
          storeUrl: "https://play.google.com/store/apps/details?id=com.astroriftgames.slashemout",
          storeBadge: "/images/google-play-badge.svg",
          watchTrailerOnYoutube: "Ver tráiler de Slash 'em Out en YouTube",
          screenshots: {
            forest: "Combo en el bosque de bambú",
            cave: "Nivel de la cueva de hielo",
            boss: "Enfrentamiento con una araña mecánica"
          }
        }
      }
    },
    contact: {
      eyebrow: "Contacto",
      title: "Construyamos algo juntos",
      subtitle: "Proyectos, outsourcing, publishing o prensa: contanos qué necesitás.",
      directEmail: "También podés escribirnos a",
      error: "No pudimos enviar tu mensaje. Probá de nuevo o escribinos a",
      form: {
        name: "Nombre",
        email: "Email",
        message: "Mensaje",
        filesHint: "Si tenés un brief o referencias, pegá el link en el mensaje.",
        sendMessage: "Enviar mensaje",
        sending: "Enviando..."
      },
      success: {
        title: "Recibimos tu mensaje",
        description: "Te vamos a responder al email que nos dejaste.",
        sendAnother: "Enviar otro mensaje"
      }
    },
    footer: {
      backToTop: "\u2191 Volver arriba",
      tagline: "Juegos indie y experiencias interactivas.",
      linksLabel: "Enlaces del pie de página",
      contactLabel: "Contacto",
      copyright: "Todos los derechos reservados."
    },
    common: {
      astroRiftGames: "Somos Astro Rift Games"
    }
  },
  
  en: {
    nav: {
      games: "Games",
      studio: "Studio",
      services: "Services",
      contact: "Contact",
      playSlash: "Play Slash 'em Out",
      followUs: "Follow us:",
      primaryLabel: "Primary navigation",
      sectionLabel: "Sections",
      homeLabel: "Go to home",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchLanguage: "ES / EN: switch to Spanish"
    },
    hero: {
      headlineLine1: "Original games.",
      headlineLine2: "Custom interactive experiences.",
      supportingText: "We create games for players and interactive projects for brands, studios and teams.",
      viewGames: "View Games",
      viewServices: "View Services",
      latestReleaseLabel: "Latest release:",
      latestReleaseTitle: "Slash 'em Out on Google Play",
      videoLabel: "Slash 'em Out gameplay",
      playVideo: "Play video",
      pauseVideo: "Pause video"
    },
    about: {
      eyebrow: "Studio",
      title: "An independent studio making its own games and games for others",
      description: "We create original games with a focus on gameplay and atmosphere. We bring that same experience to projects for other studios, brands and teams.",
      facts: {
        games: {
          label: "Published games",
          value: "Slash 'em Out!, Project C.O.R.V.U.S. and Müecas Game."
        },
        technology: {
          label: "Technology",
          value: "Unity and C#."
        },
        collaboration: {
          label: "How we collaborate",
          value: "From a prototype or a single system to full development."
        }
      }
    },
    services: {
      eyebrow: "Services",
      title: "We also make games for brands, studios and teams",
      subtitle: "We can take on the whole project or join yours.",
      items: {
        custom: {
          title: "Custom game development",
          description: "We design and build your game from scratch around your creative, technical and business goals."
        },
        advergames: {
          title: "Advergames and branded experiences",
          description: "Promotional games and interactive experiences that let people play with your brand instead of just seeing it."
        },
        production: {
          title: "Unity and production support",
          description: "Outsourcing for teams in development: prototypes, gameplay systems and production-ready features in Unity and C#."
        }
      },
      cta: "Tell us about your project"
    },
    projects: {
      eyebrow: "Games",
      title: "Our games",
      subtitle: "Our latest release and previous projects.",
      latestRelease: "Latest release",
      otherProjects: "Other projects",
      watchTrailer: "Watch trailer",
      viewOnItch: "View on itch.io",
      facts: {
        genre: "Genre",
        status: "Status",
        statusVal: "Released",
        platform: "Platform",
        platformVal: "Android"
      },
      games: {
        corvus: {
          title: "Project C.O.R.V.U.S.",
          description: "A 2D survival thriller focused on tension, atmosphere and story.",
          genre: "Survival horror, 2D"
        },
        muecas: {
          title: "Müecas Game",
          description: "A 2D survival endless runner: last as long as you can, then try again.",
          genre: "Endless runner, 2D"
        },
        slash: {
          title: "Slash 'em Out!",
          hook: "Moving is attacking.",
          description: "Every jump takes out enemies, so every jump counts. A casual action game that mixes reflexes, strategy and a frenetic pace.",
          genre: "Casual action, 2D",
          storeLabel: "Get it on Google Play",
          storeUrl: "https://play.google.com/store/apps/details?id=com.astroriftgames.slashemout",
          storeBadge: "/images/google-play-badge.svg",
          watchTrailerOnYoutube: "Watch the Slash 'em Out trailer on YouTube",
          screenshots: {
            forest: "Combo in the bamboo forest",
            cave: "Ice cave level",
            boss: "Facing a mechanical spider"
          }
        }
      }
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s build something together",
      subtitle: "Projects, outsourcing, publishing or press: tell us what you need.",
      directEmail: "You can also write to us at",
      error: "We couldn’t send your message. Try again or write to us at",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        filesHint: "If you have a brief or references, paste the link in your message.",
        sendMessage: "Send message",
        sending: "Sending..."
      },
      success: {
        title: "We got your message",
        description: "We’ll reply to the email address you gave us.",
        sendAnother: "Send another message"
      }
    },
    footer: {
      backToTop: "\u2191 Back to top",
      tagline: "Indie games & interactive experiences.",
      linksLabel: "Footer links",
      contactLabel: "Contact",
      copyright: "All rights reserved."
    },
    common: {
      astroRiftGames: "We are Astro Rift Games"
    }
  }
};

export const LanguageProvider = ({ children }) => {
  // Detectar idioma inicial
  const getInitialLanguage = () => {
    const savedLang = localStorage.getItem('preferred-language');
    if (savedLang && (savedLang === 'es' || savedLang === 'en')) {
      return savedLang;
    }
    const browserLang = navigator.language.split('-')[0];
    return browserLang === 'en' ? 'en' : 'es';
  };

  const [currentLanguage, setCurrentLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem('preferred-language', currentLanguage);
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[currentLanguage];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  const value = {
    currentLanguage,
    toggleLanguage,
    t,
    isSpanish: currentLanguage === 'es',
    isEnglish: currentLanguage === 'en'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
