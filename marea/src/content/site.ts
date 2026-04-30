/*
  =============================================================================
  ARCHIVO DE CONTENIDO: SISTEMA DE COMUNICACIÓN DEL RIESGO DE MAREJADAS
  =============================================================================
  Este archivo centraliza todo el texto, imágenes y datos del sitio.
  Para editar el contenido, solo necesitas modificar los valores aquí. No es
  necesario tocar el código de los componentes.

  CÓMO EDITAR:
  1. Textos: Simplemente cambia el texto entre las comillas ("texto").
  2. Imágenes:
     - Agrega tu imagen (PNG, JPG, SVG) en la carpeta `src/assets/`.
     - Importa la imagen al principio de este archivo (ej: `import miImagen from "../assets/mi-imagen.jpg";`).
     - Usa el nombre importado en el campo correspondiente (ej: `image: miImagen`).
  3. Arreglos (Listas):
     - Para agregar un nuevo ítem (ej. un nuevo archivo descargable), copia un
       bloque existente entre `{` y `}`, pégalo al final de la lista, y cambia
       sus valores.
     - Para eliminar un ítem, borra el bloque completo desde `{` hasta `},`.
  4. Descargables:
     - Reemplaza el enlace "#" en el campo `href` con la ruta real de tu archivo
       una vez que lo subas a la carpeta `public/downloads/`.
       (ej: `href: "/downloads/mi-manual.pdf"`).

  NIVELES DE ALERTA:
  El sistema utiliza 4 niveles inspirados en la categorización M1–M5 de la
  Universidad de Valparaíso. Asegúrate de usar exactamente estas claves en
  los datos: "calma", "precaucion", "alerta", "emergencia".
  =============================================================================
*/

import heroImage from "../assets/hero-intervention.png";
import antes1 from "../assets/antes-1.png";
import despues1 from "../assets/despues-1.png";
import antes2 from "../assets/antes-2.png";
import despues2 from "../assets/despues-2.png";
import antes3 from "../assets/antes-3.png";
import despues3 from "../assets/despues-3.png";
import social1 from "../assets/social-1.png";
import social2 from "../assets/social-2.png";
import authorPortrait from "../assets/author-portrait.png";

export const siteContent = {
  // -------------------------------------------------------------------------
  // CONFIGURACIÓN GLOBAL Y NAVEGACIÓN
  // -------------------------------------------------------------------------
  global: {
    title: "Borde Vivo",
    tagline: "Comunicar el riesgo del mar de forma clara, situada y accionable.",
    metaDescription: "Sistema de Comunicación del Riesgo de Marejadas en el Gran Valparaíso. Propuesta de comunicación y visualización para comunidades costeras. Proyecto de Título de Paloma Rojas Canales, Escuela de Diseño UC, 2025.",
  },

  navigation: [
    { id: "inicio", label: "Inicio" },
    { id: "contexto", label: "Contexto" },
    { id: "sistema", label: "Sistema" },
    { id: "propuestas", label: "Propuestas" },
    { id: "instrumentos", label: "Instrumentos" },
    { id: "repositorio", label: "Repositorio" },
    { id: "sobre-el-proyecto", label: "Sobre el proyecto" },
  ],

  // -------------------------------------------------------------------------
  // 01. INICIO / HERO
  // -------------------------------------------------------------------------
  hero: {
    projectTitle: "Borde Vivo",
    subtitle: "Sistema de Comunicación del Riesgo de Marejadas en el Gran Valparaíso. Propuesta de comunicación y visualización para comunidades costeras.",
    image: heroImage,
    anchorFact: {
      number: "+40",
      text: "episodios de marejadas se registraron en el litoral central durante 2022, con daños materiales, afectación al comercio local e interrupciones reiteradas del uso del espacio costero.",
      source: "Armada de Chile (2023)."
    }
  },

  // -------------------------------------------------------------------------
  // 02. CONTEXTO
  // -------------------------------------------------------------------------
  context: {
    sectionTitle: "Brechas en la comprensión y comunicación del riesgo costero",
    description: "La frecuencia, intensidad y duración de las marejadas anormales en el Gran Valparaíso ha aumentado de manera sostenida. A pesar de la gran cantidad de información técnica producida por la Armada, SENAPRED y centros oceanográficos, persisten brechas profundas en la apropiación ciudadana de esa información: la comunicación es fragmentada, altamente técnica y poco accesible, y no logra reducir la exposición voluntaria ni modificar patrones culturales arraigados.",
    insights: [
      {
        title: "Lenguaje técnico no traducido",
        description: "La información oceanográfica no se traduce en implicancias comprensibles para residentes, turistas y trabajadores costeros, limitando su capacidad de influir en decisiones cotidianas.",
        icon: "FileText"
      },
      {
        title: "Ausencia de señalización situada",
        description: "Falta señalética permanente, advertencias situadas y visualizaciones consistentes que permitan comprender el comportamiento del mar en tiempo real en cada punto del borde costero.",
        icon: "EyeOff"
      },
      {
        title: "Fragmentación institucional",
        description: "Directemar, SENAPRED, municipalidades y la Universidad de Valparaíso emiten mensajes desalineados en plataformas distintas, sin un lenguaje común que articule el sistema.",
        icon: "Map"
      },
      {
        title: "Normalización del riesgo",
        description: "Más de la mitad de los 16 entrevistados y 90 encuestados afirma acercarse al borde costero incluso con oleaje intenso: \"si fuera realmente peligroso, estaría cerrado\".",
        icon: "AlertTriangle"
      }
    ],
    affectedUsers: [
      "Residentes del borde costero",
      "Turistas y visitantes ocasionales",
      "Pescadores artesanales y trabajadores portuarios",
      "Usuarios recreativos: ciclistas, corredores, deportistas"
    ]
  },

  // -------------------------------------------------------------------------
  // 03. SISTEMA DE DISEÑO
  // -------------------------------------------------------------------------
  designSystem: {
    sectionTitle: "Sistema de Diseño",
    description: "El sistema traduce la información oceanográfica en mensajes claros, visuales y accionables, inspirado en la categorización M1–M5 desarrollada por la Universidad de Valparaíso. Combina jerarquía visual, iconografía clara, codificación cromática y mensajes conductuales para reducir la carga cognitiva y favorecer decisiones rápidas en contextos dinámicos del borde costero.",

    // Niveles de Alerta — colores conservados del proyecto
    // (no se modifican porque el informe no especifica códigos de color para n / M1 / M3 / M4)
    alertLevels: [
      {
        id: "calma",
        name: "N — Normal",
        action: "Borde costero accesible. Precaución habitual.",
        color: "#10b981",
        bgClass: "bg-[#10b981]",
        textClass: "text-[#10b981]",
        borderClass: "border-[#10b981]",
      },
      {
        id: "precaucion",
        name: "M1 — Precaución",
        action: "Riesgo de sobrepasos en sectores específicos. Evitar roqueríos.",
        color: "#f59e0b",
        bgClass: "bg-[#f59e0b]",
        textClass: "text-[#f59e0b]",
        borderClass: "border-[#f59e0b]",
      },
      {
        id: "alerta",
        name: "M3 — Alerta",
        action: "Cierre preventivo de paseos y zonas expuestas. Restricción de circulación.",
        color: "#f97316",
        bgClass: "bg-[#f97316]",
        textClass: "text-[#f97316]",
        borderClass: "border-[#f97316]",
      },
      {
        id: "emergencia",
        name: "M4 — Emergencia",
        action: "Suspensión total de actividades en el borde costero. Evacuación inmediata.",
        color: "#ef4444",
        bgClass: "bg-[#ef4444]",
        textClass: "text-[#ef4444]",
        borderClass: "border-[#ef4444]",
      }
    ],

    typography: {
      primary: "Space Grotesk — Titulares y categorías. Voz técnica e institucional.",
      secondary: "Inter — Texto de lectura y mensajes conductuales. Alta legibilidad."
    },

    accessibility: [
      "Contraste mínimo AA (WCAG 2.1) para uso a la intemperie",
      "Tipografía bold condensada para lectura a 15+ metros",
      "Iconografía redundante: el color nunca es el único indicador",
      "Lenguaje no técnico, situado y orientado a la acción"
    ]
  },

  // -------------------------------------------------------------------------
  // 04. PROPUESTAS VISUALES (Galería Antes/Después)
  // -------------------------------------------------------------------------
  visualProposals: {
    sectionTitle: "Propuestas Visuales",
    description: "El sistema opera como una propuesta multiescalar que integra señalética territorial permanente, visualización digital del riesgo en tiempo real y mensajes conductuales aplicados según contexto, tipo de usuario y momento del evento. Las intervenciones se observan en puntos críticos del borde costero del Gran Valparaíso.",
    gallery: [
      {
        id: "propuesta-1",
        title: "Señalética territorial permanente",
        location: "Paseo Wheelwright, Valparaíso",
        beforeImage: antes1,
        afterImage: despues1,
        description: "Advertencia situada que indica límites de seguridad, zonas de sobrepaso y nivel de riesgo vigente, con iconografía consistente en todo el sistema."
      },
      {
        id: "propuesta-2",
        title: "Visualización digital en tiempo real",
        location: "Caleta Portales, Valparaíso",
        beforeImage: antes2,
        afterImage: despues2,
        description: "Punto físico que traduce los datos del Atlas de Oleaje, mareógrafos y boyas en una lectura simple del estado actual del mar y restricciones vigentes."
      },
      {
        id: "propuesta-3",
        title: "Mensajes conductuales situados",
        location: "Avenida Perú, Viña del Mar",
        beforeImage: antes3,
        afterImage: despues3,
        description: "Señalización de superficie de alto contraste que marca la zona de alcance potencial del oleaje y orienta a residentes, turistas y trabajadores costeros."
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 05. INSTRUMENTOS DE COMUNICACIÓN
  // -------------------------------------------------------------------------
  instruments: {
    sectionTitle: "Instrumentos",
    description: "El sistema articula tres capas complementarias —señalética territorial, visualización digital y mensajes conductuales— para que residentes, turistas y trabajadores costeros transiten desde el ¿qué está ocurriendo? al ¿qué significa para mí aquí y ahora? y finalmente al ¿qué debo hacer? (conciencia situacional, Endsley 2018).",
    infographics: [
      {
        title: "Categorías de marejada M1–M5",
        description: "Traducción del sistema técnico desarrollado por la Universidad de Valparaíso a una lectura visual con iconografía y código de color comprensible."
      },
      {
        title: "Mapa de zonas de sobrepaso",
        description: "Identificación de puntos críticos del borde costero —Paseo Wheelwright, Av. Perú, Caleta Portales, Muelle Prat, Barón, Reñaca y Concón— con advertencias diferenciadas."
      },
      {
        title: "Protocolo conductual por usuario",
        description: "Mensajes adaptados a residentes, turistas, pescadores, trabajadores portuarios y usuarios recreativos, según el momento del evento."
      }
    ],
    socialMedia: [
      {
        image: social1,
        caption: "Boletín digital nivel M1 — Precaución para plataformas y redes municipales."
      },
      {
        image: social2,
        caption: "Aviso M3 — Alerta con cierre preventivo de paseos costeros."
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 06. REPOSITORIO / DESCARGABLES
  // -------------------------------------------------------------------------
  repository: {
    sectionTitle: "Repositorio",
    description: "Documentación del proyecto, recursos gráficos y materiales de apoyo para municipalidades, instituciones y comunidades del borde costero del Gran Valparaíso.",
    categories: [
      { id: "all", label: "Todos" },
      { id: "pdf", label: "Documentos PDF" },
      { id: "img", label: "Imágenes" },
      { id: "vector", label: "Recursos gráficos" }
    ],
    items: [
      {
        id: "dl-1",
        title: "Informe Ejecutivo de Seminario",
        description: "Documento académico completo: marco teórico, brechas comunicacionales, propuesta de proyecto y metodología.",
        type: "pdf",
        size: "—",
        href: "#"
      },
      {
        id: "dl-2",
        title: "Manual de señalética territorial",
        description: "Guía de construcción, materialidad y emplazamiento de señales permanentes para el borde costero.",
        type: "pdf",
        size: "—",
        href: "#"
      },
      {
        id: "dl-3",
        title: "Sistema gráfico — kit M1 a M5",
        description: "Iconografía SVG, paleta de color y tipografías oficiales del sistema de comunicación del riesgo.",
        type: "vector",
        size: "—",
        href: "#"
      },
      {
        id: "dl-4",
        title: "Plantillas de boletín digital",
        description: "Formatos para redes sociales y plataformas municipales con mensajes conductuales por nivel de marejada.",
        type: "vector",
        size: "—",
        href: "#"
      },
      {
        id: "dl-5",
        title: "Registro fotográfico del borde costero",
        description: "Mapeo visual de puntos críticos: Paseo Wheelwright, Av. Perú, Caleta Portales, Muelle Prat, Barón, Reñaca y Concón.",
        type: "img",
        size: "—",
        href: "#"
      },
      {
        id: "dl-6",
        title: "Síntesis de entrevistas y encuestas",
        description: "Resultados del trabajo de campo: 16 entrevistas y 90 encuestas a usuarios del borde costero del Gran Valparaíso.",
        type: "pdf",
        size: "—",
        href: "#"
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 07. SOBRE EL PROYECTO
  // -------------------------------------------------------------------------
  about: {
    sectionTitle: "Sobre el Proyecto",
    author: {
      name: "Paloma Rojas Canales",
      portrait: authorPortrait,
      bio: "Estudiante de Diseño UC. Investiga la comunicación del riesgo en el borde costero del Gran Valparaíso, integrando diseño de información, análisis territorial y trabajo cualitativo con residentes, turistas, pescadores y actores institucionales. Profesor guía: Rodrigo Ramírez. Proyecto vinculado al Fondef Pronóstico Costero de Impactos de Marejadas en Chile (IT24I0160)."
    },
    academic: {
      context: "Proyecto de Título — Informe Ejecutivo de Seminario",
      discipline: "Diseño de Información · Comunicación del Riesgo",
      university: "Escuela de Diseño UC — Facultad de Arquitectura, Diseño y Estudios Urbanos",
      year: "Diciembre 2025"
    },
    contact: {
      email: "paloma.rojas@uc.cl",
      linkedin: "Rodrigo Ramírez — rramireo@uc.cl",
      instagram: "Escuela de Diseño UC"
    }
  }
};
