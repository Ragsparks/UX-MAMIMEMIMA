export type SiteId = 'mamimemima' | 'babynetic' | 'oliandcarol' | 'bemummy';

export interface UxDimensionScore {
  id: 'hero' | 'nav' | 'pdp' | 'trust' | 'aov' | 'tech';
  label: string;
  weight: number;
  scores: Record<SiteId, number>;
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

export type RoadmapHorizon = 'Quick Win (48h)' | 'Medio Plazo (1-2 sem)' | 'Estructural';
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
}

export const SITE_ORDER: SiteId[] = ['mamimemima', 'babynetic', 'oliandcarol', 'bemummy'];

export const UX_DIMENSIONS: UxDimensionScore[] = [
  {
    id: 'hero',
    label: 'Claridad Hero y Primer Impacto',
    weight: 0.2,
    scores: {
      mamimemima: 7.4,
      babynetic: 8.6,
      oliandcarol: 7.2,
      bemummy: 5.2,
    },
    benchmarkNote:
      'Babynetic combina propuesta clara + ilustración + prensa en el primer pliegue. Be Mummy bloquea el hero al segundo 0 con un popup.',
  },
  {
    id: 'nav',
    label: 'Navegación y Descubrimiento',
    weight: 0.15,
    scores: {
      mamimemima: 7.6,
      babynetic: 8.4,
      oliandcarol: 6.5,
      bemummy: 6.2,
    },
    benchmarkNote:
      'mamimemima tiene 6 categorías limpias, pero doble fila (115px). Oli & Carol oculta el menú en hamburguesa en escritorio; Be Mummy satura con 8 ítems sobre foto.',
  },
  {
    id: 'pdp',
    label: 'Ficha de Producto y Personalización',
    weight: 0.25,
    scores: {
      mamimemima: 7.2,
      babynetic: 8.8,
      oliandcarol: 8.0,
      bemummy: 6.8,
    },
    benchmarkNote:
      'mamimemima brilla con el configurador "Diseña el tuyo", pero pierde la vista previa al hacer scroll y los modelos fijos carecen de preview del nombre.',
  },
  {
    id: 'trust',
    label: 'Prueba Social y Confianza',
    weight: 0.15,
    scores: {
      mamimemima: 8.1,
      babynetic: 8.9,
      oliandcarol: 7.8,
      bemummy: 6.9,
    },
    benchmarkNote:
      'mamimemima tiene 5.136 reseñas (4,8/5) y norma EN 12586, pero las entierra al final de la Home y dentro de acordeones en PDP.',
  },
  {
    id: 'aov',
    label: 'Estrategia de Ticket Medio (AOV)',
    weight: 0.15,
    scores: {
      mamimemima: 5.4,
      babynetic: 9.0,
      oliandcarol: 8.5,
      bemummy: 7.9,
    },
    benchmarkNote:
      'Oli & Carol muestra barra dinámica de envío gratis en cabecera; Babynetic impulsa "Build Your Own Bib Set". mamimemima vende piezas sueltas (15,95€) bajo el umbral de 39€.',
  },
  {
    id: 'tech',
    label: 'Higiene Técnica, SEO y Móvil',
    weight: 0.1,
    scores: {
      mamimemima: 7.5,
      babynetic: 6.8,
      oliandcarol: 7.0,
      bemummy: 5.6,
    },
    benchmarkNote:
      'mamimemima mantiene 0 imágenes rotas y 8% sticky móvil, pero usa el <h1> en el logo (h1Text vacío) y el marquee superior recorta texto en móvil y desktop.',
  },
];

export const SITE_PROFILES: Record<SiteId, SiteAuditProfile> = {
  mamimemima: {
    id: 'mamimemima',
    name: 'mamimemima.com',
    url: 'https://mamimemima.com/',
    role: 'Tu web actual (Sujeto de auditoría)',
    platform: 'Shopify',
    market: 'España · Puericultura personalizada',
    freeShippingRule: '4,95 € · Gratis desde 39 €',
    summary:
      'Base visual cálida, honesta y muy bien posicionada en confianza real (4,8/5 en 5.136 opiniones Revi y +10.000 chupeteros vendidos desde 2016). Su principal freno de conversión está en la fricción del recorrido: tarjetas sin interacción ni prueba social visible, falta de barra de progreso para envío gratis (39 €), preview no fijado en el configurador y un banner superior en marquee que se corta.',
    typography: {
      display: 'Fraunces (serif editorial)',
      body: 'Jost (sans geométrica)',
      h1Size: '48,4 px (aplicado en H2; H1 real vacío en logo)',
      bodySize: '17,6 px',
    },
    palette: [
      { hex: '#FDFAF7', name: 'Crema papel cálido' },
      { hex: '#FADCE3', name: 'Rosa pastel hero' },
      { hex: '#AD3E63', name: 'Frambuesa CTA' },
      { hex: '#2E2825', name: 'Tinta cacao' },
    ],
    observedMetrics: {
      scrollHeightPx: 4703,
      headerHeightPx: 115,
      imgCount: 18,
      navItemsCount: 6,
      h1Audit: 'Defecto SEO/A11y: <h1> envuelve el logo (texto vacío); titular hero es <h2>',
      consoleIssues: '2 errores CSP menores de Shop.app (sin fallos de tema ni imágenes rotas)',
      arrivalPopup: 'Sin popup intrusivo de bienvenida (buena práctica)',
    },
    strengths: [
      {
        title: 'Identidad editorial honesta y fotografía real cercana',
        detail: 'Paleta #FDFAF7 + Fraunces + foto de bebé usando el chupetero genera cercanía inmediata sin parecer genérica.',
        adoptForMami: 'Mantener la estética artesanal y elevar la visibilidad de la certificación EN 12586 en el primer pliegue.',
      },
      {
        title: 'Configurador visual "Diseña el tuyo" integrado',
        detail: 'Permite elegir nombre, modelo base y pieza por pieza viendo el límite de seguridad de 22 cm y norma de tildes/Ñ.',
        adoptForMami: 'Fijar (sticky) el lienzo de vista previa al hacer scroll y compactarlo en móvil para no perder contexto.',
      },
      {
        title: 'Prueba social verificada masiva (5.136 reseñas en Revi)',
        detail: 'Un 4,8/5 verificado con +10.000 unidades vendidas es superior a la media del sector.',
        adoptForMami: 'Subir el sello de 4,8★ junto al CTA del Hero y dentro de cada tarjeta de producto.',
      },
    ],
    frictions: [
      {
        title: 'H1 semántico vacío en el logo y marquee recortado',
        detail: 'El marquee superior corta texto en desktop ("hupeteros vendidos") y en móvil ("4,8 de 5 en 5.136 opinio..."). El titular hero usa <h2> en vez de <h1>.',
        severity: 'Alta',
      },
      {
        title: 'Tarjetas de producto pasivas sin swatches vivos ni valoración',
        detail: 'En Home, los colores aparecen como texto plano ("Pink, Mint, Blue") sin selector visual de color, sin estrellas y sin botón directo de personalización.',
        severity: 'Alta',
      },
      {
        title: 'Brecha de ticket medio: productos de 15,95 € frente a envío gratis en 39 €',
        detail: 'No existe barra dinámica en carrito ("Te faltan X € para envío gratis") ni constructor de Packs Regalo para cruzar los 39 €.',
        severity: 'Alta',
      },
      {
        title: 'Configurador y PDP sin preview fijado ni refuerzo de compra en móvil',
        detail: 'En móvil, al bajar a elegir cuentas o leer la norma EN 12586, desaparecen la imagen del chupetero y el botón "Añadir al carrito". En modelos fijos (Sweet) falta vista previa del nombre.',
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
      'Referente en arquitectura de conversión directa. Resuelve en segundos qué vende, por qué es único (patente magnética / bordado) y quién lo avala (franja de medios inmediatamente debajo del Hero). Su constructor "Build Your Own Bib Set" es el patrón clave a adaptar para packs regalo en mamimemima.',
    typography: {
      display: 'Serif editorial itálica + Greycliff CF',
      body: 'Greycliff CF',
      h1Size: 'Logo en H1 (defecto compartido)',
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
        title: 'Franja de autoridad inmediata bajo el Hero',
        detail: 'Coloca logos de prensa (Babylist, Parents, Pantone) en alto contraste azul cobalto justo al borde del primer pliegue.',
        adoptForMami: 'Sustituir la franja actual de 6 iconos pequeños por un bloque de autoridad con "4,8/5 en 5.136 familias · EN 12586 · +10.000 vendidos".',
      },
      {
        title: 'Constructor de Packs ("Build Your Own Bib Set") en nav principal',
        detail: 'Eleva el concepto de "arma tu pack con descuento" al menú superior para aumentar unidades por pedido.',
        adoptForMami: 'Crear "Crea tu Canastilla (Chupetero + Body + Mordedor)" para superar fácilmente los 39 € de envío gratis.',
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
        title: 'Página excesivamente larga (8.259 px, 70 imágenes)',
        detail: 'Riesgo de fatiga de scroll en móvil y errores JS en consola (theme-global.js).',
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
      'Marca española con proyección global que domina la estética minimalista de producto y los disparadores de ticket medio. Su barra superior dinámica calcula en vivo cuánto falta para el envío gratis y su catálogo organiza los productos por packs y ocasiones de regalo ("Baby Gift Sets", "Christmas Gift Guide").',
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
        title: 'Barra dinámica de envío gratis desde la cabecera',
        detail: 'Comunica al instante cuánto falta en euros ("YOU ARE €55,00 AWAY FROM FREE SHIPPING") incentivando añadir un segundo artículo.',
        adoptForMami: 'Implementar barra dinámica en el Drawer del Carrito y cabecera: "Te faltan 23,05 € para envío gratis (desde 39 €)".',
      },
      {
        title: 'Header ultra compacto (72 px) en una sola línea',
        detail: 'Ahorra más de 40 px verticales respecto a mamimemima (115 px), dejando respirar el Hero.',
        adoptForMami: 'Pasar la cabecera de mamimemima de 2 filas a 1 sola fila equilibrada en desktop.',
      },
      {
        title: 'Merchandising orientado a regalo ("Baby Gift Sets")',
        detail: 'Agrupa artículos individuales en packs estacionales listos para regalar.',
        adoptForMami: 'Destacar packs de nacimiento listos para regalo directamente en la categoría "Regalos".',
      },
    ],
    frictions: [
      {
        title: 'Menú hamburguesa en escritorio (1440 px)',
        detail: 'Oculta todas las categorías tras un icono de 3 líneas en desktop, obligando a un clic extra para descubrir el catálogo.',
        severity: 'Alta',
      },
      {
        title: 'Bajo contraste en texto verde sobre fotografía y exceso de sellos',
        detail: 'Las pegatinas circulares repetidas y el verde sobre foto oscura dificultan la lectura rápida.',
        severity: 'Media',
      },
    ],
  },
  bemummy: {
    id: 'bemummy',
    name: 'bemummy.com',
    url: 'https://bemummy.com/',
    role: 'Referente #3 · Arquitectura de Canastillas y Etapas (Antipatrón Popups)',
    platform: 'WooCommerce / WordPress',
    market: 'España · Puericultura y canastillas personalizadas',
    freeShippingRule: 'Envío 3,50 € · Gratis desde 60 €',
    summary:
      'Competidor directo en España con un catálogo amplio segmentado por etapas (Newborn, Bebé, Mamá, Regalos) y fuerte oferta de canastillas personalizadas. Sin embargo, ilustra errores críticos de UX que mamimemima debe evitar: un popup inmediato de newsletter que tapa toda la portada y un menú superior transparente saturado con 8 enlaces.',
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
        adoptForMami: 'Crear 3-4 cajas regalo cerradas (39€-55€) con chupetero + body + mordedor.',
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
        detail: 'Texto blanco superpuesto a fotografía clara de muñecos dificulta la legibilidad.',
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
    title: 'Corregir H1 semántico en Hero y reemplazar marquee recortado por barra estática legible',
    area: 'Técnico & SEO',
    horizon: 'Quick Win (48h)',
    impact: 'Alto',
    effort: 'Bajo',
    expectedLift: '+8–12% CTR desde buscadores y legibilidad móvil 100%',
    problemObserved:
      'El <h1> actual envuelve el logotipo (texto vacío) y el marquee superior recorta frases en 1440px y 390px ("4,8 de 5 en 5.136 opinio...").',
    proposedChange:
      'Mover el <h1> a "Pequeños detalles con su nombre" (48px Fraunces), dejar el logo en <a> y usar una barra superior fija con 2 datos clave: "4,8★ (5.136 opiniones) · Envío gratis desde 39 €".',
    inspiredBy: 'Oli & Carol (claridad de barra superior) + mejores prácticas WAI-ARIA',
    uxPrinciple: 'Jerarquía semántica y carga cognitiva mínima',
  },
  {
    id: 'cro-02',
    title: 'Elevar prueba social (4,8★ · 5.136 opiniones) y norma EN 12586 junto al CTA del Hero',
    area: 'Home & Hero',
    horizon: 'Quick Win (48h)',
    impact: 'Alto',
    effort: 'Bajo',
    expectedLift: '+10–15% tasa de clic en CTA principal del Hero',
    problemObserved:
      'Las 5.136 reseñas de Revi y la certificación EN 12586 están separadas del Hero o al final de la Home.',
    proposedChange:
      'Añadir micro-línea de prueba verificada justo debajo del subtítulo del Hero y orientar el CTA principal a "Diseñar mi chupetero" + secundario "Ver packs regalo".',
    inspiredBy: 'Babynetic (prueba de autoridad inmediata bajo el pliegue)',
    uxPrinciple: 'Adyacencia de prueba social (Claim-to-Proof Adjacency)',
  },
  {
    id: 'cro-03',
    title: 'Compactar cabecera de 2 filas (115 px) a 1 sola fila limpia (~72 px)',
    area: 'Home & Hero',
    horizon: 'Quick Win (48h)',
    impact: 'Medio',
    effort: 'Bajo',
    expectedLift: '+43 px de visibilidad directa de producto above-the-fold',
    problemObserved:
      'La cabecera actual apila logo arriba + 6 enlaces abajo (115px), empujando la franja de confianza casi fuera de pantalla en portátiles 768px.',
    proposedChange:
      'Alinear logo a la izquierda o centro con 5-6 enlaces en una sola fila (siguiendo el patrón compacto de Oli & Carol pero manteniendo navegación visible en escritorio).',
    inspiredBy: 'Oli & Carol (altura compacta) sin ocultar el menú tras hamburguesa',
    uxPrinciple: 'Presencia visual en el primer pantallazo (Above-the-Fold)',
  },
  {
    id: 'cro-04',
    title: 'Swatches de color interactivos, estrellas Revi y botón "Personalizar" en tarjetas',
    area: 'Catálogo & Tarjetas',
    horizon: 'Medio Plazo (1-2 sem)',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: '+14–20% paso de Home/Colección a Ficha de Producto',
    problemObserved:
      'Las tarjetas de "Elige tu chupetero" muestran colores como texto plano ("Pink, Mint, Blue") sin cambiar foto, sin valoración 4,8★ y sin llamada a la acción.',
    proposedChange:
      'Convertir los nombres de color en bolitas de color clicables que previsualizan la variante, añadir "4,8 ★ (Revi)" y un enlace/botón claro "Personalizar con su nombre →".',
    inspiredBy: 'Babynetic (exploración visual inmediata en grid)',
    uxPrinciple: 'Reducción de coste de interacción (Interaction Cost)',
  },
  {
    id: 'cro-05',
    title: 'Barra dinámica de Envío Gratis (39 €) y Cross-Sell de Packs en Drawer Carrito',
    area: 'Carrito & AOV',
    horizon: 'Medio Plazo (1-2 sem)',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: '+18–26% Valor Medio de Pedido (AOV) de 19€ a >39€',
    problemObserved:
      'Un chupetero cuesta 15,95 €–19,95 €, muy por debajo de los 39 € de envío gratis. El carrito vacío o con 1 producto no sugiere complementos ni muestra cuánto falta.',
    proposedChange:
      'Integrar barra de progreso viva en el Slide-Cart ("Te faltan 23,05 € para envío gratis") + 2 sugerencias de 1 clic (Mordedor 12,95 € o Body personalizado 15,95 €).',
    inspiredBy: 'Oli & Carol (barra de envío en vivo) + Babynetic (añadido de sets)',
    uxPrinciple: 'Efecto gradiente de meta (Goal-Gradient Effect)',
  },
  {
    id: 'cro-06',
    title: 'Constructor de "Pack Canastilla / Regalo Personalizado" (Chupetero + Body + Sonajero)',
    area: 'Carrito & AOV',
    horizon: 'Estructural',
    impact: 'Alto',
    effort: 'Alto',
    expectedLift: '+22–30% ingresos en categoría Regalos',
    problemObserved:
      'Quien busca un regalo de nacimiento tiene que configurar e introducir el nombre por separado en 2 o 3 fichas distintas.',
    proposedChange:
      'Crear un flujo unificado de pack regalo donde el usuario escribe el nombre del bebé UNA sola vez, elige paleta (Pink/Mint/Blue/Natural) y recibe caja regalo + envío gratis garantizado (>39 €).',
    inspiredBy: 'Babynetic ("Build Your Own Bib Set") + Be Mummy ("Canastillas")',
    uxPrinciple: 'Eliminación de pasos repetitivos en flujos de compra',
  },
  {
    id: 'cro-07',
    title: 'Vista previa sticky en el Configurador y previsualización de nombre en modelos fijos',
    area: 'PDP & Configurador',
    horizon: 'Medio Plazo (1-2 sem)',
    impact: 'Alto',
    effort: 'Medio',
    expectedLift: '+12–18% tasa de "Añadir al carrito" en productos personalizados',
    problemObserved:
      'En "Diseña tu chupetero", el preview desaparece al hacer scroll (sobre todo en móvil). En modelos fijos como "Chupetero Sweet", escribir el nombre en el input no muestra cómo queda visualmente.',
    proposedChange:
      'Hacer sticky el visor del chupetero en desktop/móvil (sin watermark encima), añadir medidor visual de seguridad de 22 cm y mostrar una tira visual en vivo con las letras sobre el chupetero también en modelos estándar.',
    inspiredBy: 'Mejora directa sobre la ventaja competitiva única de mamimemima',
    uxPrinciple: 'Visibilidad del estado del sistema y feedback inmediato',
  },
  {
    id: 'cro-08',
    title: 'Barra sticky inferior en PDP móvil + chips visibles de EN 12586 y Plazo 2 días',
    area: 'PDP & Configurador',
    horizon: 'Quick Win (48h)',
    impact: 'Medio',
    effort: 'Bajo',
    expectedLift: '+7–11% conversión móvil en fichas largas',
    problemObserved:
      'La certificación EN 12586, el plazo de taller (2 días) y el botón "Añadir al carrito" quedan ocultos en acordeones o fuera de vista al hacer scroll en móvil.',
    proposedChange:
      'Mostrar un resumen escaneable de 3 líneas encima del botón de compra ("Taller 2 días · Envío 48h · Norma EN 12586 sin BPA") y activar barra sticky inferior (<= 64px) con precio y CTA al bajar.',
    inspiredBy: 'Estándar UX móvil e-commerce puericultura',
    uxPrinciple: 'Reducción de ansiedad previa a la compra (Trust Near CTA)',
  },
];
