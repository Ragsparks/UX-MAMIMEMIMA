export interface SectionBlueprintMeta {
  id: string;
  captureId: string;
  stepNumber: string;
  title: string;
  targetScoreImpact: string;
  whatChanges: string[];
}

export const SECTION_BLUEPRINTS: SectionBlueprintMeta[] = [
  {
    id: 'sec-1',
    captureId: 'blueprint-sec-1',
    stepNumber: 'Sección 01',
    title: 'Barra superior estática, Cabecera en 1 fila (72 px) y Hero orientado a conversión',
    targetScoreImpact: 'Hero 8,3 → 9,6 · Navegación 7,8 → 9,4',
    whatChanges: [
      'Sustituir el marquee móvil que se corta en bordes por una barra estática centrada de 36 px legible al 100% en 390 px y 1440 px.',
      'Compactar la cabecera de 106 px (2 filas) a 72 px en 1 sola fila: logo a la izquierda, 5 enlaces limpios al centro y buscar/cuenta/carrito a la derecha.',
      'Mantener el <h1> real y la prueba social Revi (4,8★ · 5.136 opiniones), y cambiar el enlace secundario "Ver bodies" por "Packs regalo (Envío gratis)".',
    ],
  },
  {
    id: 'sec-2',
    captureId: 'blueprint-sec-2',
    stepNumber: 'Sección 02',
    title: 'Tarjetas de catálogo con Swatches vivos, Valoración 4,8★ y CTA «Personalizar →»',
    targetScoreImpact: 'Confianza 8,8 → 9,6 · Descubrimiento +15% CTR',
    whatChanges: [
      'Conservar las bolitas de color clicables (mm-card-colors__dot) que actualizan la foto al instante.',
      'Mostrar la micro-valoración verificada "4,8 ★ (Revi)" junto al precio en cada tarjeta.',
      'Añadir un enlace/botón claro "Personalizar con su nombre →" en productos personalizables.',
    ],
  },
  {
    id: 'sec-3',
    captureId: 'blueprint-sec-3',
    stepNumber: 'Sección 03',
    title: 'Ficha estándar (Sweet / Mapache / Koala) con Vista Previa en Vivo y Trust visible',
    targetScoreImpact: 'Ficha y Personalización 8,1 → 9,5',
    whatChanges: [
      'Añadir tira visual interactiva debajo del campo "Nombre del bebé *" que dibuja las cuentas de silicona y letras en vivo (validando sin tildes, permitiendo Ñ y avisando del tope de 22 cm EN 12586).',
      'Mostrar resumen escaneable encima de "Añadir al carrito": Norma EN 12586 · Silicona sin BPA · Taller 2 días + Mensajería 48 h.',
      'Mantener barra sticky inferior en móvil (<= 64 px) con precio, nombre escrito y CTA.',
    ],
  },
  {
    id: 'sec-4',
    captureId: 'blueprint-sec-4',
    stepNumber: 'Sección 04 y 05',
    title: 'Drawer Carrito con Cross-Sell 1-Clic (39 €) + Constructor de Canastilla Regalo',
    targetScoreImpact: 'Ticket Medio (AOV) 7,1 → 9,5 · Higiene Técnica 8,2 → 9,6',
    whatChanges: [
      'Mover los estilos CSS de .mm-envio-gratis desde el HTML del Cart Drawer a la hoja de estilos del tema (cero CSS visible en el DOM de texto).',
      'Añadir 2 sugerencias de 1 clic debajo del carrito ("Mordedor 12,95 €" y "Body a juego 15,95 €") con botón "+ Añadir" junto a la barra de 39 €.',
      'Crear página de "Canastilla Regalo Personalizada" donde se escribe el nombre UNA sola vez para Chupetero + Body + Sonajero (> 39 € con envío gratis).',
    ],
  },
];

export const MASTER_CYCLE_PROMPT = `Actúa como Arquitecto UX/CRO Senior y Desarrollador Shopify Liquid/Frontend. Tu objetivo es llevar la tienda mamimemima.com de su puntuación actual (8,1/10) a una nota máxima (9,5–10/10) en experiencia de usuario, accesibilidad, SEO técnico y conversión, trabajando en un ciclo completo autónomo de auditoría, implementación, verificación en navegador y autocorrección.

=== CONTEXTO Y RESTRICCIONES DE MARCA ===
- Marca: mamimemima.com (Shopify). Productos hechos a mano en España desde 2016: chupeteros personalizados, bodies, sonajeros, mordedores y packs regalo.
- Identidad visual obligatoria: fondo cálido #FDFAF7, superficie rosa pastel #FADCE3, CTA frambuesa #AD3E63, tinta #2E2825, tipografías Fraunces (display) + Jost (cuerpo). No cambies la personalidad artesanal ni añadas popups intrusivos al aterrizar.
- Datos reales verificados: 4,8 de 5 en 5.136 opiniones en Revi · +10.000 chupeteros vendidos · Taller 2 días laborables · Envío 4,95 € (gratis desde 39 €) · Norma EN 12586 (máximo 22 cm, sin tildes ni símbolos, la Ñ sí está permitida).

=== FASE 1: IMPLEMENTACIÓN POR SECCIONES (5 CAMBIOS OBLIGATORIOS) ===

1. BARRA SUPERIOR Y CABECERA COMPACTA (Desktop <= 72 px · Móvil sin recortes)
- Elimina el marquee deslizante que recorta texto en los bordes tanto en 1440 px como en 390 px.
- Sustitúyelo por una barra de anuncio estática, centrada y de lectura completa en una línea (desktop) o 2 datos compactos en móvil: "Envío gratis desde 39 € · Taller 2 días · 4,8 ★ (5.136 opiniones)".
- Compacta la cabecera de 2 filas (106 px) a 1 sola fila limpia de máximo 72 px en escritorio: logo a la izquierda, 5-6 enlaces en una línea (Chupeteros, Sonajeros, Collares, Bodies, Packs Regalo, Diseña el tuyo) y acciones (Buscar, Cuenta, Carrito) a la derecha.

2. HERO CON PROPUESTA Y ACCIÓN ORIENTADA A CONVERSIÓN
- Mantén el <h1> real en el titular principal ("Pequeños detalles con su nombre") y la línea de prueba social ("★ 4,8 de 5 · 5.136 opiniones de familias en Revi") debajo de los botones.
- Añade la referencia "Norma EN 12586" en el kicker superior ("HECHOS A MANO EN ESPAÑA · NORMA EN 12586").
- Cambia el CTA secundario "Ver bodies" por un acceso de mayor intención/AOV: "Packs regalo (Envío gratis)" o "Diseñar el tuyo".

3. TARJETAS DE PRODUCTO EN HOME Y COLECCIONES
- Conserva las bolitas interactivas de color (mm-card-colors__dot) con actualización inmediata de imagen y etiqueta aria-label accesible en cada botón.
- Añade en cada tarjeta:
  a) Valoración discreta "4,8 ★" junto al precio.
  b) Enlace o botón directo "Personalizar →" debajo del precio para distinguir los artículos con nombre y dirigir a la ficha sin fricción.

4. FICHA DE PRODUCTO ESTÁNDAR (Sweet, Mapache, Koala) CON PREVIEW EN VIVO
- Al escribir en el input "Nombre del bebé *", muestra justo debajo una tira visual en tiempo real con las cuentas de silicona en el color seleccionado y los cubos de letras del nombre introducido.
- Valida en vivo antes de añadir al carrito:
  * Bloquea tildes/símbolos con aviso claro ("Usa MARIA sin tilde; la Ñ sí está disponible").
  * Calcula el largo estimado en cm y avisa si supera los 22 cm de la norma EN 12586.
- Coloca 3 puntos clave visibles encima del botón "Añadir al carrito" (fuera de acordeones): "Norma EN 12586 sin BPA · Taller 2 días · Envío gratis desde 39 €".
- Mantén barra sticky inferior en móvil (altura <= 64 px) con precio, resumen y botón de compra.

5. DRAWER CARRITO CON UPSELL 1-CLIC + CONSTRUCTOR DE CANASTILLA REGALO
- Mueve los estilos inline de .mm-envio-gratis desde el HTML del Cart Drawer a la hoja CSS principal del tema para que no quede código CSS en el árbol de texto.
- Debajo de los productos del carrito (junto a la barra dinámica de "Te faltan X € para envío gratis"), añade un bloque de 2 recomendaciones en 1 clic ("Añade Mordedor Mapache · 12,95 €" o "Body algodón orgánico · 15,95 €") con botón "+ Añadir" AJAX que recalcule al instante la barra de 39 € sin recargar la página.
- En /collections/regalos, implementa un "Constructor de Canastilla Regalo" (Chupetero + Body + Sonajero por >39 €) donde el cliente escribe el nombre del bebé UNA sola vez y elige la paleta (Pink, Mint, Blue, Natural).

=== FASE 2: CICLO DE VERIFICACIÓN Y AUTOCORRECCIÓN (OBLIGATORIO) ===
Después de implementar los cambios, ejecuta obligatoriamente este ciclo antes de dar el trabajo por terminado:
1. Inspección técnica en navegador real (Desktop 1440x900 y Móvil 390x844):
   - Verifica 0 errores de consola JavaScript, 0 imágenes rotas (naturalWidth > 0) y 0 estilos <style> expuestos en texto.
   - Verifica scrollWidth === innerWidth en 390 px (cero desbordamiento horizontal) y altura sticky total <= 15% del viewport móvil.
   - Verifica un único <h1> semántico por página y contraste WCAG AA >= 4.5:1 en botones y textos.
2. Pruebas funcionales extremo a extremo:
   - Prueba la barra superior en 390 px y confirma que ningún carácter queda cortado.
   - Prueba escribir "MARÍA" y "LUCAS" en Chupetero Sweet y confirma la vista previa en vivo y validación EN 12586.
   - Añade 1 chupetero (15,95 €) al carrito, verifica la barra "Te faltan 23,05 €", pulsa "+ Añadir" en un upsell de 1 clic y comprueba que la barra llega al 100% ("¡Envío gratis desbloqueado!").
3. Auto-crítica y segunda pasada:
   - Evalúa los 6 pilares UX (Hero, Navegación, Ficha/Personalización, Confianza, AOV y Higiene Técnica).
   - Si algún pilar puntúa por debajo de 9,5/10, corrige los defectos detectados y vuelve a verificar en desktop y móvil hasta lograr la puntuación máxima.`;
