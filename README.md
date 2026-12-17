# Malagana — sitio pitch

Vite + React + react-router-dom + framer-motion. CSS escrito a mano (tokens + CSS Modules).

```bash
npm install
npm run dev      # http://localhost:5102
npm run build    # genera dist/
npm run preview  # sirve dist/ en el puerto 5102
```

- Datos editables en `src/data/` (`site.js`, `menu.js`, `noches.js`). Todo lo marcado `// EJEMPLO — confirmar con el negocio` debe validarse.
- Fotos en `public/images/` (recortadas de las capturas de `_instagram/`).
- Sistema de diseño: `DESIGN.md`. Guion de venta: `PITCH.md`.
- El sitio usa rutas del lado del cliente: al publicar, configura el hosting para que todas las rutas sirvan `index.html`.
