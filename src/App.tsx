import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Grid2x2, LayoutGrid } from 'lucide-react';
import { BlendShowcase } from './components/BlendShowcase';
import { ColorCard } from './components/ColorCard';
import {
  ColorVisionFilters,
  VisionSimulationBar,
} from './components/ColorVisionControls';
import { CompactMatrix } from './components/CompactMatrix';
import { ContrastLab, PairingSelection } from './components/ContrastLab';
import { SegmentedControl } from './components/DesignSystemUI';
import { ExportStudio } from './components/ExportStudio';
import { GemstoneShowcase } from './components/GemstoneShowcase';
import { Header } from './components/Header';
import { LivePreview } from './components/LivePreview';
import { MetallicShowcase } from './components/MetallicShowcase';
import { SkyShowcase } from './components/SkyShowcase';
import { SpectrumHero } from './components/SpectrumHero';
import { TexturedShowcase } from './components/TexturedShowcase';
import {
  NumberPopIn,
  SuccessCheck,
  TextSwap,
} from './components/TransitionPrimitives';
import { ColorGroup, CopyFormat, PALETTE, ShadeStep } from './data/palette';
import { ColorVisionMode } from './utils/colorVision';

type FilterOption = 'all' | ColorGroup;
type ViewMode = 'cards' | 'matrix';

interface CopyToastState {
  id: number;
  value: string;
  label: string;
  hex: string;
}

const COPY_FORMATS: { id: CopyFormat; label: string }[] = [
  { id: 'hex', label: 'HEX' },
  { id: 'rgb', label: 'RGB' },
  { id: 'oklch', label: 'OKLCH' },
  { id: 'css', label: 'CSS Var' },
];

export default function App() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [copyFormat, setCopyFormat] = useState<CopyFormat>('hex');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [visionMode, setVisionMode] = useState<ColorVisionMode>('normal');
  const [isComparingOriginal, setIsComparingOriginal] = useState<boolean>(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [toast, setToast] = useState<CopyToastState | null>(null);
  const [lastToast, setLastToast] = useState<CopyToastState | null>(null);

  const [contrastBg, setContrastBg] = useState<PairingSelection>({
    familyId: 'paper',
    shade: 50,
  });
  const [contrastFg, setContrastFg] = useState<PairingSelection>({
    familyId: 'graphite',
    shade: 900,
  });

  const toastTimerRef = useRef<number | null>(null);
  const toastIdRef = useRef<number>(0);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const handleCopy = useCallback((value: string, label: string, hex: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {
        // Fallback if clipboard API is restricted
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      });
    }

    toastIdRef.current += 1;
    const nextToast: CopyToastState = {
      id: toastIdRef.current,
      value,
      label,
      hex,
    };
    setToast(nextToast);
    setLastToast(nextToast);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const handleSelectFamilyFromHero = useCallback((familyId: string) => {
    setFilter('all');
    setViewMode('cards');
    setHighlightedId(familyId);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(`swatch-${familyId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const activeShadeBtn = el.querySelector<HTMLButtonElement>(
          '[role="radio"][tabindex="0"]'
        );
        activeShadeBtn?.focus({ preventScroll: true });
      }
    });

    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId(null);
    }, 2200);
  }, []);

  const handleOpenInContrast = useCallback((familyId: string, shade: ShadeStep) => {
    if (shade <= 300) {
      setContrastBg({ familyId, shade });
      setContrastFg({ familyId: 'graphite', shade: 900 });
    } else {
      setContrastBg({ familyId: 'paper', shade: 50 });
      setContrastFg({ familyId, shade });
    }
    const el = document.getElementById('contrast');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToExport = useCallback(() => {
    const el = document.getElementById('export');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleChangeVisionMode = useCallback((next: ColorVisionMode) => {
    setVisionMode(next);
    if (next === 'normal') {
      setIsComparingOriginal(false);
    }
  }, []);

  const effectiveVisionMode: ColorVisionMode = isComparingOriginal ? 'normal' : visionMode;

  const visibleFamilies =
    filter === 'all' ? PALETTE : PALETTE.filter((c) => c.group === filter);
  const displayToast = toast ?? lastToast;

  return (
    <div className="min-h-screen bg-[#F3F1EC] text-[#1F1E1C] flex flex-col">
      <ColorVisionFilters />

      <Header
        visionMode={visionMode}
        onChangeVisionMode={handleChangeVisionMode}
        onJumpToExport={handleJumpToExport}
      />

      <VisionSimulationBar
        mode={visionMode}
        isComparingOriginal={isComparingOriginal}
        onChangeMode={handleChangeVisionMode}
        onCompareStart={() => setIsComparingOriginal(true)}
        onCompareEnd={() => setIsComparingOriginal(false)}
      />

      <main
        className="flex-1 bg-[#F3F1EC]"
        style={
          effectiveVisionMode !== 'normal'
            ? { filter: `url(#cvd-${effectiveVisionMode})` }
            : undefined
        }
      >
        <SpectrumHero
          copyFormat={copyFormat}
          onCopy={handleCopy}
          onSelectFamily={handleSelectFamilyFromHero}
        />

        {/* Swatches Gallery Section */}
        <section id="swatches" className="scroll-mt-24 py-16 sm:py-24">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
            {/* Section Heading & Workspace Controls */}
            <div className="flex flex-col gap-6 mb-10 sm:mb-12">
              <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#686F76]">01 · Chromatic Scales</p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
                    Color Specimens
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
                    Ten foundational 50–900 ramps spanning four archival neutrals and six semantic
                    scales—select any step to inspect values or copy directly.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                  {/* Copy Format Selector */}
                  <div className="inline-flex items-center gap-2.5">
                    <span className="text-xs text-[#686F76] hidden sm:inline">Copy as</span>
                    <SegmentedControl
                      options={COPY_FORMATS}
                      value={copyFormat}
                      onChange={setCopyFormat}
                      ariaLabel="Copy format"
                      mono
                    />
                  </div>

                  {/* View Mode Toggle */}
                  <SegmentedControl
                    options={[
                      {
                        id: 'cards',
                        label: 'Cards',
                        icon: <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />,
                        ariaLabel: 'Specimen cards view',
                      },
                      {
                        id: 'matrix',
                        label: 'Matrix',
                        icon: <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />,
                        ariaLabel: 'Compact matrix view',
                      },
                    ]}
                    value={viewMode}
                    onChange={setViewMode}
                    ariaLabel="Gallery view mode"
                  />
                </div>
              </div>

              {/* Role Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <SegmentedControl
                  options={[
                    { id: 'all', label: 'All (10)' },
                    { id: 'neutral', label: 'Neutrals (4)' },
                    { id: 'semantic', label: 'Semantic (6)' },
                  ]}
                  value={filter}
                  onChange={setFilter}
                  ariaLabel="Filter color group"
                />

                <span className="text-xs text-[#686F76] font-mono tabular-nums">
                  Showing <NumberPopIn value={String(visibleFamilies.length)} /> of{' '}
                  {PALETTE.length} scales
                </span>
              </div>
            </div>

            <div
              className="t-page-slide t-page-slide--flow overflow-hidden -m-2 p-2"
              data-page={viewMode === 'cards' ? '1' : '2'}
            >
              <div
                className="t-page"
                data-page-id="1"
                aria-hidden={viewMode !== 'cards'}
                inert={viewMode !== 'cards' || undefined}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {visibleFamilies.map((family) => (
                    <ColorCard
                      key={family.id}
                      family={family}
                      copyFormat={copyFormat}
                      isHighlighted={highlightedId === family.id}
                      onCopy={handleCopy}
                      onOpenInContrast={handleOpenInContrast}
                    />
                  ))}
                </div>
              </div>

              <div
                className="t-page"
                data-page-id="2"
                aria-hidden={viewMode !== 'matrix'}
                inert={viewMode !== 'matrix' || undefined}
              >
                <CompactMatrix
                  families={visibleFamilies}
                  copyFormat={copyFormat}
                  onCopy={handleCopy}
                />
              </div>
            </div>
          </div>
        </section>

        <MetallicShowcase copyFormat={copyFormat} onCopy={handleCopy} />

        <SkyShowcase copyFormat={copyFormat} onCopy={handleCopy} />

        <TexturedShowcase copyFormat={copyFormat} onCopy={handleCopy} />

        <BlendShowcase copyFormat={copyFormat} onCopy={handleCopy} />

        <GemstoneShowcase copyFormat={copyFormat} onCopy={handleCopy} />

        <ContrastLab
          background={contrastBg}
          foreground={contrastFg}
          visionMode={effectiveVisionMode}
          onChangeBackground={setContrastBg}
          onChangeForeground={setContrastFg}
        />

        <LivePreview />

        <ExportStudio onCopy={handleCopy} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#1F1E1C]/[0.08] py-12">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#686F76]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-serif text-sm text-[#1F1E1C]">Chroma Folio</span>
            <span aria-hidden="true">·</span>
            <span>
              Core palette sourced from{' '}
              <a
                href="https://x.com/volkanakielle/status/2127090722142892328"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1F1E1C] hover:text-[#3A4FD1] underline underline-offset-4 decoration-[#1F1E1C]/25"
              >
                @volkanakielle
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span>Core scales, metallics, skies, textured, blends &amp; gemstones</span>
          </div>

          <a
            href="#top"
            className="text-[#54524E] hover:text-[#1F1E1C] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 rounded-sm"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* Copy Confirmation Toast */}
      <div
        aria-live="polite"
        data-open={toast ? 'true' : 'false'}
        style={{ '--panel-translate-y': 'var(--distance-medium)' } as React.CSSProperties}
        className="t-panel-slide fixed bottom-6 right-6 z-50 !pointer-events-none"
      >
        {displayToast && (
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#1F1E1C] text-[#F3F1EC] ring-1 ring-white/[0.09] shadow-[0_12px_30px_rgba(31,30,28,0.18)] max-w-sm">
            <span
              className="w-3.5 h-3.5 rounded-full ring-1 ring-inset ring-white/25 shrink-0 transition-colors duration-150"
              style={{ backgroundColor: displayToast.hex }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <div className="text-xs font-medium flex items-center gap-1.5">
                <SuccessCheck
                  active={Boolean(toast)}
                  replayKey={displayToast.id}
                  className="shrink-0"
                  style={
                    {
                      '--check-y-amount': 'var(--distance-base)',
                      '--check-blur-from': 'var(--blur-medium)',
                    } as React.CSSProperties
                  }
                >
                  <Check className="w-3.5 h-3.5 text-[#AEC5AB]" />
                </SuccessCheck>
                <span className="truncate">
                  <TextSwap text={`Copied ${displayToast.label}`} />
                </span>
              </div>
              <div className="font-mono text-[11px] text-[#A3A19F] truncate tabular-nums">
                {displayToast.value.length > 44
                  ? `${displayToast.value.slice(0, 44)}…`
                  : displayToast.value}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
