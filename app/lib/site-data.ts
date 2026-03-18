export type Subcategory = {
  title: string;
  slug: string;
  description: string;
  highlights: string[];
};

export type Category = {
  title: string;
  slug: string;
  description: string;
  cta: string;
  image: string;
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  {
    title: "Servicios",
    slug: "servicios",
    description:
      "Soluciones pensadas para empresas y equipos que buscan mejorar su experiencia digital.",
    cta: "Ver servicios",
    image: "/placeholders/section-two.svg",
    subcategories: [
      {
        title: "Consultoria",
        slug: "consultoria",
        description: "Acompanamiento estrategico para definir prioridades y objetivos.",
        highlights: [
          "Diagnostico inicial",
          "Mapa de oportunidades",
          "Plan de accion por etapas",
        ],
      },
      {
        title: "Implementacion",
        slug: "implementacion",
        description: "Ejecucion tecnica con enfoque en calidad y resultados medibles.",
        highlights: [
          "Configuracion de plataforma",
          "Integraciones clave",
          "Seguimiento de entregables",
        ],
      },
      {
        title: "Soporte",
        slug: "soporte",
        description: "Atencion continua para mantener estabilidad y evolucion del proyecto.",
        highlights: [
          "Canales de ayuda",
          "Actualizaciones programadas",
          "Reporte de mejoras",
        ],
      },
    ],
  },
  {
    title: "Productos",
    slug: "productos",
    description:
      "Herramientas listas para usar, con interfaces limpias y enfoque en productividad.",
    cta: "Explorar productos",
    image: "/placeholders/carousel-1.svg",
    subcategories: [
      {
        title: "Plataforma web",
        slug: "plataforma-web",
        description: "Panel de control para operar procesos de forma simple y visual.",
        highlights: [
          "Dashboards claros",
          "Filtros personalizados",
          "Reportes descargables",
        ],
      },
      {
        title: "Modulo movil",
        slug: "modulo-movil",
        description: "Experiencia adaptable para usuarios que trabajan desde cualquier lugar.",
        highlights: [
          "Vistas optimizadas",
          "Alertas inteligentes",
          "Sincronizacion automatica",
        ],
      },
      {
        title: "Automatizaciones",
        slug: "automatizaciones",
        description: "Flujos repetitivos convertidos en procesos automaticos y seguros.",
        highlights: [
          "Reglas por evento",
          "Plantillas reutilizables",
          "Control de auditoria",
        ],
      },
    ],
  },
  {
    title: "Recursos",
    slug: "recursos",
    description:
      "Material util para aprender, implementar y escalar con buenas practicas.",
    cta: "Ir a recursos",
    image: "/placeholders/carousel-2.svg",
    subcategories: [
      {
        title: "Guias",
        slug: "guias",
        description: "Documentos paso a paso para equipos tecnicos y de negocio.",
        highlights: [
          "Checklist de inicio",
          "Arquitectura sugerida",
          "Matriz de roles",
        ],
      },
      {
        title: "Casos de uso",
        slug: "casos-de-uso",
        description: "Ejemplos reales para inspirar y acelerar decisiones.",
        highlights: [
          "Escenarios por industria",
          "Metricas comparables",
          "Lecciones aprendidas",
        ],
      },
      {
        title: "Biblioteca",
        slug: "biblioteca",
        description: "Repositorio central con activos visuales y plantillas editables.",
        highlights: [
          "Iconos y componentes",
          "Recursos descargables",
          "Versiones organizadas",
        ],
      },
    ],
  },
  {
    title: "Comunidad",
    slug: "comunidad",
    description:
      "Espacios colaborativos para compartir ideas, soporte y recomendaciones.",
    cta: "Unirme a comunidad",
    image: "/placeholders/carousel-3.svg",
    subcategories: [
      {
        title: "Eventos",
        slug: "eventos",
        description: "Sesiones virtuales y presenciales para conectar con especialistas.",
        highlights: [
          "Calendario mensual",
          "Ponentes invitados",
          "Networking guiado",
        ],
      },
      {
        title: "Foro",
        slug: "foro",
        description: "Conversaciones por tema para resolver dudas y compartir avances.",
        highlights: [
          "Moderacion activa",
          "Respuestas destacadas",
          "Etiquetas por categoria",
        ],
      },
      {
        title: "Mentorias",
        slug: "mentorias",
        description: "Acompanamiento personalizado para equipos en etapa de crecimiento.",
        highlights: [
          "Sesiones 1 a 1",
          "Objetivos trimestrales",
          "Seguimiento con bitacora",
        ],
      },
    ],
  },
];

export const carouselSlides = [
  {
    title: "Experiencia visual moderna",
    description: "Estructuras limpias con espacio para imagenes de producto.",
    image: "/placeholders/carousel-1.svg",
  },
  {
    title: "Contenido enfocado en conversion",
    description: "Mensajes claros con llamadas a la accion visibles.",
    image: "/placeholders/carousel-2.svg",
  },
  {
    title: "Componentes para crecer rapido",
    description: "Bloques listos para personalizar segun tu marca.",
    image: "/placeholders/carousel-3.svg",
  },
];

export const references = [
  {
    title: "Caso destacado",
    body: "Equipo comercial aumento conversion en 28% despues del rediseno.",
  },
  {
    title: "Referencia sector educativo",
    body: "Institucion digitalizo sus procesos internos en menos de 6 semanas.",
  },
  {
    title: "Referencia sector salud",
    body: "Plataforma de citas mejoro su tiempo de respuesta en soporte.",
  },
];

export const recommendations = [
  "Usar imagenes reales de tu producto para reforzar confianza.",
  "Mantener mensajes cortos en encabezados y CTAs.",
  "Agregar iconos por categoria para mejorar la lectura visual.",
  "Revisar metricas de conversion cada sprint para iterar rapido.",
];

export const faqs = [
  {
    question: "Como personalizo esta plantilla?",
    answer:
      "Puedes editar textos, colores e imagenes desde los componentes y la data central en app/lib/site-data.ts.",
  },
  {
    question: "Esta lista para dispositivos moviles?",
    answer:
      "Si. La estructura usa grid y layout flexible para verse bien en pantallas pequenas, medianas y grandes.",
  },
  {
    question: "Puedo agregar mas categorias?",
    answer:
      "Si. Solo agrega un nuevo objeto en categories con slug y subcategorias para generar su pagina automaticamente.",
  },
  {
    question: "Donde coloco iconos e imagenes finales?",
    answer:
      "Puedes reemplazar los archivos de /public/placeholders o agregar nuevos recursos en /public.",
  },
];

export const footerColumns = [
  {
    title: "Enlaces",
    links: [
      { label: "Inicio", href: "/" },
      { label: "Servicios", href: "/categorias/servicios" },
      { label: "Productos", href: "/categorias/productos" },
      { label: "Recursos", href: "/categorias/recursos" },
    ],
  },
  {
    title: "Soporte",
    links: [
      { label: "Centro de ayuda", href: "/#faq" },
      { label: "Contacto", href: "/#contacto" },
      { label: "Politica de privacidad", href: "/#privacidad" },
      { label: "Terminos", href: "/#terminos" },
    ],
  },
  {
    title: "Redes",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "YouTube", href: "https://youtube.com" },
      { label: "X", href: "https://x.com" },
    ],
  },
];
