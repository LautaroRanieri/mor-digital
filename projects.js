// ============================================================
//  PROYECTOS
//  Para sumar uno, copiá un objeto y cambiá los datos.
//  No hace falta tocar el HTML: se ordenan solos (primero "cliente", después "propio").
//
//  Campos:
//    titulo       Nombre del proyecto.
//    tipo         "cliente" o "propio".
//    destacado    true para mostrarlo grande, arriba de todo (opcional).
//    rubro        A qué se dedica el negocio.
//    descripcion  Una o dos oraciones.
//    incluye      Lista corta de lo que tiene el sitio.
//    imagenes     Capturas:
//                   captura        PNG de escritorio en capturas/ (ej. "capturas/interpro/domotica.png").
//                   capturaMobile  PNG de celular (opcional; por ahora no se muestra en el sitio).
//                 El sitio no carga el PNG: usa las versiones webp que genera
//                 "npm run imagenes" en img/projects/ (capturas/interpro/domotica.png
//                 → img/projects/interpro-domotica-640.webp y -1200.webp).
//                 Si tiene más de una, se muestran en un carrusel; cada una puede
//                 tener su propio link ("link" y "textoLink").
//    links        Botones al pie de la tarjeta: { texto, url }.
// ============================================================

const PROJECTS = [
  {
    titulo: "InterproAV",
    tipo: "cliente",
    destacado: true,
    rubro: "Integración audiovisual",
    descripcion:
      "Empresa de integración audiovisual. Diseñamos y desarrollamos tres landings de servicio dentro de su sitio.",
    incluye: [
      "Estructura pensada para convertir: beneficios, proyectos, proceso y preguntas frecuentes",
      "Formulario de contacto con selector de tipo de proyecto",
      "WhatsApp con mensaje prellenado",
      "Diseño adaptado al celular",
    ],
    imagenes: [
      {
        captura: "capturas/interpro/domotica.png",
        capturaMobile: "capturas/interpro/domotica-mobile.png",
        titulo: "Domótica",
        alt: "Captura de la landing de Domótica de InterproAV",
        link: "https://www.interproav.com/domotica",
        textoLink: "Ver landing",
      },
      {
        captura: "capturas/interpro/cine.png",
        capturaMobile: "capturas/interpro/cine-mobile.png",
        titulo: "Cine en casa",
        alt: "Captura de la landing de Cine en casa de InterproAV",
        link: "https://www.interproav.com/cine-en-casa",
        textoLink: "Ver landing",
      },
      {
        captura: "capturas/interpro/audio.png",
        capturaMobile: "capturas/interpro/audio-mobile.png",
        titulo: "Audio y acústica",
        alt: "Captura de la landing de Audio y acústica de InterproAV",
        link: "https://www.interproav.com/audio-y-acustica",
        textoLink: "Ver landing",
      },
    ],
    links: [{ texto: "Ver sitio de InterproAV", url: "https://www.interproav.com" }],
  },
  {
    titulo: "ZIPIT Insumos",
    tipo: "cliente",
    rubro: "Distribución industrial",
    descripcion: "Sitio institucional para una pyme importadora de bulonería y fijaciones.",
    incluye: [
      "Catálogo de 13 categorías de productos",
      "Pedidos de cotización por WhatsApp",
      "Formulario de contacto",
      "Diseño adaptado al celular",
    ],
    imagenes: [
      {
        captura: "capturas/zipit/inicio.png",
        capturaMobile: "capturas/zipit/inicio-mobile.png",
        alt: "Captura de la página de inicio de ZIPIT Insumos",
      },
    ],
    links: [{ texto: "Ver sitio", url: "https://zipit.com.ar" }],
  },
  {
    titulo: "Pal Dental",
    tipo: "cliente",
    rubro: "Salud · Madrid, España",
    descripcion: "Sitio para una clínica odontológica en Madrid.",
    incluye: [
      "Turnos por WhatsApp",
      "Reseñas de pacientes de Google",
      "Ubicación y contacto directo",
      "Diseño adaptado al celular",
    ],
    imagenes: [
      {
        // Sin captura de celular: el sitio nunca termina de cargar en vista móvil con Playwright.
        captura: "capturas/paldental/inicio.png",
        alt: "Captura de la página de inicio de Pal Dental",
      },
    ],
    links: [{ texto: "Ver sitio", url: "https://paldental.online" }],
  },
  {
    titulo: "PatasGarras",
    tipo: "cliente",
    rubro: "Mascotas",
    descripcion: "Plataforma para dueños de mascotas y comercios del rubro.",
    incluye: [
      "Identificación de mascotas por código QR",
      "Búsqueda de veterinarias, tiendas y peluquerías cercanas",
      "Alta de comercios",
    ],
    imagenes: [
      {
        captura: "capturas/patasgarras/inicio.png",
        capturaMobile: "capturas/patasgarras/inicio-mobile.png",
        alt: "Captura de la página de inicio de PatasGarras",
      },
    ],
    links: [{ texto: "Ver sitio", url: "https://patasgarras.com.ar" }],
  },
  {
    titulo: "Entre Amigos con Liz",
    tipo: "cliente",
    rubro: "Asesoría y mentoría",
    descripcion: "Sitio personal para un espacio de asesoría y mentoría para latinos en el mundo.",
    incluye: [
      "Presentación y trayectoria",
      "Galería de fotos y videos",
      "Contacto por WhatsApp y formulario",
      "Diseño adaptado al celular",
    ],
    imagenes: [
      {
        captura: "capturas/entreamigos/inicio.png",
        capturaMobile: "capturas/entreamigos/inicio-mobile.png",
        alt: "Captura de la página de inicio de Entre Amigos con Liz",
      },
    ],
    links: [{ texto: "Ver sitio", url: "https://entreamigosconliz.com" }],
  },
  {
    titulo: "ELECTROFIX",
    tipo: "propio",
    rubro: "Repuestos para electrodomésticos",
    descripcion: "Tienda online de repuestos para lavarropas y heladeras.",
    incluye: [
      "Catálogo organizado por categorías",
      "Consulta de precio por WhatsApp en cada producto",
    ],
    imagenes: [
      {
        captura: "capturas/electrofix/inicio.png",
        capturaMobile: "capturas/electrofix/inicio-mobile.png",
        alt: "Captura de la página de inicio de ELECTROFIX",
      },
    ],
    links: [{ texto: "Ver sitio", url: "https://electrofixarg.com.ar" }],
  },
];
