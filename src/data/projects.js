import screenshot  from '../assets/ScreenShot002.png';
import screenshot2 from '../assets/screenshot2.jpg';
import gif0        from '../assets/VideoProject5-ezgif.com-optimize.gif';
import gif1        from '../assets/ezgif.com-video-to-gif-converter.gif';
import cheat0      from '../assets/cheat0.png';

export const YOUTUBE_VIDEO_ID = 'JwEtWKo_RZU';

// Bilingual field helper. Any text field may be a plain string (same in both
// languages) or an { es, en } pair — resolved with `pick()` from useLang().
const L = (es, en) => ({ es, en });

// `showViews: true` on a link appends the live YouTube view count when available.
export const PROJECTS = [
  {
    id: 1,
    title: 'Half Sword Quality of Life',
    category: 'Modding',
    year: '2025',
    description: L(
      'Mod para Half Sword creado mediante ingeniería inversa: cámara lenta, spawner de ítems, presets de armas y mejoras gráficas. Se inyecta una DLL para acceder a las funciones internas de Unreal Engine y del propio juego.',
      'Mod for Half Sword built through reverse engineering: slow motion, item spawner, weapon presets and graphics improvements. A DLL is injected to access the internal functions of Unreal Engine and the game itself.',
    ),
    images: [screenshot],
    tech: ['Unreal Engine 5', 'C++', L('Ingeniería inversa', 'Reverse engineering')],
    links: [
      { label: L('Código', 'Source'), url: 'https://github.com/Froidd/Half-Sword-Quality-Of-Life-Mod' },
      { label: 'Nexus Mods',          url: 'https://www.nexusmods.com/halfsword/mods/18' },
    ],
  },
  {
    id: 2,
    title: 'RandomLife Reborn',
    category: L('Videojuego', 'Game'),
    year: '2026',
    description: L(
      'Fangame de terror psicológico dedicado a los youtubers MiguelilloRL, Matiasy., Zapatos27 y Fran Luceño. La Gang siempre pareció inofensiva… hasta que descubriste la verdad. Aventura de supervivencia en primera persona con estética PSX.',
      'Psychological horror fangame dedicated to the YouTubers MiguelilloRL, Matiasy., Zapatos27 and Fran Luceño. The Gang always seemed harmless… until you discovered the truth. First-person survival adventure with a PSX aesthetic.',
    ),
    images: [screenshot2],
    tech: ['Unreal Engine 5', 'Vulkan'],
    links: [
      { label: L('Ver video', 'Watch video'), url: `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`, showViews: true },
      { label: L('Jugar', 'Play'),            url: 'https://rxfroi.itch.io/randomlife-reborn' },
    ],
  },
  {
    id: 3,
    title: 'Rogue Roll',
    category: L('Videojuego', 'Game'),
    year: '2026',
    description: L(
      'Cada vez que ruedas, tu arma cambia: puede ser un rifle de cerrojo o un revólver de chatarra. El roll también sirve para arrollar enemigos. Derrota fichas, cartas y bolas de billar, sube de nivel y llega tan lejos como puedas. Hecho en 7 días para la The Very Serious Juniper Dev Game Jam.',
      'Every time you roll, your weapon changes: it might be a bolt-action rifle or a scrap revolver. Rolling also lets you run enemies over. Defeat chips, cards and billiard balls, level up and get as far as you can. Made in 7 days for The Very Serious Juniper Dev Game Jam.',
    ),
    images: [gif0, gif1],
    tech: ['Unreal Engine 5', 'Vulkan'],
    links: [
      { label: L('Jugar', 'Play'), url: 'https://froidddd.itch.io/rogue-roll' },
    ],
  },
  {
    id: 4,
    title: 'Camp Forest Green — Surgeon',
    category: L('Ingeniería inversa', 'Reverse engineering'),
    year: '2026',
    description: L(
      'Trainer en C++ para Friday the 13th: The Game (UE4). DLL inyectable con overlay ImGui que añade ESP, auto-grab, inmortalidad y mapa en vivo, junto a un SDK dumpeado, herramientas de ingeniería inversa y proyectos auxiliares (Injector, Unlocker, Unbanner).',
      'C++ trainer for Friday the 13th: The Game (UE4). Injectable DLL with an ImGui overlay adding ESP, auto-grab, invincibility and a live map, alongside a dumped SDK, reverse-engineering tools and auxiliary projects (Injector, Unlocker, Unbanner).',
    ),
    images: [cheat0],
    tech: ['Unreal Engine 4', 'C++', 'ImGui'],
    links: [],
  },
];
