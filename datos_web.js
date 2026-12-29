/* ==========================================================================
   datos_web.js — Contenido estructurado de la web pública v2 (v2.5)
   Titular: Nicolás O. Robledo · 3 pestañas: TRABAJO · SERVICIOS · INFO
   5 casos visuales (pieces) + 4 servicios + Info minimalista Cam Hicks
   ========================================================================== */
(function () {
  "use strict";

  window.NOR_WEB_DATA = {
    meta: {
      wordmark: "NICOLÁS O. ROBLEDO",
      subtitle: "Buenos Aires. Comunicación arquitectónica, curaduría y archivo.",
      inicioHint: "5 casos y archivos de obra. Pasá el cursor para ampliar o hacé clic para abrir el dossier.",
      email: "robledonicolaass@gmail.com",
      instagram: "https://www.instagram.com/nicorobleddo",
      instagramLabel: "Instagram",
      linkedin: "https://www.linkedin.com/in/nicolas-o-robledo",
      linkedinLabel: "LinkedIn",
      cvHref: "./assets/CV_Nicolas_O_Robledo_Editorial_70-30.pdf",
      cvLabel: "CV",
      contactLabel: "Contacto",
      signature: "Buenos Aires · AR · CL · UY · MX · ES"
    },

    info: {
      bioMain: "Estrategia, comunicación y archivo para estudios de arquitectura. Estudiante de 4.º año (UNSAM) y ayudante de cátedra; siete publicaciones para AJOA en PLOT #86, Domus, ArchDaily, Trama, Metalocus y Arquine.",
      servicesLinkLabel: "Ver servicios para estudios →"
    },

    servicios: {
      kicker: "SERVICIOS PARA ESTUDIOS DE ARQUITECTURA",
      headline: "Un solo archivo documental que alimenta Web, Prensa, Gráfica y Redes.",
      sub: "Trabajo con estudios hispanohablantes (Argentina, Chile, Uruguay, México y España) para ordenar obras terminadas y sostener presencia editorial sin consumir horas de los socios.",
      items: [
        {
          kicker: "01 · PUESTA AL DÍA",
          title: "Plan de Comunicación Completo",
          desc: "Orden integral de archivo atrasado, velocidad mensual fija de obras cerradas y alineación de web, prensa, gráfica y redes bajo una misma estructura."
        },
        {
          kicker: "02 · POR UNIDAD",
          title: "Kit de Obra",
          desc: "Puerta de entrada para dejar una obra terminada lista para medios especializados: curaduría, memoria técnica sobria, créditos verificados y carpeta de prensa."
        },
        {
          kicker: "03 · POST PUESTA AL DÍA",
          title: "Plan de Continuidad",
          desc: "Mantenimiento editorial periódico sin atraso acumulado: prensa, planificación en Instagram, ajustes web y reporte mensual."
        },
        {
          kicker: "04 · INFRAESTRUCTURA",
          title: "Armado Web & Archivo",
          desc: "Sitios estáticos veloces sin costo fijo de hosting o WordPress autoadministrable. Dominio, repositorio y código siempre a nombre del estudio."
        }
      ],
      process: [
        { step: "01", title: "Entrevista y diagnóstico", desc: "Reunión breve para entender el archivo real del estudio y fijar objetivos concretos." },
        { step: "02", title: "Propuesta cerrada", desc: "Alcance enumerable, prioridades, exclusiones y calendario acordados por escrito antes de empezar." },
        { step: "03", title: "Ejecución ordenada", desc: "Entregas por lote o sprint mensual, reporte claro y canal oficial por correo." }
      ],
      closingNote: "Alcance cerrado antes de iniciar · propiedad 100% del estudio · entregas verificables.",
      ctaLabel: "Escribir por correo"
    },

    pieces: [
      {
        id: 1,
        code: "01",
        title: "AJOA — Prensa, Web & Archivo",
        category: "Prensa y Archivo",
        ratio: "ratio-tall",
        offset: false,
        visualType: "svg",
        svgVariant: "stone",
        isMaqueta: true,
        line1: "AJOA · Prensa y Archivo",
        line2: "ARC-003 / ARC-005 · 7 PUBLICACIONES",
        lead: "Comunicación, prensa, sitio web WordPress y normalización de archivo (31 obras, 27.174 archivos reales) para Ariel Jacubovich Oficina de Arquitectura.",
        bullets: [
          "7 publicaciones efectivas: PLOT #86 (impresa), Domus, ArchDaily, Trama, Metalocus y Arquine.",
          "Reestructuración de catálogo web en 4 líneas teóricas y ordenamiento documental sin pérdida.",
          "Detección de 23 obras sin memoria escrita, créditos pendientes y alerta de derechos de imagen."
        ],
        note: "MAQUETA VISUAL — Subir capturas web y fichas publicadas (ARC-003 / ARC-005) desde el Studio."
      },
      {
        id: 2,
        code: "02",
        title: "Cartografía y Libro AJOA",
        category: "Gráfica Editorial",
        ratio: "ratio-low",
        offset: true,
        visualType: "svg",
        svgVariant: "light",
        isMaqueta: true,
        line1: "Cartografía AJ",
        line2: "ARC-004 · +30 PIEZAS EDITORIALES",
        lead: "Desarrollo de más de 30 piezas gráficas, axonometrías y cartografías bajo un mismo sistema visual para libro monográfico en curso.",
        bullets: [
          "Código común de línea, jerarquía y leyenda para lectura arquitectónica y urbana.",
          "Acreditación clara como producción gráfica editorial dentro del equipo del estudio.",
          "Slot reservado (MAQUETA) para 3–5 láminas livianas del libro."
        ],
        note: "MAQUETA VISUAL — Subir selección desde AJOA_ARCHIVO_V4 (05_EDITORIAL_Y_LIBROS) en el Studio."
      },
      {
        id: 3,
        code: "03",
        title: "POSMODERNECES — Medio & Web",
        category: "Dirección y Web",
        ratio: "ratio-portrait",
        offset: false,
        visualType: "svg",
        svgVariant: "dark",
        isMaqueta: true,
        line1: "POSMODERNECES",
        line2: "ARC-006 · DIRECCIÓN Y WEB PROPIA",
        lead: "Creación propia de medio editorial independiente de arquitectura contemporánea, construcción, ciudad y oficio (Instagram + sitio web propio).",
        bullets: [
          "Diseño editorial, identidad visual, arquitectura de contenidos y publicación web estática.",
          "Frontera editorial estricta: proyecto independiente, separado de la consultoría comercial.",
          "Acreditado únicamente como obra propia de dirección editorial y diseño web."
        ],
        note: "MAQUETA VISUAL — Subir capturas limpias de web y portada (ARC-006) desde el Studio."
      },
      {
        id: 4,
        code: "04",
        title: "Proyectos de Arquitectura · UNSAM",
        category: "Arquitectura",
        ratio: "ratio-wide",
        offset: true,
        visualType: "svg",
        svgVariant: "stone",
        isMaqueta: true,
        line1: "Proyectos UNSAM",
        line2: "ARC-001 / ARC-002 · OBRA GRUPAL",
        lead: "Selección acotada de dos proyectos académicos recientes (4.º año Arquitectura UNSAM), presentados con material existente y crédito grupal explícito.",
        bullets: [
          "Último proyecto de taller y proyecto anterior, sin reformulaciones artificiales.",
          "Acreditación transparente del equipo de trabajo y la cátedra correspondiente.",
          "Slot reservado (MAQUETA) para 2–3 imágenes ya existentes de entrega."
        ],
        note: "MAQUETA VISUAL — Subir 2–3 láminas existentes (ARC-001 / ARC-002) desde el Studio."
      },
      {
        id: 5,
        code: "05",
        title: "Investigación Barcelona · Plan Cerdà",
        category: "Investigación",
        ratio: "ratio-square",
        offset: false,
        visualType: "svg",
        svgVariant: "light",
        isMaqueta: true,
        line1: "Barcelona · Cerdà",
        line2: "ARC-007 · DISOLUCIÓN HACIA LA COSTA",
        lead: "Estudio morfológico sobre el crecimiento urbano de Barcelona y cómo la manzana típica de Cerdà se transforma al acercarse al frente costero.",
        bullets: [
          "Lectura comparada entre retícula ortogonal consolidada y borde marítimo.",
          "Base gráfica y analítica orientada a comunicación y divulgación urbana.",
          "Slot reservado (MAQUETA) para gráficos e imágenes de la investigación."
        ],
        note: "MAQUETA VISUAL — Subir láminas reales del estudio (ARC-007) desde el Studio."
      }
    ]
  };
})();
