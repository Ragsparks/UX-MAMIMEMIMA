import React, { useState } from 'react';
import { CRO_ROADMAP, RoadmapHorizon } from '../data/auditData';
import { filterRoadmapItems } from '../utils/auditLogic';

interface RoadmapSectionProps {
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

const HORIZONS: (RoadmapHorizon | 'Todos')[] = [
  'Todos',
  'Implementado',
  'Quick Win (48h)',
  'Medio Plazo (1-2 sem)',
  'Estructural',
];

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({
  completedIds,
  onToggleComplete,
}) => {
  const [horizonFilter, setHorizonFilter] = useState<RoadmapHorizon | 'Todos'>('Todos');
  const filtered = filterRoadmapItems(CRO_ROADMAP, horizonFilter);
  const totalDone = CRO_ROADMAP.filter(
    (item) => item.implementedOnLive || completedIds.includes(item.id)
  ).length;

  return (
    <section id="plan-accion" className="scroll-mt-20 py-14 border-t border-[#E5DFD7]">
      <div className="mb-8 space-y-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-2">
            04 · Hoja de ruta priorizada por impacto en conversión
          </p>
          <h2 className="text-3xl font-semibold text-[#231F1E] mb-2">
            Avances verificados y próximos pasos para mamimemima.com
          </h2>
          <p className="text-base text-[#574F4B] max-w-2xl leading-relaxed">
            Las 3 primeras mejoras ya están activas en tu tienda tras tu actualización. Marca las 5 restantes conforme las apliques en Shopify.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE3] rounded-lg self-start">
            {HORIZONS.map((h) => {
              const active = horizonFilter === h;
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHorizonFilter(h)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#231F1E] shadow-xs'
                      : 'text-[#665E5A] hover:text-[#231F1E]'
                  }`}
                >
                  {h}
                </button>
              );
            })}
          </div>
          <span className="font-mono-tabular text-xs font-medium text-[#2D5A4C] whitespace-nowrap">
            {totalDone} de {CRO_ROADMAP.length} completadas
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((item, idx) => {
          const isLive = Boolean(item.implementedOnLive);
          const isDone = isLive || completedIds.includes(item.id);
          return (
            <article
              key={item.id}
              className={`p-5 lg:p-6 rounded-xl border transition-colors ${
                isDone
                  ? 'bg-[#F5F7F6] border-[#C9DED6]'
                  : 'bg-[#FFFFFF] border-[#E5DFD7]'
              }`}
            >
              <div className="flex items-start gap-4">
                <input
                  id={`check-${item.id}`}
                  type="checkbox"
                  checked={isDone}
                  disabled={isLive}
                  onChange={() => onToggleComplete(item.id)}
                  className="mt-1 w-4 h-4 accent-[#2D5A4C] rounded cursor-pointer disabled:cursor-default shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <label
                      htmlFor={`check-${item.id}`}
                      className={`font-display text-lg font-semibold ${
                        isLive ? 'cursor-default text-[#2D5A4C]' : 'cursor-pointer'
                      } ${
                        !isLive && isDone ? 'line-through text-[#665E5A]' : 'text-[#231F1E]'
                      }`}
                    >
                      0{idx + 1}. {item.title}
                    </label>
                    <span className="font-mono-tabular text-xs font-medium text-[#2D5A4C] sm:whitespace-nowrap">
                      {item.expectedLift}
                    </span>
                  </div>

                  {/* Unboxed metadata with typographic separators (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#665E5A] mb-3">
                    <span className={isLive ? 'font-semibold text-[#2D5A4C]' : ''}>
                      {isLive ? 'Verificado en vivo' : item.horizon}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>Impacto {item.impact}</span>
                    <span aria-hidden="true">·</span>
                    <span>Esfuerzo {item.effort}</span>
                    <span aria-hidden="true">·</span>
                    <span>Principio: {item.uxPrinciple}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                    <p className="text-[#574F4B]">
                      <strong className="text-[#231F1E]">Diagnóstico: </strong>
                      {item.problemObserved}
                    </p>
                    <p className="text-[#423B38]">
                      <strong className="text-[#A8385D]">
                        {isLive ? 'Estado en web: ' : 'Cambio recomendado: '}
                      </strong>
                      {item.proposedChange}{' '}
                      <span className="text-[#665E5A]">({item.inspiredBy})</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
