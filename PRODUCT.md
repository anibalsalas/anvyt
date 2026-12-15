# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Quien decide mejorar un proceso con software en Perú. Hay tres perfiles, uno por línea:

- **Empresas (pymes, empresas medianas, emprendedores):** gerentes y dueños con procesos manuales, Excel y WhatsApp como sistema, que quieren vender más, cobrar mejor, ahorrar tiempo o tener control. Es la línea comercial activa.
- **Entidades públicas (GovTech):** responsables de área o de TI de municipalidades y entidades. **Hoy solo reciben información técnica**: la línea no se vende mientras el fundador sea servidor CAS (ver `docs/estrategia/normativa-servidor-cas.md` y `LINES.govtech.sales` en `src/lib/lines.js`).
- **Interesados en productos:** empresas que quieren probar un producto anvynt; hoy solo pueden pedir acceso anticipado.

Llegan a evaluar si anvynt resuelve su problema y, si les convence, escriben por WhatsApp. El diagnóstico les ayuda a ponerle nombre al problema.

## Product Purpose

Sitio de anvynt, iniciativa tecnológica peruana en proceso de formalización, fundada por Anival. Organiza la oferta en tres líneas (Empresas, GovTech y Productos). La IA, la automatización, la arquitectura y la seguridad atraviesan las tres. El éxito es que el visitante adecuado inicie una conversación por WhatsApp con un contexto claro: qué problema tiene y qué línea le corresponde.

El diseño debe sobrevivir al cambio de situación del fundador. Hoy es servidor CAS; después puede prestar servicios como tercero, incluso al Estado. Habilitar GovTech debe ser un cambio de configuración, no un rediseño.

## Positioning

"Software, IA y automatización que ordenan tu operación."

El diferencial es la combinación de tres cosas: ingeniería de software empresarial, experiencia construyendo sistemas para la gestión pública e IA aplicada con criterio. Se resume en: "La IA acelera. La ingeniería dirige. El negocio define el rumbo."

anvynt no promete reemplazar todo: se integra a lo que el cliente ya usa y empieza por el proceso que más duele.

## Operating Context

- Un único canal de contacto: WhatsApp, con mensajes prellenados por página y por solución. Sin formularios ni correo salvo decisión explícita.
- Bilingüe: español en la raíz (`/`), inglés en `/en/`, con las mismas rutas.
- Páginas: home, `/soluciones` (6 problemas), `/govtech`, `/productos` (8 fichas), `/nosotros`, `/diagnostico`, `/privacidad`, `/casos/*`.

## Capabilities and Constraints

- Servicios activos: software a medida, automatización, integración, datos e IA para empresas.
- Oferta con precio: 4 paquetes y 3 planes de suscripción, en soles (S/) en ambos idiomas: base USD a 3.47, redondeada a la decena. Lo que no tiene cifra se muestra "a cotizar".
- Productos: 8, todos **en evaluación**. Cada producto muestra siempre su estado; no se presenta como disponible lo que no existe.
- Diagnóstico: reglas en el navegador (`src/lib/diagnostico.mjs`), sin IA ni servidor; el resultado solo sale por WhatsApp si la persona lo envía.
- Formas de contratación: recibo por honorarios (individual) o con equipo bajo liderazgo técnico del fundador.
- Técnicas: export estático de Next.js, sin backend; ver CLAUDE.md.

## Brand Commitments

- Nombre: **anvynt**, siempre en minúsculas, como en el logo. No cambia el branding aprobado (logo cian, paleta, Figtree y JetBrains Mono).
- Voz: anvynt es el sujeto en la oferta ("anvynt diseña…"); Anival habla en primera persona solo donde se trata de él (Nosotros, trayectoria, cierre). Directa y concreta; nada de lenguaje corporativo genérico ni "nosotros" de agencia.
- Los sistemas de la trayectoria los desarrolló Anival en su carrera profesional. **No son contratos ni clientes de anvynt**, y cada página lo dice. En la portada no se nombran instituciones.
- El fundador aparece solo con su nombre de pila.

## Evidence on Hand

- Tres sistemas de la trayectoria con detalle (`casos.items` en `src/i18n/*.json`): MoCA, FEPMA Verifica y SISCONV.
- Logo maestro en `src/brand/`.
- **Comprometido, aún no recibido:** foto de Anival y capturas autorizadas de los sistemas (sin datos sensibles ni logos institucionales).
- **No existen y no se inventan:** testimonios, logos de clientes, estadísticas, certificaciones, años de experiencia ni resultados garantizados. Los beneficios se presentan como esperados.

## Product Principles

1. Problemas antes que tecnología: se entra por lo que el cliente quiere mejorar.
2. Una sola acción: todo camino termina en una conversación por WhatsApp.
3. Honestidad de estado: productos y líneas muestran lo que hoy se puede ofrecer.
4. La IA asiste y la persona decide; precios, cálculos y permisos se resuelven con reglas.
5. Discreción institucional: el detalle de la trayectoria vive en su página, no en la portada.
6. Escalable por configuración: las líneas, los productos y los textos son datos, no código.

## Accessibility & Inclusion

WCAG 2.2 AA como mínimo:

- contraste AA: `accent-deep` para texto cian sobre claros y texto `ink` sobre verde WhatsApp;
- navegación completa por teclado, con pestañas WAI-ARIA en el explorador de problemas;
- foco gestionado en el diagnóstico;
- aviso para lectores de pantalla en los enlaces que abren WhatsApp en otra pestaña;
- con `prefers-reduced-motion`, sin animaciones y con el contenido completo.
