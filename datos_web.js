/* ==========================================================================
   datos_web.js — Contenido estructurado de la web pública v2 (v2.6)
   Titular: Nicolás O. Robledo · Embudo narrativo MOD-3 (4 actos)
   3 pestañas: TRABAJO · SERVICIOS · INFO
   4 casos profesionales + 2 investigaciones · 4 servicios (Piloto/Pilotes/Continuidad/Sitio)
   ========================================================================== */
(function () {
  "use strict";

  window.NOR_WEB_DATA = {
    meta: {
      wordmark: "NICOLÁS O. ROBLEDO",
      subtitle: "Archivo, prensa y web para estudios de arquitectura. Buenos Aires.",
      inicioHint: "En 30 segundos: qué resuelvo, qué publiqué y cómo empezamos.",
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

    quickPitch: {
      label: "En 30 segundos",
      anchorStat: "+7 medios · 31 obras",
      workLinkLabel: "Ver todo mi trabajo →",
      tabs: [
        {
          id: "resuelvo",
          num: "01",
          label: "Qué resuelvo",
          text: "Diseño e implemento planes de comunicación para estudios de arquitectura: ordeno el archivo de obra y preparo el material para web, prensa, gráfica y redes, alineado a la práctica y los objetivos de cada estudio.",
          ctaLabel: "Ver cómo trabajamos →",
          ctaTarget: "servicios"
        },
        {
          id: "publique",
          num: "02",
          label: "Qué publiqué",
          text: "Dirección de comunicación, archivo y colaboración en prensa para Ariel Jacubovich Oficina de Arquitectura en +7 medios especializados (PLOT, Domus, ArchDaily, Metalocus, Arquine).",
          ctaLabel: "Explorar casos →",
          ctaTarget: "trabajo"
        },
        {
          id: "empezamos",
          num: "03",
          label: "Cómo empezamos",
          text: "Comenzamos con una charla para entender la práctica del estudio y reconocer el estado actual del archivo. A partir de ahí propongo un plan de comunicación concreto que responda tanto a sus necesidades operativas como a sus objetivos comerciales o teóricos.",
          ctaLabel: "Completar consulta breve →",
          ctaTarget: "servicios-form"
        }
      ]
    },

    trabajo: {
      invHeading: "INVESTIGACIONES Y PROYECTOS",
      invSub: "Base arquitectónica e investigación urbana.",
      bridgeText: "¿Todavía no comunicás tus proyectos?",
      bridgeCta: "Ver servicios →"
    },

    info: {
      bioMain: "Más de cuatro años en comunicación y producción: de coordinar equipos técnicos y congresos (+1.000 personas) a llevar la comunicación, el archivo y la prensa de AJOA (+7 medios: PLOT, Domus, ArchDaily, Metalocus). Hoy trabajo con estudios de manera independiente y dirijo POSMODERNECES.",
      workLead: "Podés ver casos y publicaciones en",
      workLinkLabel: "Trabajo",
      servicesLinkLabel: "Ver servicios →"
    },

    servicios: {
      headline: "Que las personas conecten con tu práctica.",
      sub: "Cada plan parte de la práctica del estudio y sus objetivos comerciales o teóricos. Sin prometer publicaciones ajenas: preparo el material con rigor canónico y sostengo los canales (web, Instagram, prensa) de manera ordenada y adaptada.",
      items: [
        {
          subtitle: "01 · Un proyecto",
          title: "Piloto",
          desc: "Un solo proyecto traducido a kit de prensa para enviar a diferentes medios + carpeta lista para web personal (fotografías, memoria, dibujos, créditos).",
          refLabel: "Ver referencia de prensa y catálogo →",
          refPieceId: 1,
          formNeed: "Piloto (1 obra)",
          featured: false,
          wide: false
        },
        {
          subtitle: "02 · Fundaciones",
          title: "Pilotes",
          desc: "Para estudios con varios proyectos sin un plan de comunicación claro. Audito y normalizamos el archivo por etapas acordadas + alineamiento de web, representación gráfica e Instagram adaptados a los objetivos.",
          refLabel: "Ver referencia de gráfica y archivo →",
          refPieceId: 2,
          formNeed: "Pilotes (ordenar archivo)",
          featured: true,
          wide: false
        },
        {
          subtitle: "03 · Seguimiento",
          title: "Continuidad",
          desc: "Definidas las bases de la comunicación: acompañamiento mensual para que el estudio mantenga su constancia. Piezas para Instagram, gestión de envíos a prensa, actualizaciones web y reporte periódico.",
          refLabel: "",
          refPieceId: null,
          formNeed: "Continuidad mensual",
          featured: false,
          wide: false
        },
        {
          subtitle: "04 · Web a medida",
          title: "Sitio",
          desc: "Diseño y publicación del sitio web del estudio según cómo prefieran trabajarlo: que puedas subir obras vos mismo, que lo editemos juntos con alguien de tu equipo, o delegármelo por completo. Dominio y propiedad siempre a nombre del estudio.",
          refLabel: "Ver web editorial en vivo →",
          refPieceId: 3,
          formNeed: "Sitio web",
          featured: false,
          wide: true
        }
      ],
      process: [
        {
          step: "EPISODIO 01",
          title: "Nos sentamos",
          desc: "Una charla para entender la práctica del estudio y reconocer en qué estado está el archivo."
        },
        {
          step: "EPISODIO 02",
          title: "Armamos el plan",
          desc: "Propongo un plan concreto que responda a las necesidades y objetivos comerciales o teóricos del estudio."
        },
        {
          step: "EPISODIO 03",
          title: "En marcha",
          desc: "Avanzamos por etapas acordadas, con intercambio cercano al inicio y reportes periódicos."
        }
      ],
      closingNote: "Archivo, dominio y web siempre a nombre del estudio · Alcance acordado por escrito.",
      form: {
        title: "Contame brevemente qué necesitás",
        sub: "Completá en 15 segundos y te escribo personalmente para coordinar una charla.",
        needOptions: [
          "Piloto (1 obra)",
          "Pilotes (ordenar archivo)",
          "Continuidad mensual",
          "Sitio web",
          "Charlar y definir"
        ],
        countOptions: [
          "1 a 3 obras",
          "4 a 10 obras",
          "+10 obras"
        ],
        submitLabel: "Enviar consulta",
        fallbackLabel: "O escribir directo por correo",
        endpoint: "https://formsubmit.co/ajax/robledonicolaass@gmail.com"
      },
      infoBridgeLabel: "Quién está detrás →"
    },

    dockExtras: [
      {
        id: "extra-plot",
        targetPieceId: 1,
        code: "D1",
        shortTitle: "Pliego PLOT #86",
        ratio: "ratio-low",
        svgVariant: "stone",
        isMaqueta: true,
        line1: "Pliego PLOT #86",
        line2: "PRENSA IMPRESA · AJOA"
      },
      {
        id: "extra-archivo",
        targetPieceId: 2,
        code: "D2",
        shortTitle: "Sistema de Archivo · 31 obras",
        ratio: "ratio-portrait",
        svgVariant: "light",
        isMaqueta: true,
        line1: "Sistema de Archivo",
        line2: "31 OBRAS · AJOA V4"
      }
    ],

    pieces: [
      {
        id: 1,
        code: "01",
        inDock: true,
        group: "caso",
        title: "Ariel Jacubovich Oficina de Arquitectura (AJOA)",
        shortTitle: "AJOA — Prensa & Archivo",
        category: "Comunicación · Archivo · Prensa · Web",
        summaryLine: "+7 medios especializados · 31 obras ordenadas",
        ratio: "ratio-tall",
        offset: false,
        visualType: "svg",
        svgVariant: "stone",
        isMaqueta: true,
        line1: "AJOA",
        line2: "+7 MEDIOS · 31 OBRAS",
        pointStart: "Obra construida y material acumulado durante años sin una estructura unificada para web ni prensa.",
        intervention: "Dirección de comunicación, normalización integral del archivo (31 obras), reestructuración web por líneas teóricas y preparación de material para prensa.",
        result: "Colaboración en +7 medios especializados (PLOT #86 impresa, Domus, ArchDaily, Trama, Metalocus y Arquine) y catálogo digital operativo.",
        bridgeLabel: "Ver cómo se trabaja un archivo →",
        bridgeTarget: "servicios",
        lead: "Dirección de comunicación, prensa, sitio web y normalización de archivo (31 obras) para Ariel Jacubovich Oficina de Arquitectura.",
        bullets: [
          "Colaboración en +7 medios especializados: PLOT #86 (impresa), Domus, ArchDaily, Trama, Metalocus y Arquine.",
          "Reestructuración de catálogo web en líneas teóricas y ordenamiento documental completo.",
          "Relevamiento de memorias escritas, créditos y estado de derechos por obra."
        ],
        note: ""
      },
      {
        id: 2,
        code: "02",
        inDock: true,
        group: "caso",
        title: "Libro y Cartografía · AJOA",
        shortTitle: "Libro & Cartografía AJ",
        category: "Gráfica Editorial",
        summaryLine: "+30 piezas gráficas y axonometrías",
        ratio: "ratio-low",
        offset: true,
        visualType: "svg",
        svgVariant: "light",
        isMaqueta: true,
        line1: "Libro y Cartografía",
        line2: "+30 PIEZAS EDITORIALES",
        pointStart: "Desarrollo de un libro monográfico que exigía coherencia visual entre obras de distintas escalas y etapas.",
        intervention: "Producción de más de 30 dibujos, cartografías y axonometrías dentro del equipo del estudio, bajo un sistema gráfico común de línea y jerarquía.",
        result: "Lenguaje gráfico unificado para edición impresa y difusión editorial.",
        bridgeLabel: "Ver servicios de gráfica y archivo →",
        bridgeTarget: "servicios",
        lead: "Desarrollo de más de 30 piezas gráficas, axonometrías y cartografías bajo un mismo sistema visual para libro monográfico en curso.",
        bullets: [
          "Código común de línea, jerarquía y leyenda para lectura arquitectónica y urbana.",
          "Producción gráfica editorial integrada al equipo del estudio.",
          "Material preparado para edición impresa y difusión."
        ],
        note: ""
      },
      {
        id: 3,
        code: "03",
        inDock: true,
        group: "caso",
        title: "POSMODERNECES",
        shortTitle: "POSMODERNECES",
        category: "Dirección Editorial · Web",
        summaryLine: "Medio independiente · Identidad, contenido y web propia",
        ratio: "ratio-portrait",
        offset: false,
        visualType: "svg",
        svgVariant: "dark",
        isMaqueta: true,
        line1: "POSMODERNECES",
        line2: "DIRECCIÓN EDITORIAL · WEB",
        pointStart: "Proyecto editorial propio orientado a leer la arquitectura contemporánea, la construcción y la ciudad más allá del circuito interno de la disciplina.",
        intervention: "Dirección editorial, identidad visual, arquitectura de contenidos y desarrollo del sitio web estático.",
        result: "Medio independiente activo (web e Instagram) con línea gráfica y plataforma propia.",
        bridgeLabel: "Ver servicio Sitio →",
        bridgeTarget: "servicios",
        lead: "Creación y dirección de un medio editorial independiente de arquitectura contemporánea, construcción, ciudad y oficio.",
        bullets: [
          "Diseño editorial, identidad visual y arquitectura de contenidos.",
          "Sitio web estático liviano y presencia coordinada en Instagram.",
          "Desarrollo integral de plataforma y línea gráfica propia."
        ],
        note: ""
      },
      {
        id: 4,
        code: "04",
        inDock: true,
        group: "caso",
        title: "Taller Ciclo Inicial · UNSAM",
        shortTitle: "Taller Ciclo Inicial UNSAM",
        category: "Estrategia en Redes",
        summaryLine: "@tallercicloinicial.unsam · Estrategia sostenida en el tiempo",
        ratio: "ratio-square",
        offset: true,
        visualType: "svg",
        svgVariant: "light",
        isMaqueta: true,
        line1: "Taller Ciclo Inicial",
        line2: "@TALLERCICLOINICIAL.UNSAM",
        externalUrl: "https://www.instagram.com/tallercicloinicial.unsam/",
        externalLabel: "Ver @tallercicloinicial.unsam →",
        pointStart: "Necesidad de comunicar la producción y el enfoque del Taller de Ciclo Inicial (UNSAM) con continuidad visual en Instagram.",
        intervention: "Armado de la cuenta, definición de criterios gráficos y estrategia inicial de publicación.",
        result: "Sistema editorial simple que el equipo pudo seguir sosteniendo en el tiempo.",
        bridgeLabel: "Ver servicio Continuidad →",
        bridgeTarget: "servicios",
        lead: "Armado de identidad digital y estrategia inicial de publicación en Instagram para el Taller de Ciclo Inicial (UNSAM).",
        bullets: [
          "Definición de grilla, criterios gráficos y ritmo de publicación.",
          "Estructura simple pensada para continuidad del equipo docente.",
          "Canal activo en Instagram (@tallercicloinicial.unsam)."
        ],
        note: ""
      },
      {
        id: 5,
        code: "A",
        inDock: true,
        group: "investigacion",
        title: "Plan Cerdà y borde costero (Barcelona)",
        shortTitle: "Barcelona · Plan Cerdà",
        category: "Investigación",
        summaryLine: "Estudio morfológico sobre la disolución de la manzana hacia la costa",
        ratio: "ratio-square",
        offset: false,
        visualType: "svg",
        svgVariant: "light",
        isMaqueta: true,
        line1: "Barcelona · Cerdà",
        line2: "INVESTIGACIÓN MORFOLÓGICA",
        pointStart: "Análisis urbano sobre el encuentro entre la retícula ortogonal del Eixample y la geometría costera de Barcelona.",
        intervention: "Lectura morfológica comparada y representación gráfica de la transformación de la manzana típica hacia el borde marítimo.",
        result: "Base analítica y visual orientada a divulgación arquitectónica y urbana.",
        bridgeLabel: "Ver servicios para estudios →",
        bridgeTarget: "servicios",
        lead: "Investigación morfológica sobre el crecimiento urbano de Barcelona y la disolución de la manzana de Cerdà hacia el frente costero.",
        bullets: [
          "Lectura comparada entre retícula ortogonal consolidada y borde marítimo.",
          "Base gráfica y analítica orientada a comunicación y divulgación urbana."
        ],
        note: ""
      },
      {
        id: 6,
        code: "B",
        inDock: true,
        group: "investigacion",
        title: "Proyectos de Taller · Arquitectura UNSAM",
        shortTitle: "Proyectos UNSAM",
        category: "Arquitectura",
        summaryLine: "Selección de obra proyectual reciente en 4.º año (trabajo grupal)",
        ratio: "ratio-wide",
        offset: true,
        visualType: "svg",
        svgVariant: "stone",
        isMaqueta: true,
        line1: "Proyectos UNSAM",
        line2: "4.º AÑO · TRABAJO GRUPAL",
        pointStart: "Recorrido proyectual en taller universitario (4.º año Arquitectura, UNSAM).",
        intervention: "Selección acotada de obra reciente desarrollada en equipo dentro de cátedra.",
        result: "Registro documental del proceso proyectual con acreditación grupal explícita.",
        bridgeLabel: "Ver servicios para estudios →",
        bridgeTarget: "servicios",
        lead: "Selección de dos proyectos académicos recientes (4.º año Arquitectura UNSAM), con acreditación explícita del trabajo grupal.",
        bullets: [
          "Último proyecto de taller y proyecto anterior.",
          "Acreditación transparente del equipo de trabajo y cátedra."
        ],
        note: ""
      }
    ]
  };
})();
