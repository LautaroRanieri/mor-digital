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
    rubro: "Integración audiovisual · Buenos Aires",
    descripcion:
      "Empresa de integración audiovisual de Buenos Aires. Le diseñé y desarrollé 3 landings de servicio dentro de su sitio.",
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
    titulo: "PatasGarras",
    tipo: "propio",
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
