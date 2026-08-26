export type IconName =
  | "diagnose"
  | "growth"
  | "automate"
  | "build"
  | "optimize";

const env = import.meta.env;

export const siteConfig = {
  company: {
    name: "CirenCore",
    tagline: "Tecnología y crecimiento para negocios",
    location: env.VITE_COMPANY_LOCATION || "Panamá, Ciudad de Panamá",
  },
  contact: {
    email: env.VITE_CONTACT_EMAIL || "cirencore.contact@gmail.com",
    whatsapp: env.VITE_WHATSAPP_NUMBER || "50762277086",
    instagram:
      env.VITE_INSTAGRAM_URL ||
      "https://www.instagram.com/cirencore/?utm_source=ig_web_button_share_sheet",
    linkedin: env.VITE_LINKEDIN_URL || "[LINKEDIN_URL]",
    formEndpoint: env.VITE_CONTACT_ENDPOINT || "",
    whatsappMessage:
      "Hola, conocí CirenCore a través de su página web y me gustaría solicitar un diagnóstico para identificar oportunidades de crecimiento y mejora en mi empresa.",
  },
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Soluciones", href: "#soluciones" },
    { label: "Cómo trabajamos", href: "#proceso" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  services: [
    {
      icon: "diagnose" as IconName,
      number: "01",
      title: "CirenCore Diagnose",
      description:
        "Auditamos el exterior y el interior del negocio para detectar dónde se pierden clientes, tiempo o dinero y priorizar las oportunidades con mayor impacto.",
      benefits: ["Auditoría digital 360°", "Mapa de oportunidades", "Roadmap priorizado por impacto y ROI"],
    },
    {
      icon: "growth" as IconName,
      number: "02",
      title: "CirenCore Growth",
      description:
        "Diseñamos sistemas de adquisición y conversión que conectan presencia digital, campañas, ofertas, funnels y seguimiento comercial.",
      benefits: ["Meta, Google y TikTok Ads", "SEO local, funnels y CRO", "Atribución y conversión de leads"],
    },
    {
      icon: "automate" as IconName,
      number: "03",
      title: "CirenCore Automate",
      description:
        "Conectamos canales, datos y equipos para responder más rápido, dar seguimiento y reducir trabajo manual mediante CRM, automatización e IA aplicada.",
      benefits: ["CRM y seguimiento comercial", "Agentes y flujos de WhatsApp", "Integraciones, reportes y asistentes"],
    },
    {
      icon: "build" as IconName,
      number: "04",
      title: "CirenCore Build",
      description:
        "Construimos la infraestructura digital que el negocio realmente necesita: sitios, ecommerce, aplicaciones, plataformas y software a medida.",
      benefits: ["Web y ecommerce", "Aplicaciones web y móviles", "Software, sistemas e integraciones"],
    },
    {
      icon: "optimize" as IconName,
      number: "05",
      title: "CirenCore Optimize",
      description:
        "Medimos, mantenemos y mejoramos continuamente campañas, automatizaciones, software e infraestructura para que la inversión siga produciendo resultados.",
      benefits: ["Métricas y dashboards", "Soporte, QA y mantenimiento", "Optimización continua y evolución"],
    },
  ],
  faqs: [
    {
      question: "¿Qué tipo de empresas pueden trabajar con CirenCore?",
      answer:
        "Trabajamos principalmente con pymes y empresas en crecimiento que ya tienen una operación visible y pierden oportunidades por captación débil, seguimiento manual, procesos fragmentados o tecnología insuficiente. Atendemos salud privada, inmobiliarias, servicios profesionales, educación, fitness y bienestar, belleza, hospitalidad, automotriz, ecommerce, logística y otros negocios con un problema verificable y capacidad de implementación.",
    },
    {
      question: "¿Qué incluye el diagnóstico inicial?",
      answer:
        "Revisamos la presencia digital, adquisición, conversión, reputación, competencia y experiencia del cliente; también exploramos ventas, atención, CRM, WhatsApp, tareas manuales, reportes, software y datos. Luego priorizamos las oportunidades por impacto, viabilidad y retorno potencial.",
    },
    {
      question: "¿Tengo que contratar todos los servicios?",
      answer:
        "No. El diagnóstico determina la combinación necesaria. Un negocio puede requerir Growth y Automate; otro, Diagnose, Build y Optimize. No recomendamos tecnología, campañas o desarrollo si todavía no resuelven el problema prioritario.",
    },
    {
      question: "¿Pueden mejorar o construir sistemas?",
      answer:
        "Sí. Podemos mejorar herramientas existentes o construir webs, ecommerce, aplicaciones, plataformas, CRM, integraciones y software a medida. El alcance se define a partir del resultado de negocio, no de una tecnología predeterminada.",
    },
    {
      question: "¿Qué procesos se pueden automatizar?",
      answer:
        "Seguimientos comerciales, captura y clasificación de datos, reportes, notificaciones, cotizaciones, reservas, pedidos y tareas administrativas, entre otros. La viabilidad depende del proceso y sus reglas.",
    },
    {
      question: "¿Cómo utilizan inteligencia artificial?",
      answer:
        "La IA es una tecnología habilitadora, no una promesa vacía. La aplicamos cuando mejora una tarea concreta: clasificación, atención, seguimiento, análisis, generación de reportes, asistencia operativa o procesamiento de información.",
    },
    {
      question: "¿Cómo se determina el precio de un proyecto?",
      answer:
        "Depende del alcance, complejidad, integraciones, nivel de diseño y acompañamiento requerido. El diagnóstico inicial nos permite preparar una propuesta clara por etapas.",
    },
    {
      question: "¿Cuánto tiempo puede tomar una implementación?",
      answer:
        "Varía según el alcance y las dependencias. Después de definir prioridades entregamos un plan realista con etapas, hitos y criterios verificables.",
    },
    {
      question: "¿Ofrecen soporte después de la entrega?",
      answer:
        "Sí. CirenCore Optimize puede incluir estabilización, soporte, QA, monitoreo, campañas, mantenimiento, reportes, optimización de conversiones, infraestructura y evolución continua.",
    },
    {
      question: "¿Puedo solicitar primero un diagnóstico?",
      answer:
        "Sí. Es el punto de partida recomendado para entender la situación, identificar oportunidades y definir el siguiente paso con criterio.",
    },
  ],
} as const;

export const serviceOptions = [
  "CirenCore Diagnose — Auditoría y roadmap",
  "CirenCore Growth — Marketing y conversión",
  "CirenCore Automate — CRM, automatización e IA",
  "CirenCore Build — Web, apps y software",
  "CirenCore Optimize — Soporte y mejora continua",
  "Necesito una recomendación",
  "Otro",
];
