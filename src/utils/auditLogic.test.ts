import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMarkdownReport,
  calculateShippingProgress,
  calculateSiteWeightedScore,
  filterRoadmapItems,
  validatePacifierName,
} from './auditLogic';
import { CRO_ROADMAP } from '../data/auditData';

test('calculateSiteWeightedScore computes weighted averages accurately', () => {
  const mami = calculateSiteWeightedScore('mamimemima');
  const baby = calculateSiteWeightedScore('babynetic');
  const oli = calculateSiteWeightedScore('oliandcarol');
  const mummy = calculateSiteWeightedScore('bemummy');

  assert.ok(mami > 6 && mami < 9);
  assert.ok(baby > mami);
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

test('filterRoadmapItems filters by horizon and buildMarkdownReport reflects completion', () => {
  const quickWins = filterRoadmapItems(CRO_ROADMAP, 'Quick Win (48h)');
  assert.ok(quickWins.length >= 3);
  assert.ok(quickWins.every((item) => item.horizon === 'Quick Win (48h)'));

  const md = buildMarkdownReport(['cro-01']);
  assert.ok(md.includes('[x] **1.'));
  assert.ok(md.includes('[ ] **2.'));
  assert.ok(md.includes('mamimemima.com'));
});
