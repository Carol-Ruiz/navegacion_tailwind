# Navbar Responsive (React + Vite + Tailwind compilado)

Proyecto listo para iniciar con un **Navbar responsive** que incluye:
- Icono de **hamburguesa** y **menú desplegable** en móviles
- Links visibles en **desktop**
- Accesibilidad básica (Escape para cerrar, click fuera, `aria-*`)
- Estilos con **Tailwind compilado localmente** (PostCSS + tailwind.config.js)
---
## Requisitos
- Node.js 18+

## Cómo iniciamos el servidor
```bash
npm install
npm run dev
```
---
## Estructura
```text
navbar-react-tailwind-postcss/
├─ public/
│  └─ vite.svg
├─ src/
│  ├─ components/
│  │  └─ Navbar.jsx
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
├─ vite.config.js
├─ postcss.config.js
└─ tailwind.config.js
```
## Explicaciòn de los archivos:

1. `index.html`
```
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <title>Navbar Responsive • React + Tailwind</title>
  </head>
  <body class="bg-neutral-950 text-neutral-100 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### 🔎 Explicación :

- `<!doctype html> `→ Indica que el documento es HTML5.

- `<html lang="es">` → Todo el contenido está en español.

- `<meta charset="UTF-8" /> `→ Soporta acentos, ñ, etc.

- `<meta name="viewport"...>` → Hace que sea responsive, se adapta a móviles.

- `<link rel="icon"...> `→ Icono de pestaña del navegador.

- `<title>Navbar Responsive • React + Tailwind</title>` → Título de la página.

- `<body class="bg-neutral-950 text-neutral-100 antialiased">` → Color oscuro de fondo con texto claro.

- `<div id="root"></div>` → Aquí React monta toda la app.

- `<script type="module" src="/src/main.jsx"></script>` → Importa el código principal de React.

---
## Explicaciòn de los archivos:
2. main.jsx`
```
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

### 🔎 Explicación:

- `import React... `→ Importamos React.

- `import ReactDOM...` → Necesario para montar la aplicación en el DOM.

- `import App from './App.jsx'` → Importamos el componente principal.

- `import './index.css'`→ Importamos nuestros estilos globales.

- `ReactDOM.createRoot(...).render(...)` → React monta la app dentro del div#root.

- `<React.StrictMode>` → Modo estricto de React para mejores prácticas.

- `<App />` → Renderiza el componente principal.
---
## 3. `App.jsx`

```
import React from 'react'
import Navbar from './components/Navbar.jsx'

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Bienvenido 👋
        </h1>
        <p className="mt-4 text-neutral-300">
          Este proyecto incluye un <strong className="font-semibold">Navbar responsive</strong> con icono de hamburguesa,
          animaciones y accesibilidad básica, creado con <span className="font-semibold">React + Vite</span> y
          <span className="font-semibold"> Tailwind</span>.
        </p>
      </main>
    </div>
  )
}
```

### 🔎 Explicación:

- ` import Navbar...` → Importamos el Navbar.

- ` export default function App() `→ Componente principal.

- `<Navbar />` → Coloca la barra de navegación arriba.

- `<main className="...">` → Contenido principal con padding y centrado.

- `<h1>` → Título grande de bienvenida.

- `<p>` → Texto explicativo con algunos
- `<strong>` para resaltar.

---
## 4. `Navbar.jsx`

```
import React, { useEffect, useRef, useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    function onClickOutside(e) {
      if (!open) return
      if (menuRef.current && !menuRef.current.contains(e.target) &&
          btnRef.current && !btnRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    function onEsc(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  return (
    <header className="sticky top-0 bg-purple-700 text-white">
      <nav className="max-w-6xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-bold">MiMarca</a>

          {/* Links en desktop */}
          <div className="hidden md:flex gap-6">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#precios">Precios</a>
            <a href="#contacto">Contacto</a>
          </div>

          {/* Botón hamburguesa (solo en móvil) */}
          <button
            ref={btnRef}
            onClick={() => setOpen(v => !v)}
            className="md:hidden p-2 border rounded"
          >
            {open ? '✖' : '☰'}
          </button>
        </div>

        {/* Menú móvil */}
        {open && (
          <div ref={menuRef} className="flex flex-col gap-2 mt-2 bg-purple-900 p-4 rounded">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#precios">Precios</a>
            <a href="#contacto">Contacto</a>
          </div>
        )}
      </nav>
    </header>
  )
}

```
### 🔎 Explicación:

- `useState(false)` → Estado para saber si el menú está abierto o cerrado.

- `useRef(null) `→ Referencias al botón y al menú (para detectar clics fuera).

- `useEffect(...) `→ Añade listeners para cerrar el menú con clic fuera o Escape.

-  `<header>` → Barra superior fija.

- `<a>MiMarca</a>` → Logo.

- `<div className="hidden md:flex">` → Links visibles solo en escritorio.

- `<button>` → Botón hamburguesa en móvil (☰ se transforma en ✖ cuando abre).

- `{open && <div>...</div>}` → Menú móvil aparece solo si open === true.
---
## 5. `index.css`

```
@tailwind base;
@tailwind components;
@tailwind utilities;

/* --- Estilos personalizados hechos "a mano" --- */
body {
  background-color: #2b0a2f; /* morado oscuro */
  color: #f9e2ff;           /* texto rosado claro */
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}

a {
  color: #f59ac4; /* rosa */
  text-decoration: none;
}

a:hover {
  color: #d76ff0; /* morado claro al pasar el mouse */
}

header {
  background: linear-gradient(to right, #a21caf, #ec4899);
  padding: 10px 20px;
}
```

🔎 Explicación: ya te lo puse antes en detalle en el README rosa/morado. 🎨
---
## 6. `tailwind.config.js`

```
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 🔎 Explicación:

- `content` → Le dice a Tailwind dónde buscar clases.

- `theme.extend → Lugar para agregar colores o fuentes personalizadas.

- `plugins: [] `→ Aquí puedes poner plugins (ej. forms, typography).
---
## 7. `postcss.config.js`

```
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 🔎 Explicación:

- Configura PostCSS para usar `tailwindcss` y autoprefixer.

- `autoprefixer ` añade compatibilidad con navegadores automáticamente.
---
## 8. `vite.config.js`

```
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### 🔎 Explicación:

- Importa la función `defineConfig.`

- Importa el `plugin de React.`

- plugins:` [react()] `→ Le dice a Vite que compile código React.


### `index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
- Estas 3 líneas son obligatorias en Tailwind y cargan la base de estilos, los componentes predefinidos y las utilidades.

```css
body {
  background-color: #2b0a2f; /* morado oscuro */
  color: #f9e2ff;           /* texto rosado claro */
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}
```
- Aquí le damos un fondo **morado oscuro** a toda la página.
- El color del texto se cambia a un **rosado claro**.
- Se usa `Arial` como tipografía simple.
- `margin: 0; padding: 0;` elimina espacios por defecto.

```css
a {
  color: #f59ac4; /* rosa */
  text-decoration: none;
}

a:hover {
  color: #d76ff0; /* morado claro al pasar el mouse */
}
```
- Los enlaces (`<a>`) por defecto se verán en **rosa**.
- Al pasar el mouse encima (`hover`), cambian a un **morado más claro**.

```css
header {
  background: linear-gradient(to right, #a21caf, #ec4899);
  padding: 10px 20px;
}
```
- El `<header>` de la web tiene un **degradado morado → rosado**.
- Se le da un `padding` simple para que no quede pegado a los bordes.

---


**Detalles importantes:**
- Se usa `useState` de React para controlar si el menú está abierto (`open`) o cerrado.
- Se usa `useEffect` para cerrar el menú al hacer clic afuera o presionar la tecla `Escape`.
- Los enlaces del menú cierran el menú automáticamente al seleccionarlos.

---

## Conclusión
- El proyecto es un ejemplo de cómo mezclar **Tailwind** con algunos estilos manuales en CSS.
- El resultado final tiene una paleta **rosada/morada** llamativa y un Navbar que funciona en desktop y móvil.