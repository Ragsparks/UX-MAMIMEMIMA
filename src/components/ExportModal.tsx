import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import { buildMarkdownReport } from '../utils/auditLogic';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedIds: string[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  completedIds,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const markdown = buildMarkdownReport(completedIds);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      textarea.remove();
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'auditoria-ux-cro-mamimemima.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231F1E]/50 backdrop-blur-xs"
    >
      <div className="bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-lg">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5DFD7]">
          <div>
            <h3 id="export-modal-title" className="text-lg font-semibold text-[#231F1E]">
              Reporte completo en Markdown
            </h3>
            <p className="text-xs text-[#665E5A]">
              Incluye puntuaciones comparativas, hallazgos de las 4 webs y tu estado actual del plan de acción.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de exportación"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#665E5A] hover:text-[#231F1E] hover:bg-[#F3EFEA] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-[#FBF9F6]">
          <pre className="text-xs font-mono-tabular text-[#231F1E] whitespace-pre-wrap leading-relaxed bg-[#FFFFFF] border border-[#E5DFD7] rounded-lg p-4">
            {markdown}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-[#E5DFD7] bg-[#FFFFFF] rounded-b-xl">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#D5CCC2] text-[#231F1E] hover:bg-[#F3EFEA] cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#2D5A4C]" aria-hidden="true" />
                <span>¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copiar Markdown</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#A8385D] text-white hover:bg-[#8E2D4D] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Descargar .md</span>
          </button>
        </div>
      </div>
    </div>
  );
};
