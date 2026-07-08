# 📋 Backlog — Portfolio Amauri Rodriguez Santos

Documento vivo de mejoras pendientes. Prioridad: 🔴 Alta · 🟡 Media · 🟢 Baja.
Esfuerzo orientativo: S (pocas horas) · M (medio día) · L (varios días).

---

## 1. 🔴 CV en PDF generado (no estático) — `S–M`

**Estado actual:** los botones de `Contact.svelte` apuntan a `./cv/Amauri-Rodriguez-EN.pdf`
y `-ES.pdf`, que **aún no existen** (solo hay `public/cv/README.txt`). Hoy descargar CV
daría 404.

**Objetivo:** que el CV se **genere** desde una sola fuente de verdad, siempre en sync con
el contenido del sitio, sin mantener un .pdf a mano.

**Opciones (de más a menos recomendada):**
- **A) Generado en build con Playwright/Puppeteer (recomendada).** Una página HTML `/cv`
  con estilo de currículum → en el workflow de GitHub Actions se imprime a PDF y se publica
  como asset estático en `dist/cv/`. Resultado: PDF real descargable, generado automático,
  **0 KB extra** en el bundle del sitio. EN y ES desde el mismo template + i18n.
- **B) Print-stylesheet + `window.print()`.** Ruta `/cv` con `@media print` estilizada; el
  botón dispara el diálogo de imprimir y el usuario guarda como PDF. Cero dependencias, pero
  depende del navegador y no entrega un archivo directo.
- **C) Client-side con `jsPDF`/`pdf-lib`.** Descarga directa de archivo, pero suma ~100 KB+
  al bundle → choca con la regla "que no pese". Descartada salvo necesidad real.

**Decisión sugerida:** A. Reaprovecha que ya hay GitHub Actions de deploy.

---

## 2. 🔴 Sección de Evidencia / Galería visual — `M`

Mostrar **pruebas reales** del trabajo, no solo descripciones.

- [ ] Nuevo bloque tipo *gallery / case-study* con capturas reales.
- [ ] **Neo Studio**: vistas / screenshots del proyecto.
- [ ] Lazy-load de imágenes (`loading="lazy"`) + `srcset` para no penalizar carga.
- [ ] Lightbox ligero al hacer clic (sin librería pesada; se puede hacer en CSS/JS propio).
- [ ] Mantener bilingüe (captions EN/ES).

---

## 3. 🟡 Más proyectos desarrollados — `M`

Ampliar el array `src/lib/data/projects.js`. Candidatos confirmados:

- [ ] **AuraLoop** — app Android nativa en **Kotlin + Jetpack Compose**.
      (stack: Kotlin, Jetpack Compose, Material 3, Android)
- [ ] Más proyectos **Android** (definir cuáles).
- [ ] Revisar si conviene separar "Diseño" vs "Desarrollo" con un filtro/tabs, ya que el
      perfil empieza a abarcar UX/UI + front + Android + video.

> Nota: cada proyecto nuevo necesita `tag`, `description {en,es}`, `metrics {en,es}`,
> `stack[]`, y opcional `link`/`linkLabel`. Idealmente una imagen para la galería (item 2).

---

## 4. 🟡 Portafolio de video / dron / edición — `M–L`

Bloque dedicado a la faceta audiovisual.

- [ ] **Tomas de dron DJI (X1, nocturnas)** — clips noche.
      *(Confirmar modelo exacto del dron: ¿DJI Neo? ¿otro? — anotado como "X1".)*
- [ ] Más material de **edición de video**.
- [ ] **Performance crítico:** NO autoplay de videos pesados. Usar póster + carga bajo
      demanda (clic), o embeds (YouTube/Vimeo) para no inflar el peso ni el ancho de banda.
- [ ] Decidir formato: reel embebido vs. grid de clips con thumbnails.
- [ ] Respetar `prefers-reduced-motion` (sin reproducción automática).

---

## 5. 🟢 Ideas / pulido futuro

- [ ] Indicador de progreso de scroll (barra fina arriba).
- [ ] Meta OG dinámico por idioma.
- [ ] Métricas reales/links a repos cuando estén públicos.

---

## ❓ Preguntas abiertas (para desbloquear)
1. **Dron:** ¿modelo exacto? ("DJI X1" no es un modelo estándar — ¿DJI Neo, Mini, Air?).
2. **Assets:** ¿ya tienes las imágenes de Neo Studio / AuraLoop y los clips de video,
   o hay que dejar placeholders mientras los consigues?
3. **Video hosting:** ¿subimos los clips al repo (pesado) o los alojamos en YouTube/Vimeo
   y embebemos? (recomiendo lo segundo).
