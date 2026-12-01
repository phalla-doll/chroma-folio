import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  ColorFamily,
  CopyFormat,
  SHADE_STEPS,
  ShadeStep,
  formatCopyValue,
  getReadableInk,
  getShadeValues,
} from '../data/palette';

interface ColorCardProps {
  family: ColorFamily;
  copyFormat: CopyFormat;
  isHighlighted: boolean;
  onCopy: (value: string, label: string, hex: string) => void;
  onOpenInContrast: (familyId: string, shade: ShadeStep) => void;
}

export const ColorCard: React.FC<ColorCardProps> = ({
  family,
  copyFormat,
  isHighlighted,
  onCopy,
  onOpenInContrast,
}) => {
  const [selectedStep, setSelectedStep] = useState<ShadeStep>(family.mainShade);
  const [focusedStep, setFocusedStep] = useState<ShadeStep>(family.mainShade);
  const [isRampFocused, setIsRampFocused] = useState<boolean>(false);
  const [recentCopiedKey, setRecentCopiedKey] = useState<string | null>(null);

  const shadeButtonRefs = useRef<Partial<Record<ShadeStep, HTMLButtonElement | null>>>({});
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const active = getShadeValues(family, selectedStep);
  const heroInk = getReadableInk(active.hex);
  const isLightSwatch = heroInk === '#1F1E1C';
  const activeNote = family.notes?.[selectedStep];

  const triggerCopy = (value: string, label: string, hex: string, key: string) => {
    onCopy(value, label, hex);
    setRecentCopiedKey(key);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setRecentCopiedKey((prev) => (prev === key ? null : prev));
    }, 1400);
  };

  const handleSelectShade = (step: ShadeStep) => {
    setSelectedStep(step);
    setFocusedStep(step);
    const val = formatCopyValue(family, step, copyFormat);
    triggerCopy(val, `${family.name} ${step}`, family.shades[step], `shade-${step}`);
  };

  const moveFocusToIndex = (nextIndex: number) => {
    const wrappedIndex = (nextIndex + SHADE_STEPS.length) % SHADE_STEPS.length;
    const nextStep = SHADE_STEPS[wrappedIndex];
    setFocusedStep(nextStep);
    shadeButtonRefs.current[nextStep]?.focus();
  };

  const handleShadeKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const isNarrowGrid = typeof window !== 'undefined' && window.innerWidth < 640;

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        moveFocusToIndex(currentIndex + 1);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        moveFocusToIndex(currentIndex - 1);
        break;
      case 'ArrowDown':
        e.preventDefault();
        moveFocusToIndex(currentIndex + (isNarrowGrid ? 5 : 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        moveFocusToIndex(currentIndex - (isNarrowGrid ? 5 : 1));
        break;
      case 'Home':
        e.preventDefault();
        moveFocusToIndex(0);
        break;
      case 'End':
        e.preventDefault();
        moveFocusToIndex(SHADE_STEPS.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        handleSelectShade(SHADE_STEPS[currentIndex]);
        break;
      default:
        break;
    }
  };

  return (
    <article
      id={`swatch-${family.id}`}
      className={`scroll-mt-32 rounded-xl bg-[#FAF9F6] border transition-all duration-200 overflow-hidden flex flex-col ${
        isHighlighted
          ? 'border-[#3A4FD1]/65 ring-4 ring-[#3A4FD1]/12'
          : 'border-[#1F1E1C]/[0.09] hover:border-[#1F1E1C]/[0.16]'
      }`}
    >
      {/* Hero Swatch Plate */}
      <div
        style={{ backgroundColor: active.hex, color: heroInk }}
        className={`relative p-6 sm:p-7 min-h-[204px] flex flex-col justify-between transition-colors duration-200 border-b ${
          isLightSwatch ? 'border-[#1F1E1C]/[0.08]' : 'border-black/10'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium opacity-75">
              <span className="font-mono tabular-nums">{family.index}</span>
              <span aria-hidden="true">/</span>
              <span>{family.role}</span>
              {!active.isMain && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Inspecting {selectedStep}</span>
                </>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <h3 className="font-serif text-3xl font-normal tracking-tight leading-none">
                {family.name}
              </h3>
              <span className="font-mono text-sm opacity-80 tabular-nums">{selectedStep}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!active.isMain && (
              <button
                type="button"
                onClick={() => {
                  setSelectedStep(family.mainShade);
                  setFocusedStep(family.mainShade);
                }}
                className={`p-2 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                  isLightSwatch
                    ? 'hover:bg-black/8 focus-visible:ring-[#1F1E1C]/40'
                    : 'hover:bg-white/15 focus-visible:ring-[#F3F1EC]/60'
                }`}
                aria-label={`Reset to main shade ${family.mainShade}`}
                title={`Reset to main shade (${family.mainShade})`}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                triggerCopy(
                  formatCopyValue(family, selectedStep, copyFormat),
                  `${family.name} ${selectedStep}`,
                  active.hex,
                  'hero'
                )
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                isLightSwatch
                  ? 'bg-[#1F1E1C]/8 hover:bg-[#1F1E1C]/14 text-[#1F1E1C] focus-visible:ring-[#1F1E1C]/40'
                  : 'bg-[#F3F1EC]/15 hover:bg-[#F3F1EC]/24 text-[#F3F1EC] focus-visible:ring-[#F3F1EC]/60'
              }`}
            >
              {recentCopiedKey === 'hero' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="font-mono tabular-nums">{active.hex}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-7 flex items-end justify-between gap-4">
          <p className="text-xs leading-[1.6] opacity-85 max-w-[38ch]">{family.description}</p>
          <span className="font-mono text-xs opacity-75 shrink-0 tabular-nums">
            {active.token}
          </span>
        </div>
      </div>

      {/* Interactive 50-900 Shade Ramp */}
      <div className="p-6 sm:px-7 sm:py-6">
        <div className="flex items-center justify-between gap-3 text-xs text-[#686F76] mb-3.5">
          <span>Shade Scale (50–900)</span>
          <span className="font-mono tabular-nums text-[11px]">
            {isRampFocused && focusedStep !== selectedStep
              ? `Focus · ${focusedStep} (${family.shades[focusedStep]}) · Enter to select`
              : isRampFocused
                ? 'Arrows to move · Enter to select'
                : `Anchor · ${family.mainShade}`}
          </span>
        </div>

        <div
          className="grid grid-cols-5 sm:grid-cols-10 gap-1 sm:gap-1 -mx-1"
          role="radiogroup"
          aria-label={`${family.name} shade scale. Use arrow keys to navigate shades and Enter to select.`}
          onFocus={() => setIsRampFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsRampFocused(false);
              setFocusedStep(selectedStep);
            }
          }}
        >
          {SHADE_STEPS.map((step, index) => {
            const hex = family.shades[step];
            const isSelected = step === selectedStep;
            const isFocusedTarget = step === focusedStep;
            const isMain = step === family.mainShade;
            const cellInk = getReadableInk(hex);
            const isDarkCell = cellInk === '#F3F1EC';

            return (
              <button
                key={step}
                ref={(el) => {
                  shadeButtonRefs.current[step] = el;
                }}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${family.name} ${step}, ${hex}${isMain ? ', main shade' : ''}`}
                tabIndex={isFocusedTarget ? 0 : -1}
                onFocus={() => setFocusedStep(step)}
                onKeyDown={(e) => handleShadeKeyDown(e, index)}
                onClick={() => handleSelectShade(step)}
                className={`group flex flex-col items-center gap-1.5 p-1 rounded-[9px] border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/65 focus-visible:ring-offset-1 focus-visible:ring-offset-[#FAF9F6] ${
                  isSelected
                    ? 'bg-[#F3F1EC] border-[#1F1E1C]/[0.14] shadow-[0_1px_4px_rgba(31,30,28,0.06)]'
                    : 'bg-transparent border-transparent hover:bg-[#F3F1EC]/75 hover:border-[#1F1E1C]/[0.08]'
                }`}
                title={`${family.name} ${step} — ${hex} (click or press Enter to select & copy)`}
              >
                <span
                  style={{ backgroundColor: hex, color: cellInk }}
                  className={`relative w-full h-11 rounded-[6px] flex items-center justify-center transition-shadow duration-150 ${
                    isSelected
                      ? isDarkCell
                        ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]'
                        : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.14)]'
                      : isDarkCell
                        ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.24)]'
                        : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.10)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(31,30,28,0.24)]'
                  }`}
                >
                  {isSelected ? (
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        isDarkCell
                          ? 'bg-white/20 text-[#F3F1EC]'
                          : 'bg-[#1F1E1C]/12 text-[#1F1E1C]'
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="w-2.5 h-2.5 stroke-[2.75]" />
                    </span>
                  ) : isMain ? (
                    <span
                      className="w-1.5 h-1.5 rounded-full opacity-90"
                      style={{ backgroundColor: cellInk }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {isMain && isSelected && (
                    <span
                      className="absolute top-1 right-1 w-1 h-1 rounded-full opacity-80"
                      style={{ backgroundColor: cellInk }}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  className={`font-mono text-[11px] tabular-nums leading-none transition-colors ${
                    isSelected
                      ? 'font-semibold text-[#1F1E1C]'
                      : isRampFocused && isFocusedTarget
                        ? 'font-medium text-[#3A4FD1]'
                        : 'text-[#686F76] group-hover:text-[#1F1E1C]'
                  }`}
                >
                  {step}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Specification Readout Table with hairline column dividers */}
      <div className="border-t border-[#1F1E1C]/[0.07] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1F1E1C]/[0.07]">
        <button
          type="button"
          onClick={() =>
            triggerCopy(active.hex, `${family.name} ${selectedStep} HEX`, active.hex, 'spec-hex')
          }
          className="text-left group cursor-pointer px-6 sm:pl-7 sm:pr-5 py-4 hover:bg-[#F3F1EC]/75 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3A4FD1]/45"
        >
          <div className="flex items-center justify-between text-[11px] text-[#686F76]">
            <span>HEX</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#3A4FD1] font-medium">
              {recentCopiedKey === 'spec-hex' ? 'Copied' : 'Copy'}
            </span>
          </div>
          <div className="mt-1 font-mono text-sm font-medium text-[#1F1E1C] tabular-nums">
            {active.hex}
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            triggerCopy(
              `rgb(${active.rgb})`,
              `${family.name} ${selectedStep} RGB`,
              active.hex,
              'spec-rgb'
            )
          }
          className="text-left group cursor-pointer px-6 sm:px-5 py-4 hover:bg-[#F3F1EC]/75 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3A4FD1]/45"
        >
          <div className="flex items-center justify-between text-[11px] text-[#686F76]">
            <span>RGB</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#3A4FD1] font-medium">
              {recentCopiedKey === 'spec-rgb' ? 'Copied' : 'Copy'}
            </span>
          </div>
          <div className="mt-1 font-mono text-sm font-medium text-[#1F1E1C] tabular-nums">
            {active.rgb}
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            triggerCopy(
              `oklch(${active.oklch})`,
              `${family.name} ${selectedStep} OKLCH`,
              active.hex,
              'spec-oklch'
            )
          }
          className="text-left group cursor-pointer px-6 sm:pl-5 sm:pr-7 py-4 hover:bg-[#F3F1EC]/75 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3A4FD1]/45"
        >
          <div className="flex items-center justify-between text-[11px] text-[#686F76]">
            <span>OKLCH</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#3A4FD1] font-medium">
              {recentCopiedKey === 'spec-oklch' ? 'Copied' : 'Copy'}
            </span>
          </div>
          <div className="mt-1 font-mono text-sm font-medium text-[#1F1E1C] tabular-nums truncate">
            {active.oklch}
          </div>
        </button>
      </div>

      {/* Optional verification footnote directly above footer */}
      {activeNote && (
        <div className="px-6 sm:px-7 py-2.5 bg-[#EFEBE2]/60 border-t border-[#1F1E1C]/[0.07] text-[11px] text-[#54524E]">
          Archival note: {activeNote}
        </div>
      )}

      {/* WCAG Contrast Verification Footer */}
      <div className="mt-auto px-6 sm:px-7 py-3.5 bg-[#F3F1EC]/65 border-t border-[#1F1E1C]/[0.07] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
          {/* Paper (#F3F1EC) WCAG 2.1 AA Indicator */}
          <div
            className="flex items-center gap-1.5"
            title={
              active.meetsAAOnPaper
                ? `Meets WCAG 2.1 AA on Paper (#F3F1EC) — ${active.ratioOnPaper.toFixed(2)}:1`
                : `Does not meet WCAG 2.1 AA on Paper (#F3F1EC) — ${active.ratioOnPaper.toFixed(2)}:1 (4.5:1 required)`
            }
          >
            <span
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[5px] font-mono text-[10px] leading-none tabular-nums ${
                active.meetsAAOnPaper
                  ? 'bg-[#DEF2DB] text-[#2E482C] font-semibold ring-1 ring-inset ring-[#6E8A6A]/35'
                  : 'bg-[#FAF9F6] text-[#888681] font-medium ring-1 ring-inset ring-[#1F1E1C]/12'
              }`}
              aria-label={
                active.meetsAAOnPaper
                  ? `Passes WCAG 2.1 AA on Paper (${active.ratioOnPaper.toFixed(1)} to 1)`
                  : `Fails WCAG 2.1 AA on Paper (${active.ratioOnPaper.toFixed(1)} to 1)`
              }
            >
              {active.meetsAAOnPaper ? (
                <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <X className="w-2.5 h-2.5 stroke-[2.25]" aria-hidden="true" />
              )}
              <span>AA</span>
            </span>
            <span className="text-[#686F76] text-[11px] font-mono tabular-nums">
              on Paper ({active.ratioOnPaper.toFixed(1)})
            </span>
          </div>

          <span className="h-3.5 w-px bg-[#1F1E1C]/10 hidden sm:inline-block" aria-hidden="true" />

          {/* Contrast vs White (#FFFFFF) */}
          <div className="flex items-center gap-1.5">
            <span
              className="inline-flex items-center justify-center w-5 h-5 rounded ring-1 ring-inset ring-[#1F1E1C]/12 bg-white font-serif text-[11px] font-medium"
              style={{ color: active.hex }}
              aria-hidden="true"
            >
              Aa
            </span>
            <div className="flex items-center gap-1 font-mono text-[11px] tabular-nums">
              <span className="text-[#686F76]">Light</span>
              <span className="text-[#1F1E1C] font-medium">
                {active.isMain
                  ? family.contrastRef.light.replace(/^Aa\s*/, '')
                  : `${active.ratioOnLight.toFixed(1)} ${active.ratingOnLight}`}
              </span>
            </div>
          </div>

          {/* Contrast vs Dark (Graphite 900) */}
          <div className="flex items-center gap-1.5">
            <span
              className="inline-flex items-center justify-center w-5 h-5 rounded ring-1 ring-inset ring-white/10 bg-[#1F1E1C] font-serif text-[11px] font-medium"
              style={{ color: active.hex }}
              aria-hidden="true"
            >
              Aa
            </span>
            <div className="flex items-center gap-1 font-mono text-[11px] tabular-nums">
              <span className="text-[#686F76]">Dark</span>
              <span className="text-[#1F1E1C] font-medium">
                {active.isMain
                  ? family.contrastRef.dark.replace(/^Aa\s*/, '')
                  : `${active.ratioOnGraphite.toFixed(1)} ${active.ratingOnGraphite}`}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenInContrast(family.id, selectedStep)}
          className="text-xs font-medium text-[#3A4FD1] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] rounded-sm"
        >
          Test pairing →
        </button>
      </div>
    </article>
  );
};
