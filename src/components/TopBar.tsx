import React from 'react';
import { FileDown } from 'lucide-react';

interface TopBarProps {
  onOpenExport: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenExport }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F6]/95 backdrop-blur-sm border-b border-[#E5DFD7]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-8">
        <a
          href="#resumen"
          className="font-display text-[15px] sm:text-lg font-semibold tracking-tight text-[#231F1E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8385D]"
        >
          mamimemima · Auditoría UX
        </a>

        <nav
          aria-label="Navegación principal del reporte"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#665E5A]"
        >
          <a
            href="#resumen"
            className="hover:text-[#231F1E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Resumen
          </a>
          <a
            href="#benchmark"
            className="hover:text-[#231F1E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Benchmark
          </a>
          <a
            href="#optimizaciones"
            className="hover:text-[#231F1E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Optimizaciones
          </a>
          <a
            href="#plan-accion"
            className="hover:text-[#231F1E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Plan de acción
          </a>
          <a
            href="#prompt-v3"
            className="hover:text-[#231F1E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Guía V3 y Prompt
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenExport}
          aria-label="Exportar reporte"
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-white bg-[#A8385D] rounded-lg hover:bg-[#8E2D4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8385D]"
        >
          <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Exportar<span className="hidden sm:inline"> reporte</span></span>
        </button>
      </div>
    </header>
  );
};
