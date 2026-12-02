import {
  CRO_ROADMAP,
  CroRecommendation,
  RoadmapHorizon,
  SITE_PROFILES,
  SiteId,
  UX_DIMENSIONS,
} from '../data/auditData';

export const FREE_SHIPPING_THRESHOLD_EUR = 39;
export const STANDARD_SHIPPING_COST_EUR = 4.95;
export const MAX_CORD_LENGTH_CM = 22;
export const BASE_CLIP_CM = 10.5;
export const LETTER_CUBE_CM = 1.25;

export function calculateSiteWeightedScore(siteId: SiteId): number {
  const total = UX_DIMENSIONS.reduce((sum, dim) => {
    return sum + dim.scores[siteId] * dim.weight;
  }, 0);
  return Math.round(total * 10) / 10;
}

export interface NameValidationResult {
  cleaned: string;
  letterCount: number;
  estimatedLengthCm: number;
  hasInvalidChars: boolean;
  exceedsMaxLength: boolean;
  isValid: boolean;
  message: string;
}

export function validatePacifierName(rawName: string): NameValidationResult {
  const trimmed = rawName.trim().toUpperCase();
  // Allowed: A-Z and Ñ only (mamimemima rule: "Sin tildes ni símbolos: escribe MARIA, no MARÍA. La Ñ sí.")
  const hasInvalidChars = trimmed.length > 0 && /[^A-ZÑ]/.test(trimmed);
  const cleaned = trimmed.replace(/[^A-ZÑ]/g, '');
  const letterCount = cleaned.length;
  const estimatedLengthCm =
    Math.round((BASE_CLIP_CM + letterCount * LETTER_CUBE_CM) * 10) / 10;
  const exceedsMaxLength = estimatedLengthCm > MAX_CORD_LENGTH_CM;

  if (trimmed.length === 0) {
    return {
      cleaned: '',
      letterCount: 0,
      estimatedLengthCm: BASE_CLIP_CM,
      hasInvalidChars: false,
      exceedsMaxLength: false,
      isValid: false,
      message: 'Escribe el nombre del bebé para ver cómo queda (ej. LUCAS).',
    };
  }

  if (hasInvalidChars) {
    return {
      cleaned,
      letterCount,
      estimatedLengthCm,
      hasInvalidChars: true,
      exceedsMaxLength,
      isValid: false,
      message:
        'Detectamos tildes, espacios o símbolos. En silicona usamos letras sin tilde (ej. MARIA en vez de MARÍA; la Ñ sí está disponible).',
    };
  }

  if (exceedsMaxLength) {
    return {
      cleaned,
      letterCount,
      estimatedLengthCm,
      hasInvalidChars: false,
      exceedsMaxLength: true,
      isValid: false,
      message: `Con ${letterCount} letras supera los ${MAX_CORD_LENGTH_CM} cm máximos de la norma EN 12586 (${estimatedLengthCm} cm). Prueba un diminutivo.`,
    };
  }

  return {
    cleaned,
    letterCount,
    estimatedLengthCm,
    hasInvalidChars: false,
    exceedsMaxLength: false,
    isValid: true,
    message: `Válido · ${letterCount} letras · Largo estimado ${estimatedLengthCm.toFixed(1)} cm / ${MAX_CORD_LENGTH_CM} cm (Norma EN 12586).`,
  };
}

export interface ShippingProgress {
  subtotal: number;
  remaining: number;
  percent: number;
  unlocked: boolean;
  shippingFee: number;
  totalWithShipping: number;
}

export function calculateShippingProgress(subtotal: number): ShippingProgress {
  const safeSubtotal = Math.max(0, Math.round(subtotal * 100) / 100);
  const unlocked = safeSubtotal >= FREE_SHIPPING_THRESHOLD_EUR;
  const remaining = unlocked
    ? 0
    : Math.round((FREE_SHIPPING_THRESHOLD_EUR - safeSubtotal) * 100) / 100;
  const percent = Math.min(
    100,
    Math.round((safeSubtotal / FREE_SHIPPING_THRESHOLD_EUR) * 100)
  );
  const shippingFee = safeSubtotal === 0 || unlocked ? 0 : STANDARD_SHIPPING_COST_EUR;
  const totalWithShipping = Math.round((safeSubtotal + shippingFee) * 100) / 100;

  return {
    subtotal: safeSubtotal,
    remaining,
    percent,
    unlocked,
    shippingFee,
    totalWithShipping,
  };
}

export function filterRoadmapItems(
  items: CroRecommendation[],
  horizonFilter: RoadmapHorizon | 'Todos'
): CroRecommendation[] {
  if (horizonFilter === 'Todos') {
    return items;
  }
  return items.filter((item) => item.horizon === horizonFilter);
}

export function buildMarkdownReport(completedIds: string[]): string {
  const mamiScore = calculateSiteWeightedScore('mamimemima');
  const babyScore = calculateSiteWeightedScore('babynetic');
  const oliScore = calculateSiteWeightedScore('oliandcarol');
  const mummyScore = calculateSiteWeightedScore('bemummy');

  const lines: string[] = [
    '# Auditoría UX/UI y Plan de Conversión (CRO) · mamimemima.com',
    '',
    '## 1. Puntuación Comparativa Global (sobre 10)',
    `- **babynetic.com**: ${babyScore}/10 — Referente en bundles (AOV), prueba de autoridad y claridad de propuesta.`,
    `- **oliandcarol.com**: ${oliScore}/10 — Referente en barra dinámica de envío gratis y catálogo de regalo.`,
    `- **mamimemima.com (Tu web)**: ${mamiScore}/10 — Base editorial sólida y prueba social masiva (4,8/5 en 5.136 reseñas), con gran margen de mejora en AOV, tarjetas y configurador.`,
    `- **bemummy.com**: ${mummyScore}/10 — Buen catálogo de canastillas, penalizado por popup inmediato al segundo 0 y menú saturado.`,
    '',
    '## 2. Hallazgos Clave por Sitio Analizado',
  ];

  (['mamimemima', 'babynetic', 'oliandcarol', 'bemummy'] as SiteId[]).forEach((id) => {
    const site = SITE_PROFILES[id];
    lines.push(`### ${site.name} (${site.platform})`);
    lines.push(`- **Tipografía**: ${site.typography.display} / ${site.typography.body}`);
    lines.push(`- **Envío**: ${site.freeShippingRule}`);
    lines.push(`- **Auditoría H1**: ${site.observedMetrics.h1Audit}`);
    lines.push(`- **Fortalezas**: ${site.strengths.map((s) => s.title).join(' | ')}`);
    lines.push(`- **Fricciones**: ${site.frictions.map((f) => f.title).join(' | ')}`);
    lines.push('');
  });

  lines.push('## 3. Plan de Acción Priorizado para mamimemima.com');
  CRO_ROADMAP.forEach((rec, idx) => {
    const doneMark = completedIds.includes(rec.id) ? 'x' : ' ';
    lines.push(
      `- [${doneMark}] **${idx + 1}. ${rec.title}** (${rec.horizon} · Impacto ${rec.impact} · ${rec.expectedLift})`
    );
    lines.push(`  - *Problema*: ${rec.problemObserved}`);
    lines.push(`  - *Solución*: ${rec.proposedChange}`);
  });

  return lines.join('\n');
}
