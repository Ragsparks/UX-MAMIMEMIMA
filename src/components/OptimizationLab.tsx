import React, { useState } from 'react';
import { Plus, Minus, ShieldCheck, Truck, Star, CheckCircle2, AlertCircle } from 'lucide-react';
import { calculateShippingProgress, validatePacifierName } from '../utils/auditLogic';

type PacifierPalette = 'Mint' | 'Pink' | 'Blue';

const PALETTE_SWATCHES: Record<
  PacifierPalette,
  { label: string; clipHex: string; beadA: string; beadB: string; tintBg: string }
> = {
  Pink: {
    label: 'Sweet Pink',
    clipHex: '#E9B5C2',
    beadA: '#F5D8DF',
    beadB: '#D4A5B2',
    tintBg: '#FDF3F5',
  },
  Mint: {
    label: 'Sweet Mint',
    clipHex: '#9AC6B8',
    beadA: '#CBE3DA',
    beadB: '#7EAFA0',
    tintBg: '#F2F8F6',
  },
  Blue: {
    label: 'Sweet Blue',
    clipHex: '#9EBCD9',
    beadA: '#CFE0F0',
    beadB: '#7FA3C7',
    tintBg: '#F2F6FA',
  },
};

const UPSELL_CATALOG = [
  {
    id: 'chupetero',
    name: 'Chupetero personalizado Sweet',
    price: 15.95,
    note: 'Con nombre · EN 12586',
  },
  {
    id: 'body',
    name: 'Body algodón orgánico con nombre',
    price: 15.95,
    note: 'Talla 1-12 meses',
  },
  {
    id: 'mordedor',
    name: 'Mordedor silicona Mapache',
    price: 12.95,
    note: 'Sin BPA · Antibacteriano',
  },
  {
    id: 'pack',
    name: 'Pack Regalo Recién Nacido (Body + Sonajero)',
    price: 24.9,
    note: 'Incluye caja regalo kraft',
  },
];

export const OptimizationLab: React.FC = () => {
  // Prototype 1: Hero Before / After toggle
  const [heroMode, setHeroMode] = useState<'after' | 'before'>('after');

  // Prototype 2: Product Card Before / After + live color swatch
  const [cardMode, setCardMode] = useState<'after' | 'before'>('after');
  const [cardPalette, setCardPalette] = useState<PacifierPalette>('Mint');

  // Prototype 3: Live PDP Name & Safety Configurator
  const [babyName, setBabyName] = useState('LUCAS');
  const [configPalette, setConfigPalette] = useState<PacifierPalette>('Mint');
  const [showStickyPreview, setShowStickyPreview] = useState(true);
  const nameValidation = validatePacifierName(babyName);

  // Prototype 4: Free-Shipping Cart & AOV Simulator
  const [cartQty, setCartQty] = useState<Record<string, number>>({
    chupetero: 1,
    body: 0,
    mordedor: 0,
    pack: 0,
  });

  const subtotal = UPSELL_CATALOG.reduce(
    (sum, item) => sum + item.price * (cartQty[item.id] || 0),
    0
  );
  const shipping = calculateShippingProgress(subtotal);

  const updateCartItem = (id: string, delta: number) => {
    setCartQty((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  return (
    <section id="optimizaciones" className="scroll-mt-20 py-14 border-t border-[#E5DFD7]">
      <div className="mb-10">
        <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-2">
          03 · Propuestas de interfaz optimizadas (Antes vs. Después)
        </p>
        <h2 className="text-3xl font-semibold text-[#231F1E] mb-3">
          Laboratorio interactivo de conversión para mamimemima.com
        </h2>
        <p className="text-base text-[#574F4B] max-w-2xl leading-relaxed">
          Cuatro rediseños funcionales listos para aplicar en tu tienda Shopify, combinando la cercanía artesanal de mamimemima con las mejores prácticas de Babynetic y Oli & Carol.
        </p>
      </div>

      <div className="space-y-12">
        {/* PROTOTYPE 1: HEADER & HERO */}
        <div className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-semibold text-[#231F1E] mb-1">
                Propuesta A · Siguiente paso en Cabecera y Hero (sobre tu V2 actual)
              </h3>
              <p className="text-sm text-[#574F4B]">
                Ya corregiste el H1 y subiste las 5.136 reseñas al Hero. El siguiente salto es eliminar el marquee recortado, compactar la cabecera de 106 px a 72 px y dirigir el CTA secundario a Packs Regalo.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 p-1 bg-[#EFEAE3] rounded-lg shrink-0 self-start">
              <button
                type="button"
                onClick={() => setHeroMode('before')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  heroMode === 'before'
                    ? 'bg-[#FFFFFF] text-[#231F1E] shadow-xs'
                    : 'text-[#665E5A] hover:text-[#231F1E]'
                }`}
              >
                Tu web actual (V2)
              </button>
              <button
                type="button"
                onClick={() => setHeroMode('after')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  heroMode === 'after'
                    ? 'bg-[#FFFFFF] text-[#A8385D] shadow-xs'
                    : 'text-[#665E5A] hover:text-[#231F1E]'
                }`}
              >
                Propuesta V3 optimizada
              </button>
            </div>
          </div>

          {/* Interactive Hero Preview Frame */}
          <div className="border border-[#DFD7CC] rounded-xl overflow-hidden bg-[#FDFAF7]">
            {/* Top announcement bar */}
            {heroMode === 'before' ? (
              <div className="bg-[#F9DDE3] px-4 py-1.5 text-xs text-[#2E2825] overflow-hidden whitespace-nowrap text-center">
                <span className="opacity-70">sde 2016 · Más de 10.000 chupeteros vendidos · </span>
                <span>Plazo de taller: 2 días laborables · Envío 4,95 € · Gratis desde 39 € · Hecho a mano en España · </span>
                <span className="underline">4,8 de 5 en 5.1</span>
              </div>
            ) : (
              <div className="bg-[#231F1E] text-[#FBF9F6] px-4 py-2 text-xs text-center">
                <span>Envío gratis desde 39 € · Plazo de taller: 2 días laborables · </span>
                <span className="font-semibold">4,8 ★ en 5.136 opiniones verificadas</span>
              </div>
            )}

            {/* Header */}
            {heroMode === 'before' ? (
              <div className="border-b border-[#ECE5DE] px-6 py-3 bg-[#FDFAF7]">
                <div className="flex items-center justify-between mb-2">
                  <span className="w-16" />
                  <span className="font-display text-lg font-bold text-[#61B2B4]">
                    mamimemima
                  </span>
                  <span className="text-xs text-[#665E5A]">Buscar · Cuenta · Carrito</span>
                </div>
                <div className="flex items-center justify-center gap-5 text-xs text-[#4D4542]">
                  <span>Chupeteros</span>
                  <span>Sonajeros</span>
                  <span>Collares</span>
                  <span>Bodies</span>
                  <span>Regalos</span>
                  <span>Diseña el tuyo</span>
                </div>
              </div>
            ) : (
              <div className="border-b border-[#ECE5DE] px-6 h-16 flex items-center justify-between gap-6 bg-[#FFFFFF]">
                <span className="font-display text-lg font-bold text-[#231F1E] whitespace-nowrap">
                  mamimemima
                </span>
                <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-[#574F4B]">
                  <span>Chupeteros</span>
                  <span>Bodies</span>
                  <span>Packs Regalo</span>
                  <span>Sonajeros</span>
                  <span className="text-[#A8385D] font-semibold">Diseña el tuyo</span>
                </div>
                <span className="text-xs font-medium text-[#231F1E] whitespace-nowrap">
                  Carrito (0) · 39 € envío gratis
                </span>
              </div>
            )}

            {/* Hero split */}
            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
              <div
                className={`p-8 lg:p-10 flex flex-col justify-center ${
                  heroMode === 'before' ? 'bg-[#FADCE3]' : 'bg-[#F8ECEF]'
                }`}
              >
                <p className="text-xs uppercase tracking-widest text-[#8C3752] mb-3">
                  {heroMode === 'before'
                    ? 'HECHOS A MANO EN ESPAÑA'
                    : 'HECHOS A MANO EN ESPAÑA · NORMA EN 12586'}
                </p>
                <h4 className="font-display text-3xl lg:text-4xl font-semibold text-[#231F1E] leading-tight mb-3">
                  {heroMode === 'before'
                    ? 'Pequeños detalles con su nombre'
                    : 'Chupeteros y bodies únicos con su nombre'}
                </h4>
                <p className="text-sm text-[#4A413E] mb-5 leading-relaxed max-w-md">
                  {heroMode === 'before'
                    ? 'Chupeteros, bodies y mordedores personalizados para los primeros meses.'
                    : 'Silicona alimentaria libre de BPA y algodón orgánico personalizados a mano en 2 días laborables.'}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#231F1E] font-medium mb-6">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-[#A8385D] fill-[#A8385D]" aria-hidden="true" />
                    4,8 de 5 · 5.136 opiniones de familias en Revi
                  </span>
                  {heroMode === 'after' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>+10.000 vendidos desde 2016</span>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <span className="px-5 py-2.5 rounded-full bg-[#A8385D] text-white text-xs font-semibold">
                    {heroMode === 'before' ? 'Descubrir chupeteros' : 'Diseñar mi chupetero'}
                  </span>
                  <span className="text-xs font-medium text-[#231F1E] underline underline-offset-4">
                    {heroMode === 'before' ? 'Ver bodies' : 'Ver Packs Regalo (Envío gratis)'}
                  </span>
                </div>
              </div>

              <div className="relative min-h-[260px] bg-[#EFEAE3]">
                <img
                  src="/src/assets/images/mami_hero_baby_1796171915726.jpg"
                  alt="Bebé sosteniendo chupetero personalizado de silicona y madera"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* PROTOTYPE 2 & 3 SIDE BY SIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* PROTOTYPE 2: PRODUCT CARD (5 cols) */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#231F1E] mb-1">
                  Propuesta B · Tarjeta con valoración y CTA directo
                </h3>
                <p className="text-xs text-[#574F4B] leading-relaxed">
                  Ya añadiste las bolitas de color clicables (mm-card-colors__dot). Añade ahora la estrella 4,8 ★ y un botón directo «Personalizar →».
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#EFEAE3] rounded-lg mb-5">
              <button
                type="button"
                onClick={() => setCardMode('before')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cardMode === 'before'
                    ? 'bg-[#FFFFFF] text-[#231F1E] shadow-xs'
                    : 'text-[#665E5A] hover:text-[#231F1E]'
                }`}
              >
                Tu tarjeta actual (V2)
              </button>
              <button
                type="button"
                onClick={() => setCardMode('after')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cardMode === 'after'
                    ? 'bg-[#FFFFFF] text-[#A8385D] shadow-xs'
                    : 'text-[#665E5A] hover:text-[#231F1E]'
                }`}
              >
                Propuesta V3 optimizada
              </button>
            </div>

            <div className="border border-[#E5DFD7] rounded-xl overflow-hidden bg-[#FDFAF7]">
              <div
                className="relative aspect-square overflow-hidden transition-colors"
                style={{
                  backgroundColor:
                    cardMode === 'after' ? PALETTE_SWATCHES[cardPalette].tintBg : '#F5F2EE',
                }}
              >
                <img
                  src="/src/assets/images/mami_chupetero_studio_1796171915819.jpg"
                  alt="Chupetero personalizado Sweet de silicona"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {cardMode === 'after' && (
                  <div
                    className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-medium text-[#231F1E] bg-[#FFFFFF]/90 border border-[#E5DFD7]"
                  >
                    Tono seleccionado: {PALETTE_SWATCHES[cardPalette].label}
                  </div>
                )}
              </div>

              <div className="p-4">
                {cardMode === 'before' ? (
                  <div>
                    <h4 className="font-display text-base font-medium text-[#231F1E] mb-1">
                      Chupetero Sweet
                    </h4>
                    <p className="text-xs text-[#665E5A] mb-2">Con su nombre</p>
                    <p className="text-xs text-[#665E5A] mb-3">Pink · Mint · Blue</p>
                    <p className="font-mono-tabular text-sm font-medium text-[#231F1E]">
                      15,95 €
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#574F4B] mb-1.5">
                      <span>4,8 ★ (Revi) · EN 12586</span>
                      <span className="font-mono-tabular font-semibold text-[#231F1E] text-sm">
                        15,95 €
                      </span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-[#231F1E] mb-2">
                      Chupetero Sweet con nombre
                    </h4>

                    {/* Interactive Swatches */}
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="text-xs text-[#665E5A]">Color:</span>
                      {(['Pink', 'Mint', 'Blue'] as PacifierPalette[]).map((p) => {
                        const active = cardPalette === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setCardPalette(p)}
                            aria-label={`Elegir color ${p}`}
                            className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                              active
                                ? 'border-[#231F1E] scale-110 ring-2 ring-[#A8385D]/30'
                                : 'border-[#D5CCC2]'
                            }`}
                            style={{ backgroundColor: PALETTE_SWATCHES[p].clipHex }}
                          />
                        );
                      })}
                      <span className="text-xs font-medium text-[#231F1E]">
                        {cardPalette}
                      </span>
                    </div>

                    <a
                      href="#configurador-demo"
                      className="block w-full text-center py-2 px-4 rounded-lg bg-[#231F1E] text-white text-xs font-medium hover:bg-[#3A3432] transition-colors"
                    >
                      Personalizar con su nombre →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PROTOTYPE 3: LIVE NAME PREVIEW & EN 12586 METER (7 cols) */}
          <div
            id="configurador-demo"
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="text-lg font-semibold text-[#231F1E] mb-1">
                  Propuesta C · Configurador y Ficha con vista previa en vivo
                </h3>
                <p className="text-xs text-[#574F4B] leading-relaxed">
                  Muestra el nombre del bebé en tiempo real sobre las cuentas (también en modelos fijos), fija el visor al hacer scroll y valida la norma EN 12586 (22 cm máx.).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowStickyPreview((s) => !s)}
                aria-pressed={showStickyPreview}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D8D0C6] text-[#231F1E] hover:bg-[#F7F3EE] whitespace-nowrap shrink-0 cursor-pointer self-start"
              >
                {showStickyPreview ? 'Visor fijado: Activo' : 'Visor fijado: Desactivado'}
              </button>
            </div>

            {/* Live Pacifier Bead Visualizer */}
            <div
              className={`rounded-xl border border-[#E5DFD7] p-5 mb-5 transition-colors ${
                showStickyPreview ? 'bg-[#FBF9F6]' : 'bg-[#F7F3EE]'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#665E5A] mb-4">
                <span>Vista previa en tiempo real · {PALETTE_SWATCHES[configPalette].label}</span>
                <span className="font-mono-tabular font-medium text-[#231F1E]">
                  {nameValidation.estimatedLengthCm.toFixed(1)} cm / 22,0 cm
                </span>
              </div>

              {/* SVG/CSS realistic bead sequence */}
              <div className="flex items-center justify-center flex-wrap gap-1.5 py-4 px-3 bg-[#FFFFFF] rounded-lg border border-[#EAE3DA]">
                {/* Clip */}
                <div
                  className="w-11 h-11 rounded-full border border-black/10 flex items-center justify-center shadow-xs shrink-0"
                  style={{ backgroundColor: PALETTE_SWATCHES[configPalette].clipHex }}
                  title="Pinza de silicona"
                >
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                  </div>
                </div>

                {/* Starting spacer beads */}
                <span
                  className="w-6 h-6 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: PALETTE_SWATCHES[configPalette].beadA }}
                />
                <span
                  className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: PALETTE_SWATCHES[configPalette].beadB }}
                />

                {/* Letter cubes */}
                {(nameValidation.cleaned ? nameValidation.cleaned.split('') : ['L', 'U', 'C', 'A', 'S']).map(
                  (char, i) => (
                    <span
                      key={`${char}-${i}`}
                      className={`w-7 h-7 rounded-md border flex items-center justify-center font-sans text-xs font-bold shadow-xs shrink-0 ${
                        nameValidation.cleaned
                          ? 'bg-[#FFFFFF] border-[#D5CCC2] text-[#231F1E]'
                          : 'bg-[#F5F2EE] border-dashed border-[#C7BDB2] text-[#9B918C]'
                      }`}
                    >
                      {char}
                    </span>
                  )
                )}

                {/* Ending bead + loop */}
                <span
                  className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: PALETTE_SWATCHES[configPalette].beadB }}
                />
                <div className="w-9 h-4 rounded-full border-2 border-[#D8D0C6] shrink-0" title="Cordón para chupete" />
              </div>

              {/* Safety length bar */}
              <div className="mt-3">
                <div className="w-full h-1.5 bg-[#EAE3DA] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-200 ${
                      nameValidation.exceedsMaxLength ? 'bg-[#A8385D]' : 'bg-[#2D5A4C]'
                    }`}
                    style={{
                      width: `${Math.min(100, Math.round((nameValidation.estimatedLengthCm / 22) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="demo-baby-name"
                  className="block text-xs font-semibold text-[#231F1E] mb-1.5"
                >
                  Nombre del bebé (prueba escribir MARÍA o un nombre largo)
                </label>
                <input
                  id="demo-baby-name"
                  type="text"
                  value={babyName}
                  onChange={(e) => setBabyName(e.target.value)}
                  placeholder="Ej.: LUCAS"
                  maxLength={15}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5CCC2] bg-[#FFFFFF] text-[#231F1E] focus:outline-2 focus:outline-[#A8385D]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#231F1E] mb-1.5">
                  Combinación de silicona
                </span>
                <div className="flex items-center gap-2">
                  {(['Mint', 'Pink', 'Blue'] as PacifierPalette[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setConfigPalette(p)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        configPalette === p
                          ? 'border-[#231F1E] bg-[#231F1E] text-white'
                          : 'border-[#D5CCC2] bg-[#FFFFFF] text-[#231F1E] hover:bg-[#F7F3EE]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live validation feedback */}
            <div
              role="status"
              className={`flex items-start gap-2 p-3 rounded-lg border text-xs mb-4 ${
                nameValidation.isValid
                  ? 'bg-[#F2F7F5] border-[#C9DED6] text-[#2D5A4C]'
                  : 'bg-[#FDF3F5] border-[#E8C5D0] text-[#8E2D4D]'
              }`}
            >
              {nameValidation.isValid ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span>{nameValidation.message}</span>
            </div>

            {/* Visible Trust Strip above Add to Cart (currently hidden in accordions) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#ECE7E0] text-xs text-[#574F4B]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2D5A4C]" aria-hidden="true" />
                Norma EN 12586 · Silicona sin BPA
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#2D5A4C]" aria-hidden="true" />
                Taller 2 días + Mensajería 48 h
              </span>
            </div>
          </div>
        </div>

        {/* PROTOTYPE 4: CART & FREE SHIPPING PROGRESS BAR */}
        <div className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-[#231F1E] mb-1">
              Propuesta D · Barra dinámica de envío gratis (39 €) y Pack Regalo en carrito
            </h3>
            <p className="text-sm text-[#574F4B]">
              Inspirado en la barra en vivo de Oli & Carol y los sets de Babynetic: convierte carritos de 15,95 € en pedidos superiores a 39 € sin fricción.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Quick Add Products & Gift Pack */}
            <div className="lg:col-span-7 space-y-3">
              {UPSELL_CATALOG.map((item) => {
                const qty = cartQty[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl border border-[#E5DFD7] bg-[#FBF9F6]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {item.id === 'pack' && (
                        <img
                          src="/src/assets/images/mami_gift_pack_1796171917931.jpg"
                          alt="Pack Regalo Recién Nacido"
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover shrink-0 border border-[#E5DFD7]"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#231F1E] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#665E5A]">
                          {item.note} ·{' '}
                          <span className="font-mono-tabular font-semibold text-[#231F1E]">
                            {item.price.toFixed(2).replace('.', ',')} €
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCartItem(item.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Quitar ${item.name}`}
                        className="w-8 h-8 rounded-lg border border-[#D5CCC2] bg-[#FFFFFF] flex items-center justify-center text-[#231F1E] disabled:opacity-35 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="font-mono-tabular text-sm font-medium w-6 text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartItem(item.id, 1)}
                        aria-label={`Añadir ${item.name}`}
                        className="w-8 h-8 rounded-lg border border-[#231F1E] bg-[#231F1E] flex items-center justify-center text-white hover:bg-[#3A3432] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Live Slide-Cart Preview */}
            <div className="lg:col-span-5 border border-[#D8D0C6] rounded-xl p-5 bg-[#FDFAF7]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#665E5A] mb-3">
                Simulador de Drawer Carrito
              </p>

              {/* Dynamic Free Shipping Progress Bar */}
              <div
                className={`p-3.5 rounded-lg border mb-5 ${
                  shipping.unlocked
                    ? 'bg-[#F2F7F5] border-[#C9DED6] text-[#2D5A4C]'
                    : 'bg-[#FFFFFF] border-[#E5DFD7] text-[#231F1E]'
                }`}
              >
                <p className="text-xs font-semibold mb-2">
                  {shipping.unlocked
                    ? '¡Envío gratis desbloqueado! Ahorras 4,95 €'
                    : `Te faltan ${shipping.remaining.toFixed(2).replace('.', ',')} € para envío gratis (desde 39 €)`}
                </p>
                <div className="w-full h-2 bg-[#EAE3DA] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-200 ${
                      shipping.unlocked ? 'bg-[#2D5A4C]' : 'bg-[#A8385D]'
                    }`}
                    style={{ width: `${shipping.percent}%` }}
                  />
                </div>
              </div>

              <dl className="space-y-2.5 text-sm border-b border-[#E5DFD7] pb-4 mb-4">
                <div className="flex justify-between">
                  <dt className="text-[#574F4B]">Subtotal productos</dt>
                  <dd className="font-mono-tabular font-medium text-[#231F1E]">
                    {shipping.subtotal.toFixed(2).replace('.', ',')} €
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#574F4B]">Envío mensajería 48 h</dt>
                  <dd
                    className={`font-mono-tabular font-medium ${
                      shipping.unlocked ? 'text-[#2D5A4C]' : 'text-[#231F1E]'
                    }`}
                  >
                    {shipping.subtotal === 0
                      ? '0,00 €'
                      : shipping.unlocked
                      ? 'Gratis (0,00 €)'
                      : `${shipping.shippingFee.toFixed(2).replace('.', ',')} €`}
                  </dd>
                </div>
              </dl>

              <div className="flex items-baseline justify-between mb-4">
                <span className="font-medium text-[#231F1E]">Total estimado</span>
                <span className="font-mono-tabular text-xl font-semibold text-[#231F1E]">
                  {shipping.totalWithShipping.toFixed(2).replace('.', ',')} €
                </span>
              </div>

              <p className="text-xs text-[#665E5A]">
                {shipping.unlocked
                  ? 'Con este carrito el cliente supera los 39 € y mejora el margen neto frente al envío individual.'
                  : 'Añade un Body o el Pack Regalo para comprobar cómo el incentivo visual supera el umbral de 39 €.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
