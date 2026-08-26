# CirenCore — Sitio corporativo

Landing page comercial de CirenCore construida con React, TypeScript y Vite. Presenta a CirenCore como **Business Growth & Technology Partner** y organiza su oferta en Diagnose, Growth, Automate, Build y Optimize.

La dirección estratégica, el ICP, las verticales prioritarias, el funnel comercial y el modelo de ingresos se mantienen en [`docs/CIRENCORE_STRATEGY.md`](docs/CIRENCORE_STRATEGY.md).

## Ejecutar localmente

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

Para verificar una versión de producción:

```bash
npm run lint
npm run test
npm run build
npm run preview
```

## Configurar datos editables

Los textos, servicios, preguntas frecuentes y datos base están centralizados en `src/config/site.ts`.

1. Copia `.env.example` como `.env.local`.
2. Sustituye los placeholders por los datos públicos reales.
3. Reinicia el servidor de desarrollo.

```env
VITE_WHATSAPP_NUMBER=50760000000
VITE_CONTACT_EMAIL=cirencore.contact@gmail.com
VITE_INSTAGRAM_URL=https://instagram.com/usuario
VITE_LINKEDIN_URL=https://linkedin.com/company/empresa
VITE_COMPANY_LOCATION=Panamá
VITE_CONTACT_ENDPOINT=https://api.dominio.com/contact
```

`VITE_WHATSAPP_NUMBER` debe contener solo el código de país y el número. No agregues credenciales privadas a variables `VITE_*`, porque forman parte del código público del navegador.

## Conectar el formulario

Si `VITE_CONTACT_ENDPOINT` está definido, el sitio envía una petición `POST` JSON con los campos del formulario y `source: "cirencore-web"`. El endpoint debe:

- aceptar `Content-Type: application/json`;
- validar y sanear todos los campos en el servidor;
- aplicar rate limiting y protección antispam;
- responder con un estado HTTP 2xx cuando la solicitud se reciba;
- configurar CORS para el dominio final.

Si no hay endpoint, el formulario prepara el mensaje y abre WhatsApp cuando el número está configurado. Si ambos canales siguen como placeholders, muestra una instrucción clara sin afirmar que la solicitud fue recibida.

## SEO y dominio

Antes de publicar, reemplaza `[YOUR_DOMAIN]` en:

- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`

También puedes reemplazar `public/og-cover.svg` y `public/favicon.svg` por los recursos finales de marca.

## Despliegue

El resultado de `npm run build` se genera en `dist/`. Puede publicarse en un hosting estático compatible con Vite. Configura las variables públicas durante el build y sirve `index.html` como documento principal.

## Decisiones técnicas

- Visual tecnológico construido con HTML y CSS para evitar imágenes pesadas y cambios de diseño acumulativos.
- Datos comerciales centralizados y componentes generados desde configuración.
- Animaciones con CSS e `IntersectionObserver`, desactivadas con `prefers-reduced-motion`.
- Iconografía vectorial con Lucide.
- Formulario desacoplado del backend y honeypot básico; la seguridad real debe reforzarse en el endpoint.
- Navegación semántica, foco visible, menú accesible por teclado y acordeón con estados ARIA.
