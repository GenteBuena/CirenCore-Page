import {
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Code2,
  Database,
  Gauge,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  MonitorCheck,
  Network,
  Quote,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import {
  FormEvent,
  ReactNode,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import { serviceOptions, siteConfig, type IconName } from "./config/site";
import {
  createProjectMessage,
  createWhatsAppUrl,
  isConfigured,
} from "./utils/contact";

const icons: Record<IconName, typeof Code2> = {
  code: Code2,
  mobile: Smartphone,
  workflow: Workflow,
  users: Users,
  blocks: Blocks,
  shield: ShieldCheck,
};

function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="CirenCore, ir al inicio">
      <img
        className="logo-mark"
        src="/cirencore-symbol.png"
        alt=""
        width="37"
        height="37"
        aria-hidden="true"
      />
      <span className="logo-copy">
        <strong>CirenCore</strong>
        <small>Business technology</small>
      </span>
    </a>
  );
}

function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      className={`button button-${variant} ${className}`}
      href={href}
      onClick={onClick}
    >
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Logo />
        <nav
          id={menuId}
          className={`nav-links ${open ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <Button
            href="#contacto"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Solicitar diagnóstico <ArrowRight size={16} />
          </Button>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual reveal" aria-label="Vista conceptual de una operación conectada">
      <div className="visual-glow" />
      <div className="dashboard">
        <div className="dash-top">
          <div className="dash-brand"><span /><span /><span /></div>
          <div className="dash-status"><span /> Operación en línea</div>
        </div>
        <div className="dash-body">
          <aside className="dash-side" aria-hidden="true">
            <span className="active"><Gauge /></span>
            <span><BarChart3 /></span>
            <span><Users /></span>
            <span><Layers3 /></span>
          </aside>
          <div className="dash-main">
            <div className="dash-heading">
              <div>
                <small>Visibilidad operativa</small>
                <strong>Todo tu negocio, conectado</strong>
              </div>
              <span className="live-pill"><CircleDot /> En vivo</span>
            </div>
            <div className="metric-grid">
              <article>
                <span className="metric-icon blue"><Workflow /></span>
                <div><small>Flujos</small><strong>Automatizados</strong></div>
                <TrendingUp className="metric-trend" />
              </article>
              <article>
                <span className="metric-icon cyan"><Database /></span>
                <div><small>Datos</small><strong>Centralizados</strong></div>
                <CheckCircle2 className="metric-check" />
              </article>
            </div>
            <div className="chart-card">
              <div className="chart-head">
                <div><small>Capacidad operativa</small><strong>Procesos más claros</strong></div>
                <span>Últimas etapas</span>
              </div>
              <div className="chart-bars" aria-hidden="true">
                {[36, 52, 45, 68, 62, 82, 92].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="float-card float-ai">
        <span><Bot /></span>
        <div><small>IA aplicada</small><strong>Clasificación lista</strong></div>
        <Check />
      </div>
      <div className="float-card float-sync">
        <span><Network /></span>
        <div><small>Integraciones</small><strong>CRM + ERP + Web</strong></div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow"><Sparkles /> {eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="hero-badge">
            <span><Zap /></span>
            Consultoría tecnológica orientada a resultados
          </div>
          <h1>
            Tecnología que optimiza procesos y{" "}
            <span>acelera el crecimiento</span> de tu empresa
          </h1>
          <p>
            Desarrollamos soluciones web y móviles, automatizamos procesos,
            implementamos inteligencia artificial y aseguramos la calidad de
            tus productos digitales.
          </p>
          <div className="hero-actions">
            <Button href="#contacto">
              Solicitar diagnóstico <ArrowRight />
            </Button>
            <Button href="#soluciones" variant="secondary">
              Conocer soluciones
            </Button>
          </div>
          <div className="hero-proof">
            <div className="proof-icons" aria-hidden="true">
              <span><Code2 /></span><span><Workflow /></span><span><ShieldCheck /></span>
            </div>
            <p><strong>Una visión integral</strong> para convertir desafíos operativos en soluciones claras.</p>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="container trust-line">
        {["Desarrollo", "Automatización", "Inteligencia Artificial", "CRM + ERP", "Quality Assurance"].map((item) => (
          <span key={item}><CircleDot /> {item}</span>
        ))}
      </div>
    </section>
  );
}

const quickBenefits = [
  { icon: Workflow, title: "Menos tareas manuales", text: "Recupera tiempo para el trabajo que sí necesita criterio." },
  { icon: Gauge, title: "Mayor control operativo", text: "Procesos visibles, medibles y fáciles de supervisar." },
  { icon: ShieldCheck, title: "Experiencias confiables", text: "Software validado antes de afectar a tus usuarios." },
  { icon: TrendingUp, title: "Preparado para crecer", text: "Soluciones mantenibles que evolucionan con tu negocio." },
];

function Benefits() {
  return (
    <section className="benefit-strip" aria-label="Beneficios principales">
      <div className="container benefit-grid">
        {quickBenefits.map(({ icon: Icon, title, text }) => (
          <article key={title} className="benefit-item reveal">
            <span><Icon /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

const problems = [
  "Información dispersa entre archivos, correos y chats",
  "Procesos manuales que consumen demasiadas horas",
  "Errores repetitivos y datos duplicados",
  "Falta de seguimiento a clientes y oportunidades",
  "Sistemas que no se comunican entre sí",
  "Software que llega a producción con fallos",
  "Experiencias digitales que no convierten",
  "Operaciones que dependen de una sola persona",
];

function Problems() {
  return (
    <section className="section problems" id="soluciones">
      <div className="container problems-grid">
        <div className="problem-copy reveal">
          <SectionHeading
            eyebrow="El punto de partida"
            title="¿Tu empresa pierde tiempo en procesos que podrían optimizarse?"
            text="Cuando la operación depende de pasos manuales y herramientas aisladas, crecer se vuelve más complejo de lo necesario."
          />
          <div className="problem-callout">
            <Search />
            <p><strong>Primero entendemos dónde está la fricción.</strong> Después diseñamos una solución viable para tu operación.</p>
          </div>
        </div>
        <div className="problem-panel reveal">
          <div className="panel-label">Señales frecuentes</div>
          <div className="problem-list">
            {problems.map((problem, index) => (
              <div key={problem}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{problem}</p>
                <ArrowRight />
              </div>
            ))}
          </div>
          <footer>
            <CheckCircle2 />
            <p>CirenCore analiza el problema, diseña la solución y acompaña su implementación.</p>
          </footer>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="servicios">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            eyebrow="Capacidades conectadas"
            title="Una solución completa, no piezas aisladas"
            text="Combinamos estrategia, diseño, desarrollo, automatización y calidad para resolver el problema de principio a fin."
          />
          <Button href="#contacto" variant="secondary">
            Hablemos de tu proyecto <ArrowRight />
          </Button>
        </div>
        <div className="services-grid">
          {siteConfig.services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article className="service-card reveal" key={service.title}>
                <div className="service-top">
                  <span className="service-icon"><Icon /></span>
                  <small>{service.number}</small>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.benefits.map((benefit) => (
                    <li key={benefit}><Check /> {benefit}</li>
                  ))}
                </ul>
                <a href="#contacto" aria-label={`Consultar sobre ${service.title}`}>
                  Explorar solución <ArrowRight />
                </a>
              </article>
            );
          })}
        </div>
        <div className="qa-band reveal">
          <div className="qa-band-icon"><MonitorCheck /></div>
          <div>
            <span className="eyebrow eyebrow-light">Quality Assurance integral</span>
            <h3>La calidad no es una etapa final. Es parte del proceso.</h3>
            <p>Pruebas funcionales, regresión, validación responsiva, cross-browser, API, evidencia y automatización durante el ciclo de desarrollo.</p>
          </div>
          <Button href="#contacto" variant="light">Evaluar mi software <ArrowRight /></Button>
        </div>
      </div>
    </section>
  );
}

const needs = [
  { icon: Target, label: "Crecimiento", title: "Necesito conseguir más clientes", text: "Web, landing pages, formularios, CRM, analítica y seguimiento automatizado.", accent: "blue" },
  { icon: Layers3, label: "Operación", title: "Necesito organizar mi operación", text: "ERP, paneles internos, pedidos, citas, inventario e integración de sistemas.", accent: "cyan" },
  { icon: Bot, label: "Eficiencia", title: "Necesito eliminar tareas repetitivas", text: "Flujos automatizados, IA, procesamiento de datos y conexión entre herramientas.", accent: "violet" },
  { icon: Code2, label: "Producto", title: "Necesito desarrollar una plataforma", text: "Análisis, UX/UI, desarrollo web o móvil, QA y acompañamiento de producto.", accent: "green" },
  { icon: ShieldCheck, label: "Calidad", title: "Necesito mejorar mi software", text: "Auditoría QA, pruebas manuales, automatización, reportes y plan de mejora.", accent: "orange" },
];

function Needs() {
  const [active, setActive] = useState(0);
  const ActiveIcon = needs[active].icon;
  return (
    <section className="section needs-section">
      <div className="container">
        <SectionHeading
          eyebrow="Empieza por tu necesidad"
          title="¿Qué quieres cambiar en tu empresa?"
          text="No necesitas llegar con una especificación técnica. Cuéntanos el resultado que buscas y te ayudamos a definir el camino."
          centered
        />
        <div className="needs-layout reveal">
          <div className="needs-tabs" role="tablist" aria-label="Necesidades frecuentes">
            {needs.map((need, index) => (
              <button
                key={need.title}
                role="tab"
                type="button"
                aria-selected={active === index}
                onClick={() => setActive(index)}
              >
                <span className={`need-mini ${need.accent}`}><need.icon /></span>
                <span><small>{need.label}</small><strong>{need.title}</strong></span>
                <ArrowRight />
              </button>
            ))}
          </div>
          <div className={`need-detail ${needs[active].accent}`} role="tabpanel">
            <span className="need-large"><ActiveIcon /></span>
            <small>{needs[active].label}</small>
            <h3>{needs[active].title}</h3>
            <p>{needs[active].text}</p>
            <div className="need-route">
              <span>Diagnóstico</span><ArrowRight /><span>Solución</span><ArrowRight /><span>Implementación</span>
            </div>
            <Button href="#contacto">Evaluar esta necesidad <ArrowRight /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const process = [
  { number: "01", title: "Diagnóstico", text: "Entendemos el contexto, la fricción y el resultado que necesitas." },
  { number: "02", title: "Definición", text: "Priorizamos necesidades, usuarios, alcance y criterios de éxito." },
  { number: "03", title: "Diseño", text: "Convertimos el análisis en una experiencia y una solución técnica clara." },
  { number: "04", title: "Implementación", text: "Construimos por etapas, comunicamos avances y validamos entregables." },
  { number: "05", title: "Pruebas y evolución", text: "Verificamos la calidad, entregamos y acompañamos el siguiente ciclo." },
];

function Process() {
  return (
    <section className="section process-section" id="proceso">
      <div className="container">
        <div className="process-head">
          <SectionHeading
            eyebrow="Cómo trabajamos"
            title="Claridad antes de escribir la primera línea de código"
          />
          <Quote />
          <p>No comenzamos desarrollando. Primero entendemos el problema, los usuarios y el resultado que la empresa necesita.</p>
        </div>
        <div className="process-track">
          <div className="track-line" aria-hidden="true" />
          {process.map((step) => (
            <article key={step.number} className="process-step reveal">
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const outcomes = [
  "Procesos más claros",
  "Menor trabajo manual",
  "Mejor seguimiento",
  "Información centralizada",
  "Menos errores operativos",
  "Productos más confiables",
  "Mayor capacidad de atención",
  "Decisiones con mejor visibilidad",
];

function Outcomes() {
  return (
    <section className="outcomes-section">
      <div className="container outcomes-grid">
        <div className="outcomes-copy reveal">
          <span className="eyebrow eyebrow-light"><TrendingUp /> Resultados que importan</span>
          <h2>La tecnología debe hacer que el negocio funcione mejor</h2>
          <p>Diseñamos cada solución para crear una mejora observable en la forma de operar, atender y decidir.</p>
          <Button href="#contacto" variant="light">Descubrir oportunidades <ArrowRight /></Button>
        </div>
        <div className="outcome-list reveal">
          {outcomes.map((outcome, index) => (
            <div key={outcome}><span>{index + 1}</span><p>{outcome}</p><Check /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const useCases = [
  { icon: Smartphone, category: "Barberías y salones", text: "Reservas, servicios, precios, WhatsApp y seguimiento de clientes.", tags: ["Web", "Reservas", "CRM"] },
  { icon: Users, category: "Empresas de servicios", text: "Formularios, CRM, cotizaciones y seguimiento comercial automatizado.", tags: ["CRM", "Ventas", "Automatización"] },
  { icon: Blocks, category: "Comercio electrónico", text: "Integraciones, pedidos, automatización y pruebas de calidad.", tags: ["E-commerce", "ERP", "QA"] },
  { icon: Code2, category: "Equipos de software", text: "Requerimientos, pruebas, reportes de errores y automatización.", tags: ["Producto", "QA", "Testing"] },
];

function UseCases() {
  return (
    <section className="section use-cases">
      <div className="container">
        <SectionHeading
          eyebrow="Soluciones que podemos implementar"
          title="Tecnología aplicada a situaciones reales"
          text="Ejemplos de cómo podemos combinar nuestras capacidades según el tipo de operación. No representan casos de clientes."
        />
        <div className="case-grid">
          {useCases.map(({ icon: Icon, category, text, tags }) => (
            <article key={category} className="case-card reveal">
              <span className="case-icon"><Icon /></span>
              <h3>{category}</h3>
              <p>{text}</p>
              <div>{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href="#contacto">Ver posibilidad <ArrowRight /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const differences = [
  "Analizamos antes de desarrollar",
  "Diseñamos para tu operación real",
  "Unimos desarrollo, automatización y QA",
  "Comunicamos avances con claridad",
  "Entregables verificables",
  "Soluciones mantenibles",
  "Acompañamiento en la implementación",
  "Foco en usuarios y negocio",
];

function About() {
  return (
    <section className="section about-section" id="nosotros">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <div className="core-rings">
            <div className="ring ring-one" />
            <div className="ring ring-two" />
            <div className="ring ring-three" />
            <div className="core-center"><span>C</span><small>CORE</small></div>
            <span className="orbit orbit-one"><Code2 /></span>
            <span className="orbit orbit-two"><Workflow /></span>
            <span className="orbit orbit-three"><ShieldCheck /></span>
          </div>
          <div className="about-card">
            <small>Nuestra visión</small>
            <strong>Negocio + Tecnología + Calidad</strong>
          </div>
        </div>
        <div className="about-copy reveal">
          <SectionHeading
            eyebrow="Sobre CirenCore"
            title="Una consultoría que entiende el panorama completo"
          />
          <p>CirenCore ayuda a empresas y emprendedores a transformar procesos, productos e ideas en soluciones digitales funcionales, escalables y orientadas a resultados.</p>
          <p>Combinamos desarrollo de software, análisis de negocio, automatización, inteligencia artificial, gestión de producto y aseguramiento de calidad para ofrecer una visión integral de cada proyecto.</p>
          <div className="differences">
            {differences.map((item) => <span key={item}><CheckCircle2 /> {item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq-section" id="preguntas">
      <div className="container faq-grid">
        <div className="faq-intro">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Respuestas claras antes de comenzar"
            text="Cada proyecto es diferente, pero estas respuestas te ayudarán a entender cómo podemos colaborar."
          />
          <div className="faq-contact">
            <MessageCircle />
            <div><strong>¿Tienes otra pregunta?</strong><p>Conversemos sobre tu situación.</p></div>
            <a href="#contacto">Escríbenos <ArrowRight /></a>
          </div>
        </div>
        <div className="accordion">
          {siteConfig.faqs.map((faq, index) => {
            const expanded = open === index;
            return (
              <article className={expanded ? "is-open" : ""} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {faq.question}
                    <ChevronDown />
                  </button>
                </h3>
                <div className="answer" aria-hidden={!expanded}>
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type FormStatus = { kind: "idle" | "loading" | "success" | "fallback" | "error"; message: string };

function Contact() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });
  const whatsappConfigured = isConfigured(siteConfig.contact.whatsapp);
  const defaultWhatsAppUrl = useMemo(
    () => createWhatsAppUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage),
    [],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data.website) return;
    setStatus({ kind: "loading", message: "Enviando tu solicitud…" });

    if (!siteConfig.contact.formEndpoint) {
      const message = createProjectMessage({
        name: data.name,
        company: data.company,
        service: data.service,
        message: data.message,
      });
      const fallbackUrl = createWhatsAppUrl(siteConfig.contact.whatsapp, message);
      setStatus({
        kind: "fallback",
        message: whatsappConfigured
          ? "El canal directo está listo. Continúa por WhatsApp para enviarnos tu solicitud."
          : "El formulario está validado, pero falta configurar VITE_CONTACT_ENDPOINT o VITE_WHATSAPP_NUMBER.",
      });
      if (whatsappConfigured) window.open(fallbackUrl, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      const response = await fetch(siteConfig.contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "cirencore-web" }),
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus({
        kind: "success",
        message: "Recibimos tu solicitud. Nos pondremos en contacto contigo por los datos indicados.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "No pudimos enviar la solicitud. Intenta de nuevo o utiliza el canal de WhatsApp.",
      });
    }
  }

  return (
    <section className="contact-section" id="contacto">
      <div className="container">
        <div className="contact-banner reveal">
          <div>
            <span className="eyebrow eyebrow-light"><MessageCircle /> Próximo paso</span>
            <h2>Conversemos sobre el próximo paso de tu empresa</h2>
            <p>Cuéntanos qué proceso necesitas mejorar, qué producto quieres desarrollar o qué desafío tecnológico estás enfrentando.</p>
          </div>
          <div className="banner-actions">
            <a className="button button-light" href="#formulario">Solicitar diagnóstico <ArrowRight /></a>
            <a
              className="button button-ghost-light"
              href={defaultWhatsAppUrl}
              target={whatsappConfigured ? "_blank" : undefined}
              rel="noreferrer"
            >
              <MessageCircle /> Hablar por WhatsApp
            </a>
          </div>
        </div>
        <div className="contact-grid">
          <div className="contact-copy reveal">
            <span className="eyebrow"><Mail /> Cuéntanos tu reto</span>
            <h2>Una buena solución comienza con una conversación clara.</h2>
            <p>Evaluaremos tu situación y te orientaremos sobre una alternativa viable, sin compromisos universales de tiempo o costo.</p>
            <div className="contact-points">
              <div><span>01</span><p><strong>Describe el contexto</strong> No necesitas usar términos técnicos.</p></div>
              <div><span>02</span><p><strong>Revisamos la necesidad</strong> Identificamos preguntas y oportunidades.</p></div>
              <div><span>03</span><p><strong>Definimos el siguiente paso</strong> Te proponemos una ruta realista.</p></div>
            </div>
            <div className="privacy-note"><ShieldCheck /><p>Usaremos tus datos únicamente para responder a esta solicitud.</p></div>
          </div>
          <form className="contact-form reveal" id="formulario" onSubmit={handleSubmit} noValidate={false}>
            <div className="form-head">
              <div><small>Diagnóstico inicial</small><h3>Hablemos de tu proyecto</h3></div>
              <span>Campos con * son obligatorios</span>
            </div>
            <div className="form-row">
              <label>Nombre *<input name="name" autoComplete="name" required minLength={2} placeholder="Tu nombre" /></label>
              <label>Empresa<input name="company" autoComplete="organization" placeholder="Nombre de tu empresa" /></label>
            </div>
            <div className="form-row">
              <label>Correo *<input name="email" type="email" autoComplete="email" required placeholder="nombre@empresa.com" /></label>
              <label>Teléfono o WhatsApp *<input name="phone" type="tel" autoComplete="tel" required minLength={7} placeholder="+507 6000-0000" /></label>
            </div>
            <label>Servicio de interés *
              <select name="service" required defaultValue="">
                <option value="" disabled>Selecciona una opción</option>
                {serviceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label>¿Qué necesitas resolver? *
              <textarea name="message" required minLength={20} rows={5} placeholder="Cuéntanos brevemente el contexto, el problema y el resultado que buscas." />
            </label>
            <label>Presupuesto estimado <span className="optional">Opcional</span>
              <select name="budget" defaultValue="">
                <option value="">Prefiero conversarlo</option>
                <option>Menos de USD 2,500</option>
                <option>USD 2,500 – 5,000</option>
                <option>USD 5,000 – 10,000</option>
                <option>Más de USD 10,000</option>
              </select>
            </label>
            <label className="honeypot" aria-hidden="true">Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <label className="consent">
              <input type="checkbox" name="consent" required />
              <span>Acepto el tratamiento de mis datos para recibir respuesta a esta solicitud. *</span>
            </label>
            <button className="button button-primary submit-button" type="submit" disabled={status.kind === "loading"}>
              {status.kind === "loading" ? "Enviando…" : "Enviar solicitud"} <ArrowRight />
            </button>
            {status.kind !== "idle" && (
              <div className={`form-status ${status.kind}`} role="status">
                {status.kind === "success" ? <CheckCircle2 /> : <CircleDot />}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = [
    { label: "Instagram", icon: Instagram, href: siteConfig.contact.instagram },
    { label: "LinkedIn", icon: Linkedin, href: siteConfig.contact.linkedin },
    { label: "WhatsApp", icon: MessageCircle, href: createWhatsAppUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage) },
  ];
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Logo />
          <p>Transformamos procesos, ideas y desafíos empresariales en soluciones tecnológicas que permiten trabajar mejor y crecer con mayor control.</p>
          <div className="socials">
            {socialLinks.map(({ label, icon: Icon, href }) => (
              <a key={label} href={isConfigured(href) || href.startsWith("http") ? href : "#contacto"} aria-label={label}><Icon /></a>
            ))}
          </div>
        </div>
        <div>
          <h3>Servicios</h3>
          {siteConfig.services.map((service) => <a key={service.title} href="#servicios">{service.title}</a>)}
        </div>
        <div>
          <h3>Navegación</h3>
          {siteConfig.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          <a href="#contacto">Contacto</a>
        </div>
        <div className="footer-contact">
          <h3>Contacto</h3>
          <a href={isConfigured(siteConfig.contact.email) ? `mailto:${siteConfig.contact.email}` : "#contacto"}><Mail /> {siteConfig.contact.email}</a>
          <a href="#contacto"><MessageCircle /> {siteConfig.contact.whatsapp}</a>
          <p><CircleDot /> {siteConfig.company.location}</p>
          <small>Datos editables en <code>src/config/site.ts</code> o variables de entorno.</small>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} CirenCore. Todos los derechos reservados.</p>
        <div><a href="#contacto">Aviso de privacidad</a><a href="#contacto">Términos y condiciones</a></div>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Benefits />
        <Problems />
        <Services />
        <Needs />
        <Process />
        <Outcomes />
        <UseCases />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
