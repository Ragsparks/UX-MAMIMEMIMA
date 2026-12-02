import React, { useState } from 'react';
import { ExternalLink, Check, AlertTriangle } from 'lucide-react';
import { SITE_ORDER, SITE_PROFILES, SiteId } from '../data/auditData';

export const SiteDeepDive: React.FC = () => {
  const [selectedSite, setSelectedSite] = useState<SiteId>('mamimemima');
  const site = SITE_PROFILES[selectedSite];

  return (
    <section className="py-14 border-t border-[#E5DFD7]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-[#665E5A] mb-2">
            02 · Radiografía técnica y visual por sitio web
          </p>
          <h2 className="text-3xl font-semibold text-[#231F1E] mb-2">
            Hallazgos directos de diseño, tipografía y fricción
          </h2>
          <p className="text-base text-[#574F4B] max-w-2xl leading-relaxed">
            Selecciona cada tienda para inspeccionar sus métricas reales, sistema visual y los patrones concretos que conviene adoptar o evitar en mamimemima.com.
          </p>
        </div>

        {/* Segmented tab control */}
        <div
          role="tablist"
          aria-label="Seleccionar web auditada"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE3] rounded-lg self-start"
        >
          {SITE_ORDER.map((id) => {
            const active = selectedSite === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSite(id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#231F1E] shadow-xs'
                    : 'text-[#665E5A] hover:text-[#231F1E]'
                }`}
              >
                {SITE_PROFILES[id].name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-6 lg:p-8">
        {/* Site header summary */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#ECE7E0]">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-2xl font-semibold text-[#231F1E]">{site.name}</h3>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#A8385D] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Visitar web</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#665E5A] mb-3">
              {site.role} · {site.platform} · {site.market}
            </p>
            <p className="text-sm text-[#423B38] max-w-3xl leading-relaxed">
              {site.summary}
            </p>
          </div>

          {/* Color palette extracted */}
          <div className="shrink-0">
            <p className="text-xs font-medium text-[#665E5A] mb-2">Paleta observada</p>
            <div className="flex items-center gap-3">
              {site.palette.map((color) => (
                <div key={color.hex} className="flex flex-col items-center gap-1">
                  <span
                    className="w-8 h-8 rounded-lg border border-[#D8D0C6]"
                    style={{ backgroundColor: color.hex }}
                    title={`${color.name} (${color.hex})`}
                  />
                  <span className="font-mono-tabular text-[11px] text-[#665E5A]">
                    {color.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Observed technical & UX metrics */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-b border-[#ECE7E0]">
          <div>
            <dt className="text-xs text-[#665E5A] mb-1">Tipografía principal</dt>
            <dd className="text-sm font-medium text-[#231F1E]">
              {site.typography.display} + {site.typography.body}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#665E5A] mb-1">Cabecera y scroll desktop</dt>
            <dd className="font-mono-tabular text-sm font-medium text-[#231F1E]">
              {site.observedMetrics.headerHeightPx} px · {site.observedMetrics.scrollHeightPx} px alto
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#665E5A] mb-1">Auditoría H1 y SEO</dt>
            <dd className="text-sm font-medium text-[#231F1E]">
              {site.observedMetrics.h1Audit}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#665E5A] mb-1">Popups / Consola</dt>
            <dd className="text-sm font-medium text-[#231F1E]">
              {site.observedMetrics.arrivalPopup}
            </dd>
          </div>
        </dl>

        {/* Strengths vs Frictions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#2D5A4C] mb-4">
              Aciertos UX y prácticas recomendadas
            </h4>
            <div className="space-y-4">
              {site.strengths.map((item) => (
                <div key={item.title} className="pb-4 border-b border-[#F1EDE7] last:border-0 last:pb-0">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2D5A4C] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#231F1E] mb-1">{item.title}</p>
                      <p className="text-xs text-[#574F4B] leading-relaxed mb-1.5">{item.detail}</p>
                      <p className="text-xs text-[#2D5A4C] font-medium">
                        Aplicación en mamimemima: {item.adoptForMami}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#A8385D] mb-4">
              Puntos de fricción detectados
            </h4>
            <div className="space-y-4">
              {site.frictions.map((item) => (
                <div key={item.title} className="pb-4 border-b border-[#F1EDE7] last:border-0 last:pb-0">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#A8385D] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="flex items-baseline gap-2 mb-1">
                        <p className="text-sm font-semibold text-[#231F1E]">{item.title}</p>
                        <span className="text-[11px] font-medium text-[#A8385D]">
                          · Severidad {item.severity}
                        </span>
                      </div>
                      <p className="text-xs text-[#574F4B] leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
