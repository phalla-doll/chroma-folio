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

const HEX_PATTERN = /(#[0-9A-Fa-f]{6})\b/g;

function renderHighlightedLine(line: string): React.ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('/*') || trimmed.startsWith('//')) {
    return <span className="text-[#888681]">{line}</span>;
  }

  const parts = line.split(HEX_PATTERN);
  if (parts.length === 1) {
    return line;
  }

  return parts.map((part, i) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(part)) {
      return (
        <span key={i} className="inline-flex items-center gap-1.5 align-baseline">
          <span
            className="inline-block w-2.5 h-2.5 rounded-[2px] border border-white/25 translate-y-[1px] shrink-0"
            style={{ backgroundColor: part }}
            aria-hidden="true"
          />
          <span className="text-[#FCD099]">{part}</span>
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const ExportStudio: React.FC<ExportStudioProps> = ({ onCopy }) => {
  const [format, setFormat] = useState<ExportFormat>('css');
  const [includeAllShades, setIncludeAllShades] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const code = useMemo(
    () => generateExportCode(format, includeAllShades),
    [format, includeAllShades]
  );

  const lines = useMemo(() => code.split('\n'), [code]);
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
    <section id="export" className="scroll-mt-20 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium text-[#686F76]">04 · Developer Handoff</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
              Token Export Studio
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
              Copy or download the full 100-shade system or just the 10 semantic role anchors ready
              for CSS, Tailwind CSS v4, JSON, or TypeScript.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#E9E5DC]/75 border border-[#1F1E1C]/[0.06]"
              role="group"
              aria-label="Export scope"
            >
              <button
                type="button"
                onClick={() => setIncludeAllShades(true)}
                className={`px-3.5 py-2 text-xs font-medium rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 ${
                  includeAllShades
                    ? 'bg-[#FAF9F6] text-[#1F1E1C] ring-1 ring-[#1F1E1C]/[0.07] shadow-[0_1px_2px_rgba(31,30,28,0.05)]'
                    : 'text-[#54524E] hover:text-[#1F1E1C]'
                }`}
              >
                All 100 Shades
              </button>
              <button
                type="button"
                onClick={() => setIncludeAllShades(false)}
                className={`px-3.5 py-2 text-xs font-medium rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 ${
                  !includeAllShades
                    ? 'bg-[#FAF9F6] text-[#1F1E1C] ring-1 ring-[#1F1E1C]/[0.07] shadow-[0_1px_2px_rgba(31,30,28,0.05)]'
                    : 'text-[#54524E] hover:text-[#1F1E1C]'
                }`}
              >
                10 Core Roles
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#1F1E1C]/[0.14] bg-[#1F1E1C] text-[#F3F1EC]">
          {/* Studio Top Toolbar */}
          <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Export format">
              {FORMAT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={format === tab.id}
                  onClick={() => setFormat(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/60 ${
                    format === tab.id
                      ? 'bg-[#3C3A36] text-[#F3F1EC] ring-1 ring-white/[0.08]'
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-white/[0.14] text-[#ECEBE8] hover:border-white/[0.3] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/60"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .{activeMeta.ext}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#3A4FD1] hover:bg-[#5878FA] text-[#F4F7FF] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/70"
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

          {/* Code Block with line numbers and inline live hex chips */}
          <div className="overflow-x-auto max-h-[440px] py-6 px-5 sm:px-6 font-mono text-xs sm:text-[13px] leading-[1.7] text-[#ECEBE8] tabular-nums">
            <pre className="m-0">
              <code>
                {lines.map((line, index) => (
                  <div key={index} className="flex gap-5 hover:bg-white/[0.03] px-2 -mx-2 rounded-xs">
                    <span
                      className="select-none text-[#6D6C69] w-7 text-right shrink-0"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
