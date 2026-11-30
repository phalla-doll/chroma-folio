import React, { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { ExportFormat, generateExportCode } from '../data/palette';

interface ExportStudioProps {
  onCopy: (value: string, label: string, hex: string) => void;
}

const FORMAT_TABS: { id: ExportFormat; label: string; ext: string; mime: string }[] = [
  { id: 'css', label: 'CSS Variables', ext: 'css', mime: 'text/css' },
  { id: 'tailwind', label: 'Tailwind v4', ext: 'css', mime: 'text/css' },
  { id: 'json', label: 'JSON Tokens', ext: 'json', mime: 'application/json' },
  { id: 'ts', label: 'TypeScript', ext: 'ts', mime: 'text/typescript' },
];

export const ExportStudio: React.FC<ExportStudioProps> = ({ onCopy }) => {
  const [format, setFormat] = useState<ExportFormat>('css');
  const [includeAllShades, setIncludeAllShades] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const code = useMemo(
    () => generateExportCode(format, includeAllShades),
    [format, includeAllShades]
  );

  const activeMeta = FORMAT_TABS.find((t) => t.id === format) ?? FORMAT_TABS[0];

  const handleCopyCode = () => {
    onCopy(code, `${activeMeta.label} (${includeAllShades ? '100 shades' : '10 roles'})`, '#3A4FD1');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleDownload = () => {
    const filename = `chroma-folio-${format}-${includeAllShades ? 'full' : 'roles'}.${activeMeta.ext}`;
    const blob = new Blob([code], { type: activeMeta.mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="export" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#DAD6CD]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#686F76]">04 · Developer Handoff</p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
              Token Export Studio
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
              Copy or download the full 100-shade system or just the 10 semantic role anchors ready
              for CSS, Tailwind CSS v4, JSON, or TypeScript.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFEBE2] border border-[#DAD6CD]"
              role="group"
              aria-label="Export scope"
            >
              <button
                type="button"
                onClick={() => setIncludeAllShades(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3A4FD1] ${
                  includeAllShades
                    ? 'bg-[#FAF9F6] text-[#1F1E1C] shadow-xs'
                    : 'text-[#54524E] hover:text-[#1F1E1C]'
                }`}
              >
                All 100 Shades
              </button>
              <button
                type="button"
                onClick={() => setIncludeAllShades(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3A4FD1] ${
                  !includeAllShades
                    ? 'bg-[#FAF9F6] text-[#1F1E1C] shadow-xs'
                    : 'text-[#54524E] hover:text-[#1F1E1C]'
                }`}
              >
                10 Core Roles
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#DAD6CD] bg-[#1F1E1C] text-[#F3F1EC]">
          {/* Studio Top Toolbar */}
          <div className="px-5 py-3.5 border-b border-[#3C3A36] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Export format">
              {FORMAT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={format === tab.id}
                  onClick={() => setFormat(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7E9AFF] ${
                    format === tab.id
                      ? 'bg-[#3C3A36] text-[#F3F1EC]'
                      : 'text-[#A3A19F] hover:text-[#F3F1EC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border border-[#535250] text-[#ECEBE8] hover:border-[#A3A19F] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7E9AFF]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .{activeMeta.ext}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#3A4FD1] hover:bg-[#5878FA] text-[#F4F7FF] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7E9AFF]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code Block */}
          <pre className="p-6 overflow-x-auto max-h-[420px] text-xs sm:text-[13px] leading-relaxed font-mono text-[#ECEBE8] tabular-nums">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
};
