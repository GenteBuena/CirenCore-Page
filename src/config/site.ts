export type IconName =
  | "code"
  | "mobile"
  | "workflow"
  | "users"
  | "blocks"
  | "shield";

const env = import.meta.env;

export const siteConfig = {
  company: {
    name: "CirenCore",
    tagline: "Tecnología que mueve tu negocio",
    location: env.VITE_COMPANY_LOCATION || "Panamá, Ciudad de Panamá",
  },
  contact: {
    email: env.VITE_CONTACT_EMAIL || "kg.projects.team@gmail.com",
    whatsapp: env.VITE_WHATSAPP_NUMBER || "50762277086",
    instagram:
      env.VITE_INSTAGRAM_URL ||
      "https://www.instagram.com/cirencore/?utm_source=ig_web_button_share_sheet",
    linkedin: env.VITE_LINKEDIN_URL || "[LINKEDIN_URL]",
    formEndpoint: env.VITE_CONTACT_ENDPOINT || "",
    whatsappMessage:
      "Hola, conocí CirenCore a través de su página web y me gustaría conversar sobre una solución para mi empresa.",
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
      icon: "code" as IconName,
      number: "01",
      title: "Desarrollo web",
      description:
        "Creamos sitios, plataformas y sistemas internos que conectan la experiencia del usuario con los objetivos del negocio.",
      benefits: ["Diseño UX responsivo", "Rendimiento y seguridad", "Integraciones y escalabilidad"],
    },
    {
      icon: "mobile" as IconName,
      number: "02",
      title: "Desarrollo móvil",
      description:
        "Diseñamos aplicaciones intuitivas para clientes, colaboradores y operaciones que necesitan funcionar desde cualquier lugar.",
      benefits: ["Apps empresariales", "Reservas y pedidos", "Experiencia multiplataforma"],
    },
    {
      icon: "workflow" as IconName,
      number: "03",
      title: "Automatización e IA",
      description:
        "Conectamos herramientas, datos y equipos para reducir tareas repetitivas y acelerar el flujo de información.",
      benefits: ["Flujos automatizados", "Asistentes inteligentes", "APIs y reportes"],
    },
    {
      icon: "users" as IconName,
      number: "04",
      title: "CRM y clientes",
      description:
        "Centralizamos contactos, oportunidades y seguimientos para que cada conversación tenga contexto y continuidad.",
      benefits: ["Gestión comercial", "Automatización de mensajes", "Reportes e integraciones"],
    },
    {
      icon: "blocks" as IconName,
      number: "05",
      title: "ERP y operaciones",
      description:
        "Organizamos procesos de inventario, ventas, pedidos y administración en un sistema con mayor visibilidad.",
      benefits: ["Datos centralizados", "Control operativo", "Decisiones con contexto"],
    },
    {
      icon: "shield" as IconName,
      number: "06",
      title: "Quality Assurance",
      description:
        "Detectamos riesgos, errores y fricciones antes de que impacten al usuario o lleguen a producción.",
      benefits: ["Pruebas funcionales y API", "Regresión y cross-browser", "Automatización y evidencia"],
    },
  ],
  faqs: [
    {
      question: "¿Qué tipo de empresas pueden trabajar con CirenCore?",
      answer:
        "Trabajamos con emprendedores, pymes, comercios y equipos de producto que necesitan organizar su operación, crear una solución digital o mejorar software existente. La recomendación se adapta a la etapa y capacidad de cada empresa.",
    },
    {
      question: "¿Pueden mejorar un sistema que ya existe?",
      answer:
        "Sí. Primero evaluamos su arquitectura, experiencia, riesgos y objetivos. A partir de ese diagnóstico proponemos mejoras graduales, integraciones o una evolución controlada.",
    },
    {
      question: "¿Desarrollan soluciones desde cero?",
      answer:
        "Sí. Podemos acompañar desde la definición del problema y el diseño UX/UI hasta el desarrollo, las pruebas, la implementación y la mejora continua.",
    },
    {
      question: "¿Trabajan con CRM y ERP?",
      answer:
        "Sí. Analizamos el proceso, ayudamos a elegir o adaptar la solución adecuada e integramos los datos y herramientas necesarias para evitar duplicidad de trabajo.",
    },
    {
      question: "¿Qué procesos se pueden automatizar?",
      answer:
        "Seguimientos comerciales, captura y clasificación de datos, reportes, notificaciones, cotizaciones, reservas, pedidos y tareas administrativas, entre otros. La viabilidad depende del proceso y sus reglas.",
    },
    {
      question: "¿Realizan pruebas de aplicaciones existentes?",
      answer:
        "Sí. Ejecutamos pruebas funcionales, responsivas, cross-browser, de API y regresión; documentamos hallazgos con evidencia y podemos crear una estrategia de automatización.",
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
        "Podemos incluir estabilización, soporte, monitoreo y evolución continua según las necesidades del proyecto y el acuerdo de servicio.",
    },
    {
      question: "¿Puedo solicitar primero un diagnóstico?",
      answer:
        "Sí. Es el punto de partida recomendado para entender la situación, identificar oportunidades y definir el siguiente paso con criterio.",
    },
  ],
} as const;

export const serviceOptions = [
  "Desarrollo web",
  "Desarrollo móvil",
  "Automatización",
  "Inteligencia artificial",
  "CRM",
  "ERP",
  "Quality Assurance",
  "Consultoría tecnológica",
  "Otro",
];
