import React, { useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { BenchmarkMatrix } from './components/BenchmarkMatrix';
import { SiteDeepDive } from './components/SiteDeepDive';
import { OptimizationLab } from './components/OptimizationLab';
import { RoadmapSection } from './components/RoadmapSection';
import { ExportModal } from './components/ExportModal';
import { calculateSiteWeightedScore } from './utils/auditLogic';
import { CRO_ROADMAP } from './data/auditData';

const STORAGE_KEY = 'mamimemima_cro_completed_v1';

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
  const babyScore = calculateSiteWeightedScore('babynetic');

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#231F1E]">
      <TopBar onOpenExport={() => setExportOpen(true)} />

      <main className="max-w-[1200px] mx-auto px-6">
        {/* Executive Hero */}
        <section id="resumen" className="scroll-mt-20 py-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-3">
              Auditoría UX/UI y Optimización CRO · Diciembre 2026
            </p>
            <h1 className="text-4xl lg:text-5xl font-semibold text-[#231F1E] leading-[1.12] tracking-tight mb-5">
              Diagnóstico de experiencia de usuario y hoja de ruta para mamimemima.com
            </h1>
            <p className="text-base lg:text-lg text-[#574F4B] leading-relaxed mb-8 max-w-2xl">
              Evaluación directa de tu tienda frente a tres referentes del sector infantil y puericultura personalizada: Babynetic, Oli & Carol y Be Mummy. Reúne métricas observadas, fricciones críticas y prototipos interactivos listos para llevar a producción.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#optimizaciones"
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#A8385D] rounded-lg hover:bg-[#8E2D4D] transition-colors whitespace-nowrap shrink-0"
              >
                Explorar propuestas interactivas
              </a>
              <a
                href="#plan-accion"
                className="px-5 py-2.5 text-sm font-medium text-[#231F1E] border border-[#D5CCC2] bg-[#FFFFFF] rounded-lg hover:bg-[#F3EFEA] transition-colors whitespace-nowrap shrink-0"
              >
                Ver {CRO_ROADMAP.length} acciones CRO
              </a>
            </div>
          </div>

          {/* 4-column executive key findings strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-[#E5DFD7]">
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Índice UX actual vs. líder</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#231F1E]">
                {mamiScore.toFixed(1)} <span className="text-sm font-normal text-[#665E5A]">/ {babyScore.toFixed(1)} Babynetic</span>
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                Mayor brecha en AOV (5,4/10) y tarjetas de producto.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Activo de confianza infrautilizado</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#2D5A4C]">
                4,8★ · 5.136
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                Opiniones en Revi enterradas al pie de la Home y ausentes en tarjetas.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Brecha de envío gratis</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#A8385D]">
                15,95 € → 39 €
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                Sin barra dinámica ni constructor de packs para superar los 39 €.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#665E5A] mb-1">Victoria técnica inmediata</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#231F1E]">
                H1 + 72 px
              </p>
              <p className="text-xs text-[#574F4B] mt-1">
                Corregir H1 vacío en el logo y compactar la cabecera de 115 px.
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
