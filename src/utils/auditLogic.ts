import {
  CRO_ROADMAP,
  CroRecommendation,
  MAMI_PREVIOUS_SCORE,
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

export function calculateMamiScoreDelta(): number {
  const current = calculateSiteWeightedScore('mamimemima');
  return Math.round((current - MAMI_PREVIOUS_SCORE) * 10) / 10;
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
  const mamiDelta = calculateMamiScoreDelta();
  const babyScore = calculateSiteWeightedScore('babynetic');
  const oliScore = calculateSiteWeightedScore('oliandcarol');
  const mummyScore = calculateSiteWeightedScore('bemummy');

  const lines: string[] = [
    '# Auditoría UX/UI Actualizada (V2) y Plan CRO · mamimemima.com',
    '',
    '## 1. Puntuación Comparativa Global (sobre 10)',
    `- **babynetic.com**: ${babyScore}/10 — Referente en bundles (AOV) y prueba de autoridad.`,
    `- **mamimemima.com (Tu web actualizada)**: ${mamiScore}/10 (+${mamiDelta} pts respecto a ${MAMI_PREVIOUS_SCORE}/10) — Ya supera a Oli & Carol y Be Mummy tras corregir H1, subir reseñas Revi al Hero, añadir swatches y barra dinámica de 39 €.`,
    `- **oliandcarol.com**: ${oliScore}/10 — Referente en cabecera compacta (72px) y sets de regalo.`,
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

  lines.push('## 3. Estado Actual de Mejoras y Próximos Pasos');
  CRO_ROADMAP.forEach((rec, idx) => {
    const isDone = rec.implementedOnLive || completedIds.includes(rec.id);
    const doneMark = isDone ? 'x' : ' ';
    lines.push(
      `- [${doneMark}] **${idx + 1}. ${rec.title}** (${rec.horizon} · Impacto ${rec.impact} · ${rec.expectedLift})`
    );
    lines.push(`  - *Diagnóstico*: ${rec.problemObserved}`);
    lines.push(`  - *Acción*: ${rec.proposedChange}`);
  });

  return lines.join('\n');
}
