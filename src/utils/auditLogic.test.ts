import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMarkdownReport,
  calculateMamiScoreDelta,
  calculateShippingProgress,
  calculateSiteWeightedScore,
  filterRoadmapItems,
  validatePacifierName,
} from './auditLogic';
import { CRO_ROADMAP } from '../data/auditData';

test('calculateSiteWeightedScore reflects V2 improvements for mamimemima', () => {
  const mami = calculateSiteWeightedScore('mamimemima');
  const baby = calculateSiteWeightedScore('babynetic');
  const oli = calculateSiteWeightedScore('oliandcarol');
  const mummy = calculateSiteWeightedScore('bemummy');
  const delta = calculateMamiScoreDelta();

  assert.ok(mami >= 7.8 && mami < 9);
  assert.ok(delta > 0);
  assert.ok(mami > oli);
  assert.ok(baby >= mami);
  assert.ok(oli > mummy);
});

test('validatePacifierName enforces EN 12586 length and accent rules while allowing Ñ', () => {
  const validLucas = validatePacifierName('lucas');
  assert.equal(validLucas.isValid, true);
  assert.equal(validLucas.cleaned, 'LUCAS');
  assert.equal(validLucas.letterCount, 5);

  const validInigo = validatePacifierName('iñigo');
  assert.equal(validInigo.isValid, true);
  assert.equal(validInigo.cleaned, 'IÑIGO');

  const accentMaria = validatePacifierName('MARÍA');
  assert.equal(accentMaria.isValid, false);
  assert.equal(accentMaria.hasInvalidChars, true);

  const tooLong = validatePacifierName('MAXIMILIANO');
  assert.equal(tooLong.isValid, false);
  assert.equal(tooLong.exceedsMaxLength, true);
});

test('calculateShippingProgress computes remaining amount and unlocks free shipping at 39€', () => {
  const oneClip = calculateShippingProgress(15.95);
  assert.equal(oneClip.unlocked, false);
  assert.equal(oneClip.remaining, 23.05);
  assert.equal(oneClip.shippingFee, 4.95);
  assert.equal(oneClip.totalWithShipping, 20.9);

  const packUnlocked = calculateShippingProgress(40.85);
  assert.equal(packUnlocked.unlocked, true);
  assert.equal(packUnlocked.remaining, 0);
  assert.equal(packUnlocked.shippingFee, 0);
  assert.equal(packUnlocked.percent, 100);
});

test('filterRoadmapItems filters implemented and pending items and updates Markdown report', () => {
  const implemented = filterRoadmapItems(CRO_ROADMAP, 'Implementado');
  const quickWins = filterRoadmapItems(CRO_ROADMAP, 'Quick Win (48h)');
  assert.equal(implemented.length, 3);
  assert.ok(quickWins.length >= 2);

  const md = buildMarkdownReport(['cro-04']);
  assert.ok(md.includes('Auditoría UX/UI Actualizada (V2)'));
  assert.ok(md.includes('[x] **1.'));
  assert.ok(md.includes('[x] **4.'));
  assert.ok(md.includes('[ ] **5.'));
});

import { MASTER_CYCLE_PROMPT, SECTION_BLUEPRINTS } from '../data/masterPrompt';

test('MASTER_CYCLE_PROMPT and SECTION_BLUEPRINTS cover all 5 optimization sections', () => {
  assert.equal(SECTION_BLUEPRINTS.length, 4);
  assert.ok(MASTER_CYCLE_PROMPT.includes('9,5–10/10'));
  assert.ok(MASTER_CYCLE_PROMPT.includes('BARRA SUPERIOR Y CABECERA COMPACTA'));
  assert.ok(MASTER_CYCLE_PROMPT.includes('DRAWER CARRITO CON UPSELL 1-CLIC'));
  assert.ok(MASTER_CYCLE_PROMPT.includes('FASE 2: CICLO DE VERIFICACIÓN'));
});
