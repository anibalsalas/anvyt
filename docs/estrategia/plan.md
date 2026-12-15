# Plan estratégico y de implementación de anvynt

Fuente de verdad del rediseño. Decisiones del 15-dic-2026. Restricciones legales vigentes: [normativa-servidor-cas.md](normativa-servidor-cas.md).

## 1. Arquitectura de marca

Una sola marca, **anvynt** (minúsculas, como el logo), con tres líneas y capacidades transversales. Sin submarcas visuales.

```
anvynt — Ingeniería de software · IA · Automatización
├── Empresas  (Business)   soluciones por problema para el sector privado
├── GovTech                línea para entidades públicas (misma identidad, tono más institucional)
└── Productos (Products)   productos propios con nombre descriptivo: "anvynt Quote", "anvynt Docs"…
Transversal: IA con supervisión humana · automatización · arquitectura · seguridad
```

- **Voz:** "anvynt" como sujeto ("anvynt diseña…"). El fundador habla en primera persona solo en "Nosotros".
  No se usa "nuestro equipo" mientras no exista.
- **Mensaje principal:** software inteligente que se integra a lo que ya usas.
- **Diferenciador:** experiencia en gestión pública + ingeniería de software empresarial + IA con control humano.
  Se presenta como **trayectoria del fundador**, nunca como contratos de anvynt.
- **Complementar, no reemplazar:** cada solución parte de las herramientas que el cliente ya usa.

## 2. Diseño escalable y mantenible

El sitio debe crecer sin rehacerse cuando el fundador deje el régimen CAS y opere como tercero.

| Principio | Cómo se aplica |
|---|---|
| Contenido como datos | Todo texto en `src/i18n/`. Cada página tiene su archivo (`es.json` común + `es.<pagina>.json`) y `getDictionary` los combina. ES y EN con las mismas claves (`npm run check:i18n`) |
| Registro único de productos y soluciones | Listas en i18n con `slug` y, en productos, un `status` obligatorio. Las rutas se generan con `generateStaticParams` |
| Estado legal configurable | `src/lib/lines.js` define cada línea y si está **habilitada para venta** (`sales: true/false`). GovTech hoy: `false`, lo que muestra un aviso y no ofrece "solicitar propuesta". Al dejar el régimen CAS, se cambia un valor, no el diseño |
| Design system compartido | Tokens semánticos en `globals.css` (variables CSS) mapeados en Tailwind. Componentes base en `src/components/ui/` |
| Componentes de servidor por defecto | Los de cliente reciben solo los textos que usan, para no serializar el diccionario completo |
| Un solo CTA | `WhatsAppCTA`; mensajes prellenados por contexto y código de referencia por línea |
| Movimiento opcional | CSS para microinteracciones; GSAP solo en hero, diagrama y proceso, siempre con `prefers-reduced-motion` |

## 3. Sitemap

| Ruta ES | Ruta EN | Contenido |
|---|---|---|
| `/` | `/en/` | Hero, tres líneas, problemas, proceso "No necesitas cambiar todo", diferencial, trayectoria, formas de trabajo, cierre |
| `/soluciones/` | `/en/soluciones/` | Hub de 6 problemas empresariales |
| `/soluciones/[slug]` | `/en/soluciones/[slug]` | Problema → solución → dónde ayuda la IA → beneficios a validar → CTA |
| `/govtech/` | `/en/govtech/` | Landing GovTech de 9 bloques |
| `/productos/` | `/en/productos/` | Catálogo con estado visible |
| `/productos/[slug]` | `/en/productos/[slug]` | Ficha de producto y "Solicitar acceso anticipado" |
| `/nosotros/` | `/en/nosotros/` | Fundador, trayectoria, metodología, principios de IA |
| `/diagnostico/` | `/en/diagnostico/` | Diagnóstico con reglas, resultado enviado por WhatsApp |
| `/casos/[slug]` | `/en/casos/[slug]` | Trayectoria detallada (sin "Caso anvynt" ni "Cliente") |
| `/privacidad/` | `/en/privacidad/` | Política de privacidad (Ley 29733, DS 016-2024-JUS) |

Navegación: Soluciones · GovTech · Productos · Nosotros · [Escríbeme]. La IA es transversal y no ocupa un enlace propio.

## 4. Productos (inventario y estado)

Ningún producto existe todavía. Estados permitidos: `available`, `in-development`, `early-access`, `evaluation`.
No se muestran capturas ni demos que no existan.

| Producto | Problema | Estado | Línea |
|---|---|---|---|
| anvynt Quote | Cotizaciones lentas y sin seguimiento | evaluation (prioridad 1) | Empresas |
| anvynt Docs (Document AI) | Revisión manual de documentos | evaluation (prioridad 1) | Empresas · GovTech |
| anvynt Commerce | Pedidos dispersos y catálogo desactualizado | evaluation (sin publicar; el fundador confirma ser propietario y desarrollador) | Empresas |
| anvynt Collect | Dinero por cobrar sin control | evaluation | Empresas · GovTech (cobranza predial) |
| anvynt Compliance | Vencimientos y obligaciones olvidados | evaluation | Empresas · GovTech |
| anvynt Agents | Tareas repetitivas de atención y gestión | evaluation | Transversal |
| anvynt Control | Supervisar el negocio a distancia | evaluation | Empresas |
| anvynt Analytics | Decidir sin información consolidada | evaluation | Empresas · GovTech |
| anvynt Core | Núcleo común (acceso, roles, multiempresa, auditoría, gateway de IA) | interno, no se vende | Base |

Flujo de validación: evaluation → early-access (lista de interesados por WhatsApp) → piloto → available.

## 5. GovTech

Familias: Gestión tributaria · Talento humano · Gestión documental · Gestión institucional · Modernización y arquitectura.

Prioridad de lanzamiento (con dictamen legal): analítica y acompañamiento de la recaudación predial; integración con
plataformas del Estado (SGD, Facilita, Firma Perú, PIDE); modernización, interoperabilidad y seguridad.

Mientras `sales: false`: la página presenta capacidades y metodología, muestra un aviso de disponibilidad y su CTA es
"Solicitar información", sin ofertas ni precios.

## 6. Roadmap

| Fase | Contenido | Estado |
|---|---|---|
| F0 | Auditoría | Hecho |
| F0.5 | Normativa documentada, privacidad, cabeceras de seguridad, medición de clics | Hecho (privacidad pendiente de revisión legal) |
| F1 | Marca, voz, tokens, componentes base, i18n por página | Hecho (DESIGN.md no generado) |
| F2 | Home, navegación, footer | Hecho |
| F3 | Soluciones (hub + 6 problemas) | Hecho |
| F4 | GovTech | Hecho (`LINES.govtech.sales = false`) |
| F5 | Productos (catálogo + fichas) | Hecho (8 productos "en evaluación") |
| F6 | Nosotros y trayectoria | Hecho (sin foto del fundador) |
| F7 | Diagnóstico con reglas | Hecho (9 pruebas `node --test`) |
| F8 | Movimiento (CSS + GSAP) | Hecho (diagrama del hero, progreso del proceso) |
| F9 | SEO: metadatos por página, sitemap, datos estructurados | Hecho (sin FAQ: no hay preguntas reales que marcar) |
| F10 | QA: lint, build, i18n, capturas, accesibilidad | Parcial: gates automáticos y revisión visual 390/1440 px; falta Lighthouse y axe |
| F11 | Revisión del fundador, dictamen legal y despliegue autorizado | Pendiente |

Pendiente fuera del código: consulta legal; foto del fundador; capturas autorizadas; activar la analítica
(`NEXT_PUBLIC_GA_ID` o Cloudflare Web Analytics); confirmar que el hosting es Cloudflare Pages para `public/_headers`.

## 7. Criterios de aceptación

- `npm run check` en verde (lint, check:i18n, test, build, check:content).
- `npm run check:content` falla si la portada nombra una institución, si aparece "Caso anvynt", si un producto no
  tiene estado o si hay precios en USD.
- Contraste ≥ 4.5:1 en texto normal; foco visible; navegación completa por teclado; aviso en enlaces que abren pestaña nueva.
- Con `prefers-reduced-motion` no hay animaciones y el contenido está completo.
- Sin errores en consola; CLS < 0.1.
- Ninguna cifra, cliente, testimonio, certificación o producto inventado.
