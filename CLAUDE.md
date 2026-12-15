# anvynt — Contexto del proyecto

(Antes ALNIV; renombrado a **anvynt**, siempre en minúsculas como en el logo.)

## Stack
- Next.js 14 (App Router), export estático (`output: "export"` en [next.config.mjs](next.config.mjs)).
- Tailwind CSS 3, sin librerías de componentes.
- Sin backend/API routes: el sitio compila a HTML/CSS/JS estático en `out/`.

## Estructura real
```
src/
  app/
    (es)/           # rutas en español (raíz). Cada page.js es una ruta delgada: metadata + vista.
                    # page, soluciones(+[slug]), govtech, productos(+[slug]), nosotros, diagnostico,
                    # privacidad, casos/[slug], 404
    en/             # mismas rutas bajo /en/
    globals.css     # tokens de color (:root) y estados iniciales de animación
    fonts.js, manifest.js, robots.js, sitemap.js, icon/apple-icon/opengraph-image (generados)
  views/            # una vista por página, compartida por ambos idiomas (reciben `locale`)
  components/
    ui/             # Section, SectionHeader, PageHero, Breadcrumb, StatusBadge, ArrowIcon, TextLink
    home/           # Lineas, Problemas + ProblemExplorer (pestañas), Proceso, Diferencial, GovtechProductos, InteropDiagram
    motion/         # gsap.js (registro único), HeroMotion, ProgressMotion
    PageShell, Nav (servidor) + NavBar (cliente), Footer, RootDocument, Hero, Casos, CasoDetalle,
    Planes + PlanCard, Retainer, Cierre, Diagnostico, LangSwitch, WhatsAppCTA,
    WhatsAppFloatingButton, WhatsAppTracking, WhatsAppIcon
  i18n/             # es.json + es.<página>.json y sus pares en.*; index.js los fusiona
  lib/              # routes (localePath), lines (LINES, PRODUCT_STATUSES), content (acceso a contenido),
                    # metadata (pageMetadata), diagnostico.mjs (+ .test.mjs), whatsapp, site, casos,
                    # organizationSchema
  brand/            # logos maestros, no se sirven
public/_headers     # cabeceras de seguridad (Cloudflare Pages)
public/brand, icons # derivados servibles
scripts/            # gen-brand-assets.js, gen-hero-bg.js, check-i18n.js, check-content.js
docs/estrategia/    # plan.md (arquitectura y roadmap), normativa-servidor-cas.md
out/                # build estático generado (no editar a mano)
```
Home: Hero → Líneas → Problemas → Proceso → Diferencial → Trayectoria (Casos) → GovTech y Productos → Suscripción (Retainer) → Cierre.
Los paquetes con precio (Planes) viven en /soluciones.

## Arquitectura (escalable por configuración)
- Página nueva: vista en `src/views/`, textos en `src/i18n/{es,en}.<página>.json` (importarlos en `index.js`) y dos rutas delgadas.
- Líneas de negocio: `LINES` en [src/lib/lines.js](src/lib/lines.js). `govtech.sales` está en `false` mientras el fundador
  sea servidor CAS: la página solo ofrece información técnica. Cambiarlo solo tras el dictamen legal
  (ver [docs/estrategia/normativa-servidor-cas.md](docs/estrategia/normativa-servidor-cas.md)).
- Productos: todo producto tiene un `status` de `PRODUCT_STATUSES`; hoy todos están "evaluation". No marcar
  "available" algo que no existe.
- Componentes de cliente: pasarles solo los datos que muestran, nunca `copy` entero (se serializa en cada página).
- Movimiento: GSAP solo vía `components/motion/gsap.js`, todo dentro de `gsap.matchMedia(MOTION_OK)`. Un momento autoral
  por vista. El texto del hero (LCP) no se anima.
- Sin eyebrows ni numeración decorativa sobre títulos; flechas con `ArrowIcon`, no con glifos de texto.

## Paleta
Tokens en `:root` de [src/app/globals.css](src/app/globals.css), expuestos como colores en [tailwind.config.js](tailwind.config.js):
- `brand` `#00D8DE` — cian del logo (acento sobre fondos oscuros)
- `ink` `#14171B`, `carbon` `#24272C` — fondos/texto principal
- `accent` `#00D7DA` — cian para bordes y fondos, no para texto sobre claro
- `accent-deep` `#007477` — cian oscuro para texto sobre fondos claros (AA); `accent-light` `#8FCBFF` — texto sobre oscuros
- Sobre `whatsapp` el texto e icono van en `ink` (el blanco no cumple contraste)
- `whatsapp` `#25D366` — CTA de WhatsApp
- Tipografía: Figtree (texto y títulos, clase `font-display` para títulos), JetBrains Mono. Nav y footer son oscuros (el logo es cian).

## Variables de entorno (ver `.env.example`; local en `.env.local`, no se commitea)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — número internacional sin "+". Obligatoria en build de producción.
- `NEXT_PUBLIC_SITE_URL` — dominio público sin "/" final (canonical, sitemap, OG, JSON-LD). Obligatoria en producción.
- `NEXT_PUBLIC_GA_ID` — opcional, GA4; vacío = sin analítica.

## Canal de contacto
- Un único canal: WhatsApp.
- Toda construcción de link pasa por `whatsappLink()` en [src/lib/whatsapp.js](src/lib/whatsapp.js).
- Todo botón de contacto usa `WhatsAppCTA` (verde, con icono, texto en `ink`); no crear estilos de CTA nuevos.
  Pasarle `hint={copy.whatsapp.newTabHint}` (aviso de pestaña nueva) y `track` (nombre del botón en la analítica).
- Precios en soles (S/) en ambos idiomas; ver [PRODUCT.md](PRODUCT.md).
- No agregar formularios, email u otros canales sin decisión explícita.

## Gates
- `npm run check` en verde antes de dar por cerrada una tarea (lint, check:i18n, test, build, check:content).
- `check:content` falla si la portada nombra una institución, si aparece "Caso anvynt", si un producto no tiene
  estado válido, si hay precios en USD o si se usa un glifo de flecha.
- `next/font` descarga las fuentes en el build: si falla con un error de red, reintentar.
- Previsualizar el build con `npx serve out` (`next start` no aplica con export estático).
