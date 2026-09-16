# Froid — Portfolio

Portfolio personal de desarrollo en Unreal Engine. Sitio estático construido con React + Vite y desplegado en GitHub Pages.

## Desarrollo

```bash
npm install
npm run dev        # servidor local
npm run predeploy  # build de producción en dist/
```

El contador de visitas de YouTube en Proyectos usa la variable `VITE_YOUTUBE_API_KEY` (definida como secreto en GitHub Actions). Sin ella, el enlace se muestra sin visitas.

## Estructura

- `src/data/projects.js` — contenido de los proyectos; los textos bilingües se escriben como `L('español', 'english')`
- `src/i18n/translations.js` — textos de la interfaz en español e inglés (el idioma se guarda en `localStorage` y se detecta del navegador la primera vez)
- `src/styles/palette.js` — colores, tipografías y medidas del sistema visual
- `src/Components/Sections/` — secciones de la página
- `src/Components/UI/` — componentes reutilizables
