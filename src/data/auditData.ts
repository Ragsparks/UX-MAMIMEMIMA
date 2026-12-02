export type SiteId = 'mamimemima' | 'babynetic' | 'oliandcarol' | 'bemummy';

export interface UxDimensionScore {
  id: 'hero' | 'nav' | 'pdp' | 'trust' | 'aov' | 'tech';
  label: string;
  weight: number;
  scores: Record<SiteId, number>;
  previousMamiScore: number;
  benchmarkNote: string;
}

export interface SiteAuditProfile {
  id: SiteId;
  name: string;
  url: string;
  role: string;
  platform: string;
  market: string;
  freeShippingRule: string;
  summary: string;
  typography: {
    display: string;
    body: string;
    h1Size: string;
    bodySize: string;
  };
  palette: { hex: string; name: string }[];
  observedMetrics: {
    scrollHeightPx: number;
    headerHeightPx: number;
    imgCount: number;
    navItemsCount: number;
    h1Audit: string;
    consoleIssues: string;
    arrivalPopup: string;
  };
  strengths: { title: string; detail: string; adoptForMami: string }[];
  frictions: { title: string; detail: string; severity: 'Alta' | 'Media' | 'Baja' }[];
}

export type RoadmapHorizon = 'Implementado' | 'Quick Win (48h)' | 'Medio Plazo (1-2 sem)' | 'Estructural';
export type RoadmapArea = 'Home & Hero' | 'Catálogo & Tarjetas' | 'PDP & Configurador' | 'Carrito & AOV' | 'Técnico & SEO';

export interface CroRecommendation {
  id: string;
  title: string;
  area: RoadmapArea;
  horizon: RoadmapHorizon;
  impact: 'Alto' | 'Medio';
  effort: 'Bajo' | 'Medio' | 'Alto';
  expectedLift: string;
  problemObserved: string;
  proposedChange: string;
  inspiredBy: string;
  uxPrinciple: string;
  implementedOnLive?: boolean;
}

export const SITE_ORDER: SiteId[] = ['mamimemima', 'babynetic', 'oliandcarol', 'bemummy'];

export const MAMI_PREVIOUS_SCORE = 7.2;

export const UX_DIMENSIONS: UxDimensionScore[] = [
  {
    id: 'hero',
    label: 'Claridad Hero y Primer Impacto',
    weight: 0.2,
    previousMamiScore: 7.4,
    scores: {
      mamimemima: 8.3,
      babynetic: 8.6,
      oliandcarol: 7.2,
      bemummy: 5.2,
    },
    benchmarkNote:
      '¡Gran avance en mamimemima! Ya incluye <h1> real en el titular y prueba social (★ 4,8 de 5 · 5.136 opiniones) justo bajo el CTA. Solo resta orientar el CTA secundario hacia Packs Regalo o Diseña el tuyo.',
  },
  {
    id: 'nav',
    label: 'Navegación y Descubrimiento',
    weight: 0.15,
    previousMamiScore: 7.6,
    scores: {
      mamimemima: 7.8,
      babynetic: 8.4,
      oliandcarol: 6.5,
      bemummy: 6.2,
    },
    benchmarkNote:
      'Cabecera ajustada a 106 px con 6 categorías claras. Aún mantiene doble fila (logo arriba + menú abajo) frente a los 72 px en una fila de Oli & Carol.',
  },
  {
    id: 'pdp',
    label: 'Ficha de Producto y Personalización',
    weight: 0.25,
    previousMamiScore: 7.2,
    scores: {
      mamimemima: 8.1,
      babynetic: 8.8,
      oliandcarol: 8.0,
      bemummy: 6.8,
    },
    benchmarkNote:
      'Excelente mejora: el configurador ya tiene visor sticky (mmc__vista) y las fichas muestran regla de 8 letras, barra sticky y confianza cerca del botón. Sigue faltando preview en vivo del nombre en modelos fijos (Sweet, Mapache).',
  },
  {
    id: 'trust',
    label: 'Prueba Social y Confianza',
    weight: 0.15,
    previousMamiScore: 8.1,
    scores: {
      mamimemima: 8.8,
      babynetic: 8.9,
      oliandcarol: 7.8,
      bemummy: 6.9,
    },
    benchmarkNote:
      'Al subir "4,8 de 5 · 5.136 opiniones en Revi" al Hero y "Plazo de taller: 2 días" a la ficha, mamimemima casi iguala a Babynetic. Falta mostrar la valoración 4,8 ★ en las tarjetas del catálogo.',
  },
  {
    id: 'aov',
    label: 'Estrategia de Ticket Medio (AOV)',
    weight: 0.15,
    previousMamiScore: 5.4,
    scores: {
      mamimemima: 7.1,
      babynetic: 9.0,
      oliandcarol: 8.5,
      bemummy: 7.9,
    },
    benchmarkNote:
      'Gran salto al incorporar la barra dinámica en el carrito ("¡Te faltan 23,05 € para el envío gratis!"). El siguiente paso clave es añadir sugerencias de 1 clic dentro del propio carrito y un constructor de Canastilla Regalo.',
  },
  {
    id: 'tech',
    label: 'Higiene Técnica, SEO y Móvil',
    weight: 0.1,
    previousMamiScore: 7.5,
    scores: {
      mamimemima: 8.2,
      babynetic: 6.8,
      oliandcarol: 7.0,
      bemummy: 5.6,
    },
    benchmarkNote:
      '<h1> semántico corregido, 0 imágenes rotas y sticky móvil limpio (66 px). Sigue recortándose el marquee superior y hay un bloque <style> inline dentro del texto del Cart Drawer.',
  },
];

export const SITE_PROFILES: Record<SiteId, SiteAuditProfile> = {
  mamimemima: {
    id: 'mamimemima',
    name: 'mamimemima.com',
    url: 'https://mamimemima.com/',
    role: 'Tu web actualizada (Re-auditoría V2)',
    platform: 'Shopify',
    market: 'España · Puericultura personalizada',
    freeShippingRule: '4,95 € · Gratis desde 39 € (con barra dinámica en carrito)',
    summary:
      'Evolución notable (+0,9 puntos globales: de 7,2 a 8,1/10), superando ya a Oli & Carol (7,6) y Be Mummy (6,5). Has corregido el <h1> semántico en el Hero, subido las 5.136 opiniones Revi al primer pantallazo, añadido bolitas de color clicables en tarjetas, activado la barra de progreso hacia los 39 € en el carrito y fijado el visor del configurador. Los últimos frenos están en el marquee recortado, el upsell dentro del carrito y la vista previa del nombre en modelos estándar.',
    typography: {
      display: 'Fraunces (serif editorial)',
      body: 'Jost (sans geométrica)',
      h1Size: '48,4 px (<h1> real en Hero: "Pequeños detalles con su nombre")',
      bodySize: '17,6 px',
    },
    palette: [
      { hex: '#FDFAF7', name: 'Crema papel cálido' },
      { hex: '#FADCE3', name: 'Rosa pastel hero' },
      { hex: '#AD3E63', name: 'Frambuesa CTA' },
      { hex: '#2E2825', name: 'Tinta cacao' },
    ],
    observedMetrics: {
      scrollHeightPx: 4733,
      headerHeightPx: 106,
      imgCount: 18,
      navItemsCount: 6,
      h1Audit: 'Corregido: <h1> real en Hero ("Pequeños detalles con su nombre")',
      consoleIssues: '0 imágenes rotas · 2 avisos menores CSP de Shop.app',
      arrivalPopup: 'Sin popup bloqueante al aterrizar (excelente práctica)',
    },
    strengths: [
      {
        title: 'Hero renovado con <h1> real y prueba social Revi en primer pliegue',
        detail: 'Ahora incluye "HECHOS A MANO EN ESPAÑA", titular <h1> limpio y "★ 4,8 de 5 · 5.136 opiniones de familias en Revi" justo debajo del CTA.',
        adoptForMami: 'Consolidado. Solo queda probar en A/B cambiar el enlace secundario "Ver bodies" por "Packs regalo" o "Diseña el tuyo".',
      },
      {
        title: 'Swatches de color interactivos en tarjetas (mm-card-colors__dot)',
        detail: 'Las tarjetas de chupeteros y bodies ya muestran selector visual de colores con indicador +1 cuando hay más tonos.',
        adoptForMami: 'Siguiente paso: añadir la micro-nota "4,8 ★" y un enlace directo "Personalizar →" en cada tarjeta.',
      },
      {
        title: 'Barra dinámica de envío gratis (39 €) y visor sticky en Configurador',
        detail: 'El Cart Drawer calcula en vivo cuánto falta ("¡Te faltan 23,05 € para el envío gratis!") y el configurador fija la vista previa (mmc__vista) al hacer scroll.',
        adoptForMami: 'Añadir 2 productos complementarios de 1 clic dentro del Cart Drawer para que el usuario alcance los 39 € sin salir del carrito.',
      },
      {
        title: 'Ficha de producto con reglas claras, confianza visible y barra sticky',
        detail: 'Muestra "Máximo 8 letras, sin tildes ni símbolos. La Ñ sí", plazo de taller (2 días) y barra sticky de añadir al carrito.',
        adoptForMami: 'Incorporar vista previa en vivo de las letras sobre el chupetero también en modelos estándar como Sweet, Mapache o Koala.',
      },
    ],
    frictions: [
      {
        title: 'Cart Drawer con barra de envío gratis pero sin Upsell / Cross-Sell (hasUpsell: false)',
        detail: 'Avisa de que faltan 23,05 € para envío gratis, pero no ofrece sugerencias rápidas (ej. Mordedor 12,95 € o Body 15,95 €) dentro del propio drawer.',
        severity: 'Alta',
      },
      {
        title: 'Marquee superior sigue recortando texto en desktop y móvil',
        detail: 'En 1440 px se corta "sde 2016 ... en 5.1" y en 390 px "er: 2 días laborables...". Además el drawer incluye CSS inline dentro del bloque de texto.',
        severity: 'Media',
      },
      {
        title: 'Modelos prediseñados (Sweet, Mapache, Koala) sin vista previa del nombre',
        detail: 'Al escribir el nombre en la ficha estándar no se previsualiza cómo queda sobre las cuentas de silicona, y las tarjetas de la Home no muestran aún estrellas Revi ni CTA.',
        severity: 'Media',
      },
      {
        title: 'Cabecera en 2 filas (106 px) y ausencia de constructor unificado de Canastilla',
        detail: 'La colección Regalos muestra productos sueltos y un pack chupetero+sonajero, pero falta un configurador de Canastilla completa (Chupetero + Body + Sonajero) con un solo campo de nombre.',
        severity: 'Media',
      },
    ],
  },
  babynetic: {
    id: 'babynetic',
    name: 'babynetic.com',
    url: 'https://babynetic.com/',
    role: 'Referente #1 · Conversión, Bundles y Prueba de Autoridad',
    platform: 'Shopify',
    market: 'EE. UU. · Baberos y peleles magnéticos patentados',
    freeShippingRule: 'Gratis desde $45',
    summary:
      'Referente en arquitectura de conversión directa. Resuelve en segundos qué vende, por qué es único (patente magnética / bordado) y quién lo avala (franja de medios inmediatamente debajo del Hero). Su constructor "Build Your Own Bib Set" sigue siendo el mejor modelo para ampliar el ticket medio en mamimemima.',
    typography: {
      display: 'Serif editorial itálica + Greycliff CF',
      body: 'Greycliff CF',
      h1Size: 'Logo en H1 (defecto que mamimemima ya superó)',
      bodySize: '16 px',
    },
    palette: [
      { hex: '#FFF9DF', name: 'Crema mantequilla' },
      { hex: '#4F6DF5', name: 'Azul cobalto vivo' },
      { hex: '#40DFBF', name: 'Menta banner' },
      { hex: '#1F2430', name: 'Pizarra oscura' },
    ],
    observedMetrics: {
      scrollHeightPx: 8259,
      headerHeightPx: 98,
      imgCount: 70,
      navItemsCount: 6,
      h1Audit: '<h1> envuelve el logotipo (h1Text vacío)',
      consoleIssues: '4 errores SVG height="auto", 3 TypeError en theme-global.js, CORS Klaviyo',
      arrivalPopup: 'Pestaña fija "Get 10% Off" solapando la esquina inferior izquierda',
    },
    strengths: [
      {
        title: 'Constructor de Packs ("Build Your Own Bib Set") en nav principal',
        detail: 'Eleva el concepto de "arma tu pack con descuento" al menú superior para aumentar unidades por pedido.',
        adoptForMami: 'Crear "Crea tu Canastilla (Chupetero + Body + Mordedor)" para superar los 39 € con un solo nombre.',
      },
      {
        title: 'Franja de autoridad inmediata bajo el Hero',
        detail: 'Coloca logos de prensa (Babylist, Parents, Pantone) en alto contraste azul cobalto justo al borde del primer pliegue.',
        adoptForMami: 'mamimemima ya subió el sello Revi al Hero; reforzar la franja inferior con icono EN 12586 más visible.',
      },
      {
        title: 'Sección UGC "Real Parents, Real Moments"',
        detail: 'Muestra el producto en uso cotidiano real, reforzando la confianza antes del cierre.',
        adoptForMami: 'Integrar fotos reales de clientes de Revi junto a sus reseñas de chupeteros.',
      },
    ],
    frictions: [
      {
        title: 'Pestaña flotante "Get 10% Off" invasiva en esquina inferior',
        detail: 'Cubre parte de la foto del producto inferior izquierdo desde el segundo 0.',
        severity: 'Media',
      },
      {
        title: 'Página excesivamente larga (8.259 px, 70 imágenes) y errores JS',
        detail: 'Riesgo de fatiga de scroll en móvil y errores en consola (theme-global.js).',
        severity: 'Media',
      },
    ],
  },
  oliandcarol: {
    id: 'oliandcarol',
    name: 'oliandcarol.com',
    url: 'https://oliandcarol.com/',
    role: 'Referente #2 · Barra Dinámica Envío Gratis y Merchandising',
    platform: 'Shopify',
    market: 'Internacional (ES/EN/FR/IT) · Caucho natural y regalos',
    freeShippingRule: 'Barra dinámica: "YOU ARE €55,00 AWAY FROM FREE SHIPPING"',
    summary:
      'Marca española con proyección global que domina la estética minimalista de producto y los disparadores de ticket medio. Con la última actualización de mamimemima, tu tienda ya ha superado a Oli & Carol en puntuación global (8,0 vs 7,6) al mantener el menú visible en escritorio y una mejor higiene técnica.',
    typography: {
      display: 'Sans geométrica bold',
      body: 'Sans geométrica limpia',
      h1Size: '40 px',
      bodySize: '15 px',
    },
    palette: [
      { hex: '#FFFFFF', name: 'Blanco galería' },
      { hex: '#4AB832', name: 'Verde campaña estacional' },
      { hex: '#141414', name: 'Negro tinta' },
      { hex: '#F3EFE9', name: 'Arena neutro' },
    ],
    observedMetrics: {
      scrollHeightPx: 6420,
      headerHeightPx: 72,
      imgCount: 61,
      navItemsCount: 7,
      h1Audit: 'H1 presente de 40px, aunque orientado a campaña promocional',
      consoleIssues: 'Errores 403 en apps de terceros (consentmo_ada, propel-replays) y logs de Samita',
      arrivalPopup: 'Sin popup bloqueante al aterrizar',
    },
    strengths: [
      {
        title: 'Header ultra compacto (72 px) en una sola línea',
        detail: 'Ahorra ~34 px verticales respecto a mamimemima (106 px), dejando respirar el Hero.',
        adoptForMami: 'Pasar la cabecera de mamimemima de 2 filas a 1 sola fila equilibrada en desktop.',
      },
      {
        title: 'Merchandising orientado a regalo ("Baby Gift Sets")',
        detail: 'Agrupa artículos individuales en packs estacionales listos para regalar.',
        adoptForMami: 'Ampliar la colección Regalos de mamimemima con 3-4 packs cerrados de nacimiento (>39 €).',
      },
    ],
    frictions: [
      {
        title: 'Menú hamburguesa en escritorio (1440 px)',
        detail: 'Oculta todas las categorías tras un icono de 3 líneas en desktop, obligando a un clic extra.',
        severity: 'Alta',
      },
      {
        title: 'Bajo contraste en texto verde sobre fotografía y exceso de sellos',
        detail: 'Las pegatinas circulares repetidas dificultan la lectura rápida.',
        severity: 'Media',
      },
    ],
  },
  bemummy: {
    id: 'bemummy',
    name: 'bemummy.com',
    url: 'https://bemummy.com/',
    role: 'Referente #3 · Arquitectura de Canastillas (Antipatrón Popups)',
    platform: 'WooCommerce / WordPress',
    market: 'España · Puericultura y canastillas personalizadas',
    freeShippingRule: 'Envío 3,50 € · Gratis desde 60 €',
    summary:
      'Competidor directo en España con un catálogo amplio segmentado por etapas (Newborn, Bebé, Mamá, Regalos) y fuerte oferta de canastillas personalizadas. Ilustra errores críticos de UX que mamimemima ha evitado con éxito: popup bloqueante al segundo 0 y menú transparente saturado.',
    typography: {
      display: 'Freight Big Pro (serif editorial)',
      body: 'Quicksand (sans redondeada)',
      h1Size: '25 px (en banda inferior marquee, no en hero)',
      bodySize: '16 px',
    },
    palette: [
      { hex: '#FBF7F4', name: 'Marfil cálido' },
      { hex: '#A88F79', name: 'Taupe tierra' },
      { hex: '#2D2926', name: 'Marrón oscuro' },
      { hex: '#EAE0D5', name: 'Arena suave' },
    ],
    observedMetrics: {
      scrollHeightPx: 5597,
      headerHeightPx: 64,
      imgCount: 44,
      navItemsCount: 8,
      h1Audit: 'H1 mal ubicado en barra marquee inferior (25px)',
      consoleIssues: 'ChunkLoadError 404 en WooCommerce Analytics + aviso de Hotjar',
      arrivalPopup: 'Popup modal de 10% DTO bloqueando el centro de la pantalla en el segundo 0',
    },
    strengths: [
      {
        title: 'Categorización por packs de regalo y canastillas de nacimiento',
        detail: 'Ofrece "Cajas Regalo Recién Nacido" y "Canastillas Personalizadas" con ticket alto.',
        adoptForMami: 'Crear 3-4 cajas regalo cerradas (39€-55€) con chupetero + body + mordedor en mamimemima.',
      },
      {
        title: 'Asistencia rápida visible (widget de contacto)',
        detail: 'Mantiene acceso directo a resolución de dudas antes de comprar.',
        adoptForMami: 'mamimemima ya tiene WhatsApp (608 876 632): integrarlo de forma sutil en la ficha de personalización.',
      },
    ],
    frictions: [
      {
        title: 'Popup inmediato de newsletter al segundo 0 (Fricción Crítica)',
        detail: 'Bloquea la primera impresión del Hero antes de que el usuario entienda la propuesta de valor.',
        severity: 'Alta',
      },
      {
        title: 'Menú sobrecargado (8 ítems) con bajo contraste sobre foto',
        detail: 'Texto blanco superpuesto a fotografía clara dificulta la legibilidad.',
        severity: 'Alta',
      },
      {
        title: 'Umbral de envío gratis elevado (60 €) y fallos JS de analítica',
        detail: 'Frente a los 39 € de mamimemima, los 60 € frenan la conversión de compras individuales.',
        severity: 'Media',
      },
    ],
  },
};

export const CRO_ROADMAP: CroRecommendation[] = [
  {
    id: 'cro-01',
    title: 'H1 semántico en Hero + Prueba social Revi (4,8★ · 5.136 opiniones) bajo el CTA',
    area: 'Home & Hero',
    horizon: 'Implementado',
    impact: 'Alto',
    effort: 'Bajo',
    expectedLift: 'Ya activo en tu web (+0,9 pts en Hero)',
    problemObserved:
      'En la auditoría inicial el <h1> estaba vacío sobre el logo y las 5.136 reseñas no aparecían en el primer pantallazo.',
    proposedChange:
      'Verificado en vivo: el titular "Pequeños detalles con su nombre" ya es <h1> real y luce "★ 4,8 de 5 · 5.136 opiniones de familias en Revi" justo debajo del CTA.',
    inspiredBy: 'Babynetic (prueba de autoridad inmediata)',
    uxPrinciple: 'Jerarquía semántica y adyacencia de prueba social',
    implementedOnLive: true,
  },
  {
    id: 'cro-02',
    title: 'Swatches de color interactivos (mm-card-colors__dot) y barra dinámica de Envío Gratis (39 €)',
    area: 'Carrito & AOV',
    horizon: 'Implementado',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: 'Ya activo en tu web (+1,7 pts en AOV)',
    problemObserved:
      'Antes los colores eran texto plano y el carrito no mostraba cuánto faltaba para envío gratis.',
    proposedChange:
      'Verificado en vivo: las tarjetas ya tienen bolitas clicables y el Cart Drawer calcula "¡Te faltan 23,05 € para el envío gratis!" con barra visual.',
    inspiredBy: 'Oli & Carol (barra de envío en vivo)',
    uxPrinciple: 'Efecto gradiente de meta (Goal-Gradient Effect)',
    implementedOnLive: true,
  },
  {
    id: 'cro-03',
    title: 'Visor sticky en Configurador (mmc__vista), barra sticky en PDP y regla clara de 8 letras',
    area: 'PDP & Configurador',
    horizon: 'Implementado',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: 'Ya activo en tu web (+0,9 pts en PDP)',
    problemObserved:
      'Antes el visor del configurador se perdía al bajar y la PDP carecía de refuerzo sticky al hacer scroll.',
    proposedChange:
      'Verificado en vivo: el configurador fija la vista previa y las fichas muestran la regla de letras/Ñ, plazo de taller y botón sticky.',
    inspiredBy: 'Mejora directa sobre flujo propio de mamimemima',
    uxPrinciple: 'Visibilidad del estado del sistema',
    implementedOnLive: true,
  },
  {
    id: 'cro-04',
    title: 'Reemplazar el marquee superior recortado por barra estática y limpiar CSS inline del Cart Drawer',
    area: 'Técnico & SEO',
    horizon: 'Quick Win (48h)',
    impact: 'Medio',
    effort: 'Bajo',
    expectedLift: '+100% legibilidad superior en 390px y 1440px',
    problemObserved:
      'El marquee superior sigue cortando el texto en los bordes ("sde 2016 ... en 5.1" en desktop y "er: 2 días..." en móvil) y el Cart Drawer contiene un <style> dentro del bloque legible.',
    proposedChange:
      'Sustituir el marquee en movimiento por una barra estática centrada ("Envío gratis desde 39 € · Taller 2 días · 4,8★ Revi") y mover los estilos .mm-envio-gratis al CSS del tema.',
    inspiredBy: 'Oli & Carol (claridad de barra superior)',
    uxPrinciple: 'Legibilidad inmediata sin movimiento distractor',
    implementedOnLive: false,
  },
  {
    id: 'cro-05',
    title: 'Añadir Upsell / Cross-Sell de 1 clic dentro del Cart Drawer (junto a la barra de 39 €)',
    area: 'Carrito & AOV',
    horizon: 'Quick Win (48h)',
    impact: 'Alto',
    effort: 'Bajo',
    expectedLift: '+15–22% Ticket Medio (AOV) de 19€ a >39€',
    problemObserved:
      'La barra de envío gratis ya dice "Te faltan 23,05 €", pero actualmente el drawer no muestra ningún producto complementario para añadir al instante (hasUpsell: false).',
    proposedChange:
      'Insertar 2 tarjetas compactas bajo los ítems del carrito ("Añade un Mordedor 12,95 €" o "Body a juego 15,95 €") con botón "+ Añadir" para cruzar los 39 € en 1 clic.',
    inspiredBy: 'Babynetic + Oli & Carol (conversión en Slide-Cart)',
    uxPrinciple: 'Reducción de fricción en el impulso de compra',
    implementedOnLive: false,
  },
  {
    id: 'cro-06',
    title: 'Añadir valoración 4,8 ★ y enlace directo "Personalizar →" en tarjetas + compactar cabecera a 1 fila',
    area: 'Catálogo & Tarjetas',
    horizon: 'Medio Plazo (1-2 sem)',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: '+10–15% paso de Home a ficha de producto',
    problemObserved:
      'Aunque las tarjetas ya tienen swatches visuales, siguen sin mostrar estrellas Revi (hasRating: false) ni botón de personalización. La cabecera mide 106 px en 2 filas.',
    proposedChange:
      'Mostrar "4,8 ★" discreto junto al título o precio, añadir CTA textual "Personalizar con nombre →" y probar una cabecera en 1 sola fila (~72 px) en escritorio.',
    inspiredBy: 'Babynetic (densidad de confianza) + Oli & Carol (cabecera 72px)',
    uxPrinciple: 'Presencia visual above-the-fold y claridad de acción',
    implementedOnLive: false,
  },
  {
    id: 'cro-07',
    title: 'Vista previa tipográfica del nombre en modelos prediseñados (Sweet, Mapache, Koala)',
    area: 'PDP & Configurador',
    horizon: 'Medio Plazo (1-2 sem)',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: '+12–16% tasa de Añadir al Carrito en fichas estándar',
    problemObserved:
      'En "Diseña tu chupetero" el usuario ve su nombre al instante, pero en los modelos más vendidos (Chupetero Sweet) escribe el nombre en un input sin previsualización visual (hasNamePreview: false).',
    proposedChange:
      'Renderizar una tira visual en vivo con las cuentas y las letras del bebé debajo del campo "Nombre del bebé *" cuando el cliente teclea su nombre.',
    inspiredBy: 'Extensión de la mejor característica de mamimemima',
    uxPrinciple: 'Feedback inmediato y confianza en personalización',
    implementedOnLive: false,
  },
  {
    id: 'cro-08',
    title: 'Constructor unificado de "Canastilla / Pack Regalo Personalizado" (>39 €)',
    area: 'Carrito & AOV',
    horizon: 'Estructural',
    impact: 'Alto',
    effort: 'Alto',
    expectedLift: '+20–28% ingresos en categoría Regalos',
    problemObserved:
      'La colección Regalos incluye productos sueltos y un pack chupetero+sonajero, obligando a personalizar varias fichas por separado si se quiere regalar chupetero + body + mordedor.',
    proposedChange:
      'Crear una página de Pack Regalo donde se introduce el nombre del bebé UNA sola vez, se elige paleta (Pink/Mint/Blue/Natural) y se añade la canastilla completa con envío gratis incluido.',
    inspiredBy: 'Babynetic ("Build Your Own Bib Set") + Be Mummy ("Canastillas")',
    uxPrinciple: 'Eliminación de pasos repetitivos',
    implementedOnLive: false,
  },
];
