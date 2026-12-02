import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Star,
  ShieldCheck,
  Truck,
  Plus,
  ShoppingBag,
  Search,
  User,
} from 'lucide-react';
import { MASTER_CYCLE_PROMPT, SECTION_BLUEPRINTS } from '../data/masterPrompt';

export const MasterBlueprintSection: React.FC = () => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_CYCLE_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = MASTER_CYCLE_PROMPT;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      textarea.remove();
      if (ok) {
        setCopiedPrompt(true);
        setTimeout(() => setCopiedPrompt(false), 2500);
      }
    }
  };

  const handleDownloadPrompt = () => {
    const blob = new Blob([MASTER_CYCLE_PROMPT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'instruccion-ia-ciclo-completo-mamimemima.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="prompt-v3" className="scroll-mt-20 py-14 border-t border-[#E5DFD7]">
      <div className="mb-10">
        <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-2">
          05 · Guía Visual Objetivo (Nota 9,5–10) e Instrucción Maestra para IA
        </p>
        <h2 className="text-3xl font-semibold text-[#231F1E] mb-3">
          Cómo debe quedar cada sección y prompt de ciclo completo
        </h2>
        <p className="text-base text-[#574F4B] max-w-3xl leading-relaxed">
          Referencia visual parte por parte del diseño objetivo para mamimemima.com acompañada de la instrucción completa lista para entregar a tu IA o equipo técnico y ejecutar el ciclo hasta alcanzar la máxima puntuación.
        </p>
      </div>

      {/* VISUAL SECTION-BY-SECTION BLUEPRINTS */}
      <div className="space-y-10 mb-14">
        {/* SECTION 01: TOP BAR + 72px HEADER + HERO */}
        <article
          id={SECTION_BLUEPRINTS[0].captureId}
          className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 mb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#A8385D] mb-1">
                {SECTION_BLUEPRINTS[0].stepNumber} · {SECTION_BLUEPRINTS[0].targetScoreImpact}
              </p>
              <h3 className="text-xl font-semibold text-[#231F1E]">
                {SECTION_BLUEPRINTS[0].title}
              </h3>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#574F4B] leading-relaxed mb-6 pb-6 border-b border-[#ECE7E0]">
            {SECTION_BLUEPRINTS[0].whatChanges.map((change, i) => (
              <li key={i} className="bg-[#FBF9F6] border border-[#ECE7E0] rounded-lg p-3.5">
                <span className="font-mono-tabular font-semibold text-[#231F1E] mr-1.5">
                  0{i + 1}.
                </span>
                {change}
              </li>
            ))}
          </ul>

          {/* Visual Mockup Frame 1 */}
          <div className="border border-[#D8D0C6] rounded-xl overflow-hidden bg-[#FDFAF7]">
            {/* Static non-scrolling announcement bar */}
            <div className="bg-[#2E2825] text-[#FDFAF7] px-4 py-2 text-xs text-center">
              Envío gratis desde 39 € · Plazo de taller: 2 días laborables · 4,8 ★ (5.136 opiniones verificadas)
            </div>

            {/* Single-row 72px Header */}
            <div className="bg-[#FFFFFF] border-b border-[#ECE5DE] px-6 h-[72px] flex items-center justify-between gap-6">
              <span className="font-display text-xl font-bold text-[#61B2B4] whitespace-nowrap">
                mamimemima
              </span>
              <div className="hidden md:flex items-center gap-6 text-xs font-medium text-[#2E2825]">
                <span>Chupeteros</span>
                <span>Sonajeros</span>
                <span>Collares</span>
                <span>Bodies</span>
                <span className="font-semibold text-[#AD3E63]">Packs Regalo</span>
                <span>Diseña el tuyo</span>
              </div>
              <div className="flex items-center gap-4 text-[#2E2825]">
                <Search className="w-4 h-4" aria-hidden="true" />
                <User className="w-4 h-4" aria-hidden="true" />
                <span className="inline-flex items-center gap-1 text-xs font-medium">
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono-tabular">0</span>
                </span>
              </div>
            </div>

            {/* Split Hero */}
            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
              <div className="bg-[#FADCE3] p-8 lg:p-12 flex flex-col justify-center">
                <p className="text-[11px] font-medium uppercase tracking-widest text-[#8C3752] mb-3">
                  HECHOS A MANO EN ESPAÑA · NORMA EN 12586
                </p>
                <h4 className="font-display text-3xl lg:text-4xl font-semibold text-[#2E2825] leading-tight mb-3">
                  Pequeños detalles con su nombre
                </h4>
                <p className="text-sm text-[#4A413E] mb-6 leading-relaxed max-w-md">
                  Chupeteros de silicona sin BPA y bodies de algodón orgánico personalizados a mano en 2 días laborables.
                </p>
                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <span className="px-6 py-3 rounded-full bg-[#AD3E63] text-white text-xs font-semibold">
                    Diseñar mi chupetero
                  </span>
                  <span className="text-xs font-semibold text-[#2E2825] underline underline-offset-4">
                    Packs regalo (Envío gratis)
                  </span>
                </div>
                <p className="text-xs font-medium text-[#2E2825] flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-[#AD3E63] fill-[#AD3E63]" aria-hidden="true" />
                  <span>4,8 de 5 · 5.136 opiniones de familias en Revi · +10.000 vendidos</span>
                </p>
              </div>
              <div className="min-h-[280px] bg-[#EFEAE3]">
                <img
                  src="/src/assets/images/mami_hero_baby_1796171915726.jpg"
                  alt="Hero objetivo de mamimemima con bebé y chupetero personalizado"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </article>

        {/* SECTION 02: CATALOG PRODUCT CARDS */}
        <article
          id={SECTION_BLUEPRINTS[1].captureId}
          className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8"
        >
          <div className="mb-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A8385D] mb-1">
              {SECTION_BLUEPRINTS[1].stepNumber} · {SECTION_BLUEPRINTS[1].targetScoreImpact}
            </p>
            <h3 className="text-xl font-semibold text-[#231F1E]">
              {SECTION_BLUEPRINTS[1].title}
            </h3>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#574F4B] leading-relaxed mb-6 pb-6 border-b border-[#ECE7E0]">
            {SECTION_BLUEPRINTS[1].whatChanges.map((change, i) => (
              <li key={i} className="bg-[#FBF9F6] border border-[#ECE7E0] rounded-lg p-3.5">
                <span className="font-mono-tabular font-semibold text-[#231F1E] mr-1.5">
                  0{i + 1}.
                </span>
                {change}
              </li>
            ))}
          </ul>

          {/* Visual Mockup Frame 2: 3-card catalog row */}
          <div className="border border-[#D8D0C6] rounded-xl p-6 bg-[#FDFAF7]">
            <div className="flex items-baseline justify-between mb-5">
              <h4 className="font-display text-2xl font-semibold text-[#2E2825]">
                Elige tu chupetero o pack
              </h4>
              <span className="text-xs text-[#665E5A] underline underline-offset-4">
                Ver catálogo completo
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  title: 'Chupetero Sweet',
                  subtitle: 'Con su nombre · EN 12586',
                  rating: '4,8 ★ (Revi)',
                  price: '15,95 €',
                  colors: ['#E9B5C2', '#9AC6B8', '#9EBCD9'],
                  cta: 'Personalizar con nombre →',
                  img: '/src/assets/images/mami_chupetero_studio_1796171915819.jpg',
                },
                {
                  title: 'Chupetero diseñado por ti',
                  subtitle: 'Elige cada cuenta · Vista 3D/2D',
                  rating: '4,9 ★ (Revi)',
                  price: '19,95 €',
                  colors: ['#E9B5C2', '#D8C3A5'],
                  cta: 'Abrir configurador →',
                  img: '/src/assets/images/mami_chupetero_studio_1796171915819.jpg',
                },
                {
                  title: 'Pack Canastilla Recién Nacido',
                  subtitle: 'Chupetero + Body + Sonajero · Envío gratis',
                  rating: '4,9 ★ (Revi)',
                  price: '41,90 €',
                  colors: ['#9AC6B8', '#E9B5C2', '#D8C3A5'],
                  cta: 'Personalizar pack →',
                  img: '/src/assets/images/mami_gift_pack_1796171917931.jpg',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-[#FFFFFF] border border-[#ECE5DE] rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-square bg-[#F5F2EE]">
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#574F4B] mb-1">
                        <span>{card.rating}</span>
                        <span className="font-mono-tabular font-semibold text-sm text-[#2E2825]">
                          {card.price}
                        </span>
                      </div>
                      <p className="font-display text-base font-semibold text-[#2E2825] mb-0.5">
                        {card.title}
                      </p>
                      <p className="text-xs text-[#665E5A] mb-3">{card.subtitle}</p>
                      <div className="flex items-center gap-2 mb-4">
                        {card.colors.map((hex, idx) => (
                          <span
                            key={idx}
                            className={`w-4 h-4 rounded-full border ${
                              idx === 0 ? 'border-[#2E2825] ring-1 ring-[#AD3E63]' : 'border-[#D5CCC2]'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-[#F1ECE6] text-xs font-semibold text-[#AD3E63]">
                      {card.cta}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* SECTION 03: STANDARD PDP WITH LIVE NAME PREVIEW */}
        <article
          id={SECTION_BLUEPRINTS[2].captureId}
          className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8"
        >
          <div className="mb-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A8385D] mb-1">
              {SECTION_BLUEPRINTS[2].stepNumber} · {SECTION_BLUEPRINTS[2].targetScoreImpact}
            </p>
            <h3 className="text-xl font-semibold text-[#231F1E]">
              {SECTION_BLUEPRINTS[2].title}
            </h3>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#574F4B] leading-relaxed mb-6 pb-6 border-b border-[#ECE7E0]">
            {SECTION_BLUEPRINTS[2].whatChanges.map((change, i) => (
              <li key={i} className="bg-[#FBF9F6] border border-[#ECE7E0] rounded-lg p-3.5">
                <span className="font-mono-tabular font-semibold text-[#231F1E] mr-1.5">
                  0{i + 1}.
                </span>
                {change}
              </li>
            ))}
          </ul>

          {/* Visual Mockup Frame 3 */}
          <div className="border border-[#D8D0C6] rounded-xl p-6 bg-[#FDFAF7]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="rounded-xl overflow-hidden border border-[#ECE5DE] bg-[#FFFFFF]">
                <img
                  src="/src/assets/images/mami_chupetero_studio_1796171915819.jpg"
                  alt="Vista previa en ficha Chupetero Sweet"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[#574F4B] mb-1">
                    4,8 ★ · 5.136 opiniones en Revi · Hecho en España
                  </p>
                  <h4 className="font-display text-2xl font-semibold text-[#2E2825] mb-1">
                    Chupetero Sweet con nombre
                  </h4>
                  <p className="font-mono-tabular text-lg font-semibold text-[#2E2825]">
                    15,95 € <span className="text-xs font-normal text-[#665E5A]">IVA incluido</span>
                  </p>
                </div>

                {/* Name input + Live strip preview */}
                <div className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#2E2825]">Nombre del bebé *</span>
                    <span className="font-mono-tabular text-[#2D5A4C]">16,8 cm / 22 cm máx.</span>
                  </div>
                  <div className="px-3 py-2 rounded-lg border border-[#AD3E63] bg-[#FDFAF7] text-sm font-medium text-[#2E2825]">
                    LUCAS
                  </div>
                  {/* Live letter preview */}
                  <div className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#FBF9F6] rounded-lg border border-[#ECE5DE]">
                    <span className="w-6 h-6 rounded-full bg-[#9AC6B8] border border-black/10" />
                    <span className="w-4 h-4 rounded-full bg-[#CBE3DA] border border-black/10" />
                    {['L', 'U', 'C', 'A', 'S'].map((l) => (
                      <span
                        key={l}
                        className="w-6 h-6 rounded border border-[#D5CCC2] bg-[#FFFFFF] flex items-center justify-center text-[11px] font-bold text-[#2E2825]"
                      >
                        {l}
                      </span>
                    ))}
                    <span className="w-4 h-4 rounded-full bg-[#7EAFA0] border border-black/10" />
                  </div>
                  <p className="text-[11px] text-[#574F4B]">
                    Sin tildes ni símbolos (Ñ sí). Vista orientativa en tiempo real según largo EN 12586.
                  </p>
                </div>

                {/* Visible Trust Block outside accordions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#2E2825]">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE]">
                    <ShieldCheck className="w-4 h-4 text-[#2D5A4C] shrink-0" aria-hidden="true" />
                    <span>Norma EN 12586 · Sin BPA</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE]">
                    <Truck className="w-4 h-4 text-[#2D5A4C] shrink-0" aria-hidden="true" />
                    <span>Taller 2 días + Envío 48 h</span>
                  </div>
                </div>

                <div className="w-full py-3 rounded-full bg-[#AD3E63] text-white text-center text-sm font-semibold">
                  Añadir al carrito · 15,95 €
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* SECTION 04 & 05: CART DRAWER WITH UPSELL + GIFT PACK BUILDER */}
        <article
          id={SECTION_BLUEPRINTS[3].captureId}
          className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8"
        >
          <div className="mb-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A8385D] mb-1">
              {SECTION_BLUEPRINTS[3].stepNumber} · {SECTION_BLUEPRINTS[3].targetScoreImpact}
            </p>
            <h3 className="text-xl font-semibold text-[#231F1E]">
              {SECTION_BLUEPRINTS[3].title}
            </h3>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#574F4B] leading-relaxed mb-6 pb-6 border-b border-[#ECE7E0]">
            {SECTION_BLUEPRINTS[3].whatChanges.map((change, i) => (
              <li key={i} className="bg-[#FBF9F6] border border-[#ECE7E0] rounded-lg p-3.5">
                <span className="font-mono-tabular font-semibold text-[#231F1E] mr-1.5">
                  0{i + 1}.
                </span>
                {change}
              </li>
            ))}
          </ul>

          {/* Visual Mockup Frame 4: Cart Drawer + Canastilla Builder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Optimized Cart Drawer */}
            <div className="border border-[#D8D0C6] rounded-xl p-5 bg-[#FDFAF7] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ECE5DE]">
                  <span className="font-display text-lg font-semibold text-[#2E2825]">
                    Tu carrito (1)
                  </span>
                  <span className="text-xs text-[#665E5A]">CSS externo limpio</span>
                </div>

                {/* Progress bar */}
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE] mb-4">
                  <p className="text-xs font-semibold text-[#2E2825] mb-1.5">
                    ¡Te faltan 23,05 € para el envío gratis!
                  </p>
                  <div className="w-full h-2 bg-[#EFEAE3] rounded-full overflow-hidden">
                    <div className="h-full bg-[#AD3E63] w-[41%]" />
                  </div>
                </div>

                {/* Current item */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE] mb-4">
                  <div>
                    <p className="text-xs font-semibold text-[#2E2825]">
                      Chupetero Sweet · Mint
                    </p>
                    <p className="text-[11px] text-[#665E5A]">Nombre: LUCAS</p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#2E2825]">
                    15,95 €
                  </span>
                </div>

                {/* 1-Click Upsells inside Drawer */}
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#665E5A] mb-2">
                  Completa tu envío gratis en 1 clic
                </p>
                <div className="space-y-2 mb-5">
                  {[
                    { name: 'Mordedor silicona Mapache', price: '12,95 €' },
                    { name: 'Body algodón orgánico a juego', price: '15,95 €' },
                  ].map((up) => (
                    <div
                      key={up.name}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#2E2825] truncate">{up.name}</p>
                        <p className="font-mono-tabular text-[11px] text-[#665E5A]">{up.price}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#2E2825] text-white text-[11px] font-medium shrink-0">
                        <Plus className="w-3 h-3" aria-hidden="true" />
                        Añadir
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#ECE5DE]">
                <div className="flex justify-between text-sm font-semibold text-[#2E2825] mb-3">
                  <span>Subtotal</span>
                  <span className="font-mono-tabular">15,95 €</span>
                </div>
                <div className="w-full py-2.5 rounded-full bg-[#AD3E63] text-white text-center text-xs font-semibold">
                  Finalizar pedido
                </div>
              </div>
            </div>

            {/* Right: Unified Gift Box Builder */}
            <div className="border border-[#D8D0C6] rounded-xl p-5 bg-[#FDFAF7] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ECE5DE]">
                  <span className="font-display text-lg font-semibold text-[#2E2825]">
                    Constructor Canastilla Regalo
                  </span>
                  <span className="text-xs font-semibold text-[#2D5A4C]">Envío gratis incluido</span>
                </div>

                <div className="flex gap-4 mb-4">
                  <img
                    src="/src/assets/images/mami_gift_pack_1796171917931.jpg"
                    alt="Canastilla Regalo mamimemima"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-lg object-cover border border-[#ECE5DE] shrink-0"
                  />
                  <div className="text-xs text-[#4A413E] leading-relaxed">
                    <p className="font-semibold text-[#2E2825] mb-1">
                      Un solo nombre para los 3 artículos
                    </p>
                    <p>
                      Incluye Chupetero de silicona + Body orgánico personalizado + Sonajero mordedor en caja regalo kraft.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-5">
                  <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE]">
                    <p className="text-[11px] font-semibold text-[#665E5A] mb-1">
                      1. Nombre único del bebé
                    </p>
                    <p className="text-sm font-medium text-[#2E2825]">LUCAS</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#ECE5DE]">
                    <p className="text-[11px] font-semibold text-[#665E5A] mb-1">
                      2. Talla Body y Paleta coordinada
                    </p>
                    <p className="text-xs text-[#2E2825]">3-6 meses · Colección Sweet Mint</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#ECE5DE]">
                <div className="flex justify-between text-sm font-semibold text-[#2E2825] mb-3">
                  <span>Pack completo (ahorras envío)</span>
                  <span className="font-mono-tabular">41,90 €</span>
                </div>
                <div className="w-full py-2.5 rounded-full bg-[#2D5A4C] text-white text-center text-xs font-semibold">
                  Añadir Canastilla con envío gratis
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* COMPLETE MASTER PROMPT BOX */}
      <div className="bg-[#FFFFFF] border border-[#A8385D] rounded-xl p-6 lg:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#ECE7E0]">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A8385D] mb-1">
              Instrucción maestra lista para ejecutar
            </p>
            <h3 className="text-2xl font-semibold text-[#231F1E]">
              Prompt de ciclo completo para la IA (Objetivo: 9,5–10/10)
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#D5CCC2] bg-[#FFFFFF] text-[#231F1E] hover:bg-[#F3EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedPrompt ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2D5A4C]" aria-hidden="true" />
                  <span>¡Instrucción copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copiar instrucción</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadPrompt}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#A8385D] text-white hover:bg-[#8E2D4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Descargar .txt</span>
            </button>
          </div>
        </div>

        <pre className="text-xs font-mono-tabular text-[#231F1E] whitespace-pre-wrap leading-relaxed bg-[#FBF9F6] border border-[#E5DFD7] rounded-xl p-5 max-h-[460px] overflow-y-auto">
          {MASTER_CYCLE_PROMPT}
        </pre>
      </div>
    </section>
  );
};
