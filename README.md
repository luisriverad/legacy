# Legacy Camps · Landing (Vite + React + TypeScript)

Sitio de Legacy Camps migrado de un HTML monolítico a un proyecto modular Vite + React + TypeScript con Tailwind CSS. Diseño, copy e imágenes idénticos al original.

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm (o pnpm / yarn / bun)

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

## Comandos

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor de desarrollo con recarga en vivo |
| `npm run build`   | Compila a producción en `/dist`            |
| `npm run preview` | Sirve el build de producción localmente    |

## Estructura

```
legacy-camps/
├── index.html              # Entrada de Vite (meta tags + fuentes de Google)
├── public/
│   └── assets/             # Las 8 imágenes (hero, programas, comunidad)
├── src/
│   ├── main.tsx            # Punto de entrada de React
│   ├── App.tsx             # Composición de todas las secciones
│   ├── index.css           # Tailwind + estilos base y clases custom
│   ├── data/
│   │   └── content.ts      # TODO el contenido editable (programas, principios, etc.)
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Philosophy.tsx
│       ├── Programs.tsx
│       ├── ProgramCard.tsx
│       ├── ForWhom.tsx
│       ├── Experience.tsx
│       ├── Community.tsx
│       ├── Manifesto.tsx
│       ├── Safety.tsx
│       ├── FinalCTA.tsx
│       └── Footer.tsx
├── tailwind.config.js      # Paleta oklch y tipografías de la marca
└── vite.config.ts
```

## Dónde editar qué

- **Textos, programas, principios, momentos:** `src/data/content.ts` (un solo archivo).
- **Colores y tipografías:** `tailwind.config.js` y `src/index.css`.
- **Imágenes:** reemplaza los archivos en `public/assets/` conservando los nombres.
- **Estructura de una sección:** el componente correspondiente en `src/components/`.

## Pendientes conocidos

- **Formulario del CTA:** captura el correo en estado de React y muestra "Quedaste dentro",
  pero **aún no envía el dato a ningún lado**. Ver el `TODO` en `src/components/FinalCTA.tsx`
  para conectarlo a Formspree, un correo o tu CRM.
- **"Próximas ediciones":** las fechas están vacías en las tarjetas de programa.
- **Contacto:** el footer no incluye teléfono, correo ni redes reales todavía.
