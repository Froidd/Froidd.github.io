// UI copy for every supported language. Project text lives next to each
// project in src/data/projects.js as { es, en } pairs.
export const DICT = {
  es: {
    meta: {
      title: 'Froid — Desarrollador Unreal Engine',
      description: 'Froid — Desarrollador Unreal Engine. Blueprints, C++, optimización de rendimiento y modding mediante ingeniería inversa.',
    },
    nav: {
      about: 'Sobre mí', projects: 'Proyectos', contact: 'Contacto',
      home: 'Ir al inicio', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', language: 'Idioma',
    },
    hero: {
      available: 'Disponible para proyectos · 2026',
      role: 'Desarrollador Unreal Engine',
      description:
        'Especializado en Blueprints, optimización de rendimiento y modding mediante ingeniería inversa. Más de cinco años construyendo experiencias interactivas en Unreal Engine.',
      viewProjects: 'Ver proyectos',
      contact: 'Contactar',
      facts: [
        { value: '5+',      label: 'Años con Unreal Engine' },
        { value: '1.000+',  label: 'Horas de desarrollo'    },
        { value: 'UE 5.4+', label: 'Blueprints · C++'       },
      ],
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Construyendo en Unreal Engine desde 2021.',
      p1: 'Más de cinco años de experiencia desarrollando experiencias interactivas y entornos virtuales dentro de Unreal Engine.',
      p2: 'Me especializo en Blueprints, animación y optimización de rendimiento, con experiencia adicional en modding mediante ingeniería inversa: inyección de DLL, SDK dumping y acceso a las funciones internas del motor.',
      skillsLabel: 'Habilidades',
      skills: [
        'Blueprints y scripting visual',
        'C++ e ingeniería inversa',
        'Optimización de rendimiento',
        'Iluminación y renderizado — Lumen, Nanite',
        'Materiales y simulación física',
        'Realidad virtual y multijugador',
      ],
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'Trabajo seleccionado.',
      subtitle: 'Proyectos publicados y personales desarrollados con Unreal Engine.',
      views: 'visitas',
      image: 'Imagen',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Trabajemos juntos.',
      subtitle: 'Abierto a colaboraciones y proyectos de desarrollo de videojuegos.',
      form: {
        title: 'Contactarme', name: 'Nombre', email: 'Email', subject: 'Asunto', message: 'Mensaje',
        send: 'Enviar', sending: 'Enviando…', sent: 'Mensaje enviado. Te responderé pronto.',
        error: 'No se pudo enviar. Escríbeme directamente a',
      },
    },
    footer: { role: 'Desarrollador Unreal Engine' },
  },

  en: {
    meta: {
      title: 'Froid — Unreal Engine Developer',
      description: 'Froid — Unreal Engine Developer. Blueprints, C++, performance optimization and modding through reverse engineering.',
    },
    nav: {
      about: 'About', projects: 'Projects', contact: 'Contact',
      home: 'Back to top', openMenu: 'Open menu', closeMenu: 'Close menu', language: 'Language',
    },
    hero: {
      available: 'Available for projects · 2026',
      role: 'Unreal Engine Developer',
      description:
        'Specialized in Blueprints, performance optimization and modding through reverse engineering. Over five years building interactive experiences in Unreal Engine.',
      viewProjects: 'View projects',
      contact: 'Get in touch',
      facts: [
        { value: '5+',      label: 'Years with Unreal Engine' },
        { value: '1,000+',  label: 'Hours of development'     },
        { value: 'UE 5.4+', label: 'Blueprints · C++'         },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'Building in Unreal Engine since 2021.',
      p1: 'Over five years of experience developing interactive experiences and virtual environments inside Unreal Engine.',
      p2: 'I specialize in Blueprints, animation and performance optimization, with additional experience in modding through reverse engineering: DLL injection, SDK dumping and access to the engine\'s internal functions.',
      skillsLabel: 'Skills',
      skills: [
        'Blueprints and visual scripting',
        'C++ and reverse engineering',
        'Performance optimization',
        'Lighting and rendering — Lumen, Nanite',
        'Materials and physics simulation',
        'Virtual reality and multiplayer',
      ],
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected work.',
      subtitle: 'Published and personal projects built with Unreal Engine.',
      views: 'views',
      image: 'Image',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let\'s work together.',
      subtitle: 'Open to collaborations and game development projects.',
      form: {
        title: 'Contact me', name: 'Name', email: 'Email', subject: 'Subject', message: 'Message',
        send: 'Send', sending: 'Sending…', sent: 'Message sent. I\'ll get back to you soon.',
        error: 'Could not send it. Email me directly at',
      },
    },
    footer: { role: 'Unreal Engine Developer' },
  },
};

export const LANGS = Object.keys(DICT);
export const DEFAULT_LANG = 'es';
