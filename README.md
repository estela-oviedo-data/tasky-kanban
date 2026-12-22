# Tasky Kanban

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=for-the-badge) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=for-the-badge) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)

Tablero Kanban para organizar tareas: arrastrá tarjetas entre Pendiente, En progreso y Hecho. Prioridades por color, barra de progreso y guardado automático.

**🔗 Demo en vivo:** https://estela-oviedo-data.github.io/tasky-kanban/

![Captura de Tasky Kanban en escritorio](images/captura-escritorio.png)

## ✨ Funcionalidades

- Drag & Drop nativo de HTML5
- Botones ← → como alternativa accesible al arrastre
- Prioridad baja, media o alta con colores
- Barra de progreso de tareas hechas
- Guardado automático en localStorage

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid, animaciones, diseño responsive)
- JavaScript moderno (ES6+), sin frameworks ni librerías
- Fuentes de Google Fonts: Manrope

## 🧠 Lo que practiqué

- Estado de la app en un array + función `render()`
- Drag and Drop API
- Escapar HTML para evitar XSS
- CRUD en el frontend
- `backdrop-filter` (glassmorphism)

## 🎨 Diseño

- **Paleta:** Degradado violeta `#6A4CFF` → celeste `#00C2FF` con notas `#A8F0D1`, `#FFE08A`, `#FF9AB8`
- **Tipografía:** Manrope
- Responsive desde 360 px, foco visible con teclado y respeto por `prefers-reduced-motion`.

<img src="images/captura-movil.png" alt="Vista en celular" width="260">

## 📁 Estructura

```
tasky-kanban/
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/main.js
├── docs/DOCUMENTACION.md
├── images/              # capturas
├── tests/               # pruebas automáticas
└── version_history/CHANGELOG.md
```

## ▶️ Cómo verlo

1. Descargá o cloná el repositorio: `git clone https://github.com/estela-oviedo-data/tasky-kanban.git`
2. Abrí `index.html` con doble clic, o usá la extensión **Live Server** de VS Code.

## ✅ Pruebas

Con Node.js instalado, desde la carpeta del proyecto:

```bash
node --test tests/test_estructura.mjs
```

Verifica SEO básico, semántica, accesibilidad de imágenes y que existan los archivos CSS y JS.

## 🚀 Próximas mejoras

- [ ] Fechas límite
- [ ] Varios tableros
- [ ] Sincronizar con un backend (ver api-tareas-fastapi)

## 👩‍💻 Autora

**Estela Oviedo Cortez** — Desarrolladora Full Stack en formación.
[LinkedIn](https://www.linkedin.com/in/estela-oviedo-cortez-796303228) · [GitHub](https://github.com/estela-oviedo-data)

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).
