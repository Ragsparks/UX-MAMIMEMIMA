import React, { useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { BenchmarkMatrix } from './components/BenchmarkMatrix';
import { SiteDeepDive } from './components/SiteDeepDive';
import { OptimizationLab } from './components/OptimizationLab';
import { RoadmapSection } from './components/RoadmapSection';
import { MasterBlueprintSection } from './components/MasterBlueprintSection';
import { ExportModal } from './components/ExportModal';
import { calculateMamiScoreDelta, calculateSiteWeightedScore } from './utils/auditLogic';
import { CRO_ROADMAP, MAMI_PREVIOUS_SCORE } from './data/auditData';

const STORAGE_KEY = 'mamimemima_cro_completed_v2';

export default function App() {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [exportOpen, setExportOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const mamiScore = calculateSiteWeightedScore('mamimemima');
  const mamiDelta = calculateMamiScoreDelta();
  const babyScore = calculateSiteWeightedScore('babynetic');
  const oliScore = calculateSiteWeightedScore('oliandcarol');
  const gapToLeader = Math.round((babyScore - mamiScore) * 10) / 10;
  const liveDoneCount = CRO_ROADMAP.filter((r) => r.implementedOnLive).length;

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#231F1E]">
      <TopBar onOpenExport={() => setExportOpen(true)} />

      <main className="max-w-[1200px] mx-auto px-6">
        {/* Executive Hero */}
        <section id="resumen" className="scroll-mt-20 py-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-3">
              Re-auditoría UX/UI Actualizada (V2) · Diciembre 2026
            </p>
            <h1 className="text-4xl lg:text-5xl font-semibold text-[#231F1E] leading-[1.12] tracking-tight mb-5">
              Nuevo diagnóstico UX y próximos pasos para mamimemima.com
            </h1>
            <p className="text-base lg:text-lg text-[#574F4B] leading-relaxed mb-8 max-w-2xl">
              Tras tus últimos cambios en vivo, mamimemima.com sube de {MAMI_PREVIOUS_SCORE.toFixed(1).replace('.', ',')} a {mamiScore.toFixed(1).replace('.', ',')}/10 y supera ya a Oli & Carol y Be Mummy. Hemos validado el nuevo H1, las reseñas Revi en Hero, los swatches y la barra de envío gratis (39 €), e identificado las {CRO_ROADMAP.length - liveDoneCount} palancas restantes para alcanzar el nivel de Babynetic.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#optimizaciones"
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#A8385D] rounded-lg hover:bg-[#8E2D4D] transition-colors whitespace-nowrap shrink-0"
              >
                Explorar propuestas V3
              </a>
              <a
                href="#plan-accion"
                className="px-5 py-2.5 text-sm font-medium text-[#231F1E] border border-[#D5CCC2] bg-[#FFFFFF] rounded-lg hover:bg-[#F3EFEA] transition-colors whitespace-nowrap shrink-0"
              >
                Ver avances y {CRO_ROADMAP.length - liveDoneCount} pendientes
              </a>
            </div>
          </div>

          {/* 4-column executive key findings strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-[#E5DFD7]">
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Índice UX actualizado</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#231F1E]">
                {mamiScore.toFixed(1)} <span className="text-sm font-normal text-[#2D5A4C]">(+{mamiDelta.toFixed(1).replace('.', ',')} vs V1)</span>
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                Ya supera a Oli & Carol ({oliScore.toFixed(1).replace('.', ',')}); a {gapToLeader.toFixed(1).replace('.', ',')} pts de Babynetic ({babyScore.toFixed(1)}).
              </p>
            </div>
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Mejoras ya en vivo</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#2D5A4C]">
                {liveDoneCount} bloques
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                H1 Hero, Revi en Hero, Swatches, Barra 39 € y visor sticky activos.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Mayor oportunidad AOV</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#A8385D]">
                Upsell en drawer
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                La barra de 39 € ya avisa, pero falta sugerir 1-clic dentro del carrito.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Siguiente victoria rápida</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#231F1E]">
                Marquee + Preview
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                Texto fijo arriba sin recortes y vista del nombre en Chupetero Sweet.
              </p>
            </div>
          </div>
        </section>

        <BenchmarkMatrix />
        <SiteDeepDive />
        <OptimizationLab />
        <RoadmapSection
          completedIds={completedIds}
          onToggleComplete={handleToggleComplete}
        />
        <MasterBlueprintSection />
      </main>

      <footer className="border-t border-[#E5DFD7] py-8 mt-8 bg-[#F7F3EE]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#665E5A]">
          <span>
            Auditoría UX/CRO elaborada para mamimemima.com · Referencias: babynetic.com, oliandcarol.com y bemummy.com
          </span>
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="text-[#A8385D] font-medium hover:underline cursor-pointer"
          >
            Descargar informe completo (.md)
          </button>
        </div>
      </footer>

      <ExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        completedIds={completedIds}
      />
    </div>
  );
}
