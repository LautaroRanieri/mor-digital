# Mor Digital — sitio portfolio

## Contexto
- Mor Digital es la marca de Lautaro: páginas web y automatizaciones para comercios y emprendedores de zona sur (Lomas de Zamora, Buenos Aires).
- El sitio se manda como link al contactar clientes, sobre todo por WhatsApp. Tiene que verse profesional y cargar rápido en el celular.
- Se publica en Vercel o GitHub Pages como sitio estático.

## Reglas de trabajo
- Todo se guarda dentro de esta carpeta (`F:\PROTFOLIO MOR DIGITAL`). Nada en el disco C: ni en otras ubicaciones, incluidos los temporales, cachés de npm y herramientas.
- Antes de cambios grandes, mostrar un plan corto y esperar el OK.

## Reglas técnicas
- HTML + CSS + JS vanilla. Sin frameworks, sin build, sin dependencias en runtime.
- One-page, mobile-first, tiene que verse perfecto a 360px de ancho.
- Los proyectos se cargan desde el array de `projects.js`. Cada objeto tiene: título, tipo (`"cliente"` o `"propio"`), rubro, descripción corta, qué incluye, imágenes y links. Para sumar un proyecto se agrega un objeto, sin tocar el HTML. Se ordenan solos por tipo, con los de cliente primero.
- El número de WhatsApp y el usuario de Instagram están en variables al principio de `config.js`. No hardcodearlos en otro lado.
- Todas las imágenes llevan `loading="lazy"` (salvo el logo del inicio), `alt` descriptivo, y `width`/`height` para evitar saltos de layout.
- Las animaciones de aparición son suaves y se desactivan con `prefers-reduced-motion: reduce`.
- SEO básico: `title`, `meta description` y Open Graph/Twitter con el logo, para que el link se vea bien en WhatsApp. Las URLs de `og:image` tienen que ser absolutas una vez que esté el dominio.
- Los links externos abren en otra pestaña con `rel="noopener"`.

## Contenido
- Textos en español rioplatense (vos).
- Nada de precios por ahora.
- No inventar testimonios, cantidad de clientes, años de experiencia ni resultados o métricas.
- No prometer resultados concretos: ni posiciones en Google, ni porcentajes, ni cantidad de ventas o visitas.

## Identidad visual
- Fondo negro `#111111` y dorado `#C9A227`, en línea con el logo (hexágono dorado metálico en espiral).
- Premium y sobrio, no recargado. Dorado como acento, no como relleno.
- Tipografía moderna, títulos con peso.
