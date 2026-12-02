import React from 'react';
import { SITE_ORDER, SITE_PROFILES, UX_DIMENSIONS } from '../data/auditData';
import { calculateMamiScoreDelta, calculateSiteWeightedScore } from '../utils/auditLogic';

export const BenchmarkMatrix: React.FC = () => {
  const mamiDelta = calculateMamiScoreDelta();
  const siteScores = SITE_ORDER.map((id) => ({
    id,
    name: SITE_PROFILES[id].name,
    role: SITE_PROFILES[id].role,
    platform: SITE_PROFILES[id].platform,
    freeShipping: SITE_PROFILES[id].freeShippingRule,
    score: calculateSiteWeightedScore(id),
  }));

  return (
    <section id="benchmark" className="scroll-mt-20 py-14 border-t border-[#E5DFD7]">
      <div className="mb-10">
        <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-2">
          01 · Comparativa cuantitativa de experiencia de usuario
        </p>
        <h2 className="text-3xl font-semibold text-[#231F1E] mb-3">
          Puntuación UX y Conversión frente a referentes
        </h2>
        <p className="text-base text-[#574F4B] max-w-2xl leading-relaxed">
          Evaluación ponderada sobre 10 basada en la inspección directa de arquitectura, jerarquía visual, fricción de personalización, confianza y palancas de ticket medio en las cuatro tiendas.
        </p>
      </div>

      {/* 4-column overall score summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {siteScores.map((site) => {
          const isMami = site.id === 'mamimemima';
          return (
            <div
              key={site.id}
              className={`p-5 rounded-xl border transition-colors ${
                isMami
                  ? 'bg-[#FFFFFF] border-[#A8385D]'
                  : 'bg-[#FFFFFF] border-[#E5DFD7]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <span className="font-display text-lg font-semibold text-[#231F1E]">
                  {site.name}
                </span>
                <div className="flex items-baseline gap-1.5">
                  {isMami && (
                    <span className="font-mono-tabular text-xs font-medium text-[#2D5A4C]">
                      +{mamiDelta.toFixed(1)}
                    </span>
                  )}
                  <span
                    className={`font-mono-tabular text-2xl font-semibold ${
                      isMami ? 'text-[#A8385D]' : 'text-[#231F1E]'
                    }`}
                  >
                    {site.score.toFixed(1)}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#665E5A] mb-3">
                {site.platform} · {site.freeShipping}
              </p>
              <div className="w-full h-1.5 bg-[#EFEAE3] rounded-full overflow-hidden mb-3">
                <div
                  className={`h-full rounded-full ${
                    isMami ? 'bg-[#A8385D]' : 'bg-[#2D5A4C]'
                  }`}
                  style={{ width: `${site.score * 10}%` }}
                />
              </div>
              <p className="text-xs text-[#574F4B] leading-relaxed">{site.role}</p>
            </div>
          );
        })}
      </div>

      {/* Detailed 6-dimension matrix */}
      <div className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#E5DFD7] bg-[#F7F3EE]">
                <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#574F4B]">
                  Dimensión UX / CRO
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#574F4B] text-right">
                  Peso
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#A8385D] text-right">
                  mamimemima (V2)
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#231F1E] text-right">
                  Babynetic
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#231F1E] text-right">
                  Oli & Carol
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#231F1E] text-right">
                  Be Mummy
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7E0]">
              {UX_DIMENSIONS.map((dim) => {
                const delta = Math.round((dim.scores.mamimemima - dim.previousMamiScore) * 10) / 10;
                return (
                  <tr key={dim.id} className="hover:bg-[#FBF9F6] transition-colors align-top">
                    <td className="py-4 px-5 max-w-md">
                      <div className="font-medium text-sm text-[#231F1E] mb-1">
                        {dim.label}
                      </div>
                      <p className="text-xs text-[#665E5A] leading-relaxed">
                        {dim.benchmarkNote}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-right font-mono-tabular text-xs text-[#665E5A]">
                      {Math.round(dim.weight * 100)}%
                    </td>
                    <td className="py-4 px-4 text-right font-mono-tabular text-sm font-semibold text-[#A8385D]">
                      <span>{dim.scores.mamimemima.toFixed(1)}</span>
                      {delta > 0 && (
                        <span className="block text-[11px] font-normal text-[#2D5A4C]">
                          +{delta.toFixed(1)} vs V1
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right font-mono-tabular text-sm text-[#231F1E]">
                      {dim.scores.babynetic.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right font-mono-tabular text-sm text-[#231F1E]">
                      {dim.scores.oliandcarol.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right font-mono-tabular text-sm text-[#231F1E]">
                      {dim.scores.bemummy.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
