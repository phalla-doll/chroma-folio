import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy } from 'lucide-react';
import {
  GEMSTONE_GRADIENTS,
  GemstoneAngle,
  GemstoneGradient,
  GemstoneGroup,
  GemstoneRampMode,
  GemstoneStopPosition,
  buildGemstoneGradient,
  buildGemstoneTailwindClass,
  formatGemstoneStopCopy,
  getGemstoneStopValues,
} from '../data/gemstones';
import { CopyFormat, getReadableInk } from '../data/palette';
import { PaperContrastReadout, SegmentedControl } from './DesignSystemUI';

interface GemstoneShowcaseProps {
  copyFormat: CopyFormat;
  onCopy: (value: string, label: string, hex: string) => void;
}

type GemstoneFilter = 'all' | GemstoneGroup;

const RAMP_MODE_OPTIONS: { id: GemstoneRampMode; label: string }[] = [
  { id: 'full', label: '5-Stop Full' },
  { id: 'tailwind', label: 'from / via / to' },
];

const ANGLE_OPTIONS: { id: GemstoneAngle; label: string }[] = [
  { id: 135, label: '135°' },
  { id: 90, label: '90°' },
  { id: 180, label: '180°' },
];

const FILTER_OPTIONS: { id: GemstoneFilter; label: string }[] = [
  { id: 'all', label: 'All (10)' },
  { id: 'jewel', label: 'Precious & Jewel (5)' },
  { id: 'iridescent', label: 'Iridescent & Bi-Color (3)' },
  { id: 'earth', label: 'Dark & Earth (2)' },
];

interface GemstoneCardProps {
  gem: GemstoneGradient;
  angle: GemstoneAngle;
  rampMode: GemstoneRampMode;
  copyFormat: CopyFormat;
  isHighlighted: boolean;
  onCopy: (value: string, label: string, hex: string) => void;
}

const GemstoneCard: React.FC<GemstoneCardProps> = ({
  gem,
  angle,
  rampMode,
  copyFormat,
  isHighlighted,
  onCopy,
}) => {
  const [selectedPos, setSelectedPos] = useState<GemstoneStopPosition>(50);
  const [focusedPos, setFocusedPos] = useState<GemstoneStopPosition>(50);
  const [recentCopiedKey, setRecentCopiedKey] = useState<string | null>(null);

  const stopRefs = useRef<Partial<Record<GemstoneStopPosition, HTMLButtonElement | null>>>({});
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeStop = gem.stops.find((s) => s.position === selectedPos) ?? gem.stops[2];
  const activeVals = getGemstoneStopValues(gem, activeStop);
  const gradientCss = buildGemstoneGradient(gem, angle, rampMode);
  const tailwindClass = buildGemstoneTailwindClass(gem, angle);

  // Corner ink accurately computed for 135°, 90°, and 180° linear angles
  const topLeftInk = getReadableInk(gem.stops[0].hex);
  const bottomRightInk = getReadableInk(gem.stops[4].hex);
  const bottomLeftHex =
    angle === 90
      ? gem.stops[0].hex
      : angle === 180
        ? gem.stops[4].hex
        : gem.stops[2].hex;
  const bottomLeftInk = getReadableInk(bottomLeftHex);

  const triggerCopy = (value: string, label: string, hex: string, key: string) => {
    onCopy(value, label, hex);
    setRecentCopiedKey(key);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setRecentCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const handleSelectStop = (pos: GemstoneStopPosition) => {
    const stop = gem.stops.find((s) => s.position === pos) ?? gem.stops[0];
    setSelectedPos(pos);
    setFocusedPos(pos);
    triggerCopy(
      formatGemstoneStopCopy(gem, stop, copyFormat),
      `${gem.name} ${stop.position}%`,
      stop.hex,
      `stop-${pos}`
    );
  };

  const moveFocusToIndex = (nextIndex: number) => {
    const wrapped = (nextIndex + gem.stops.length) % gem.stops.length;
    const nextPos = gem.stops[wrapped].position;
    setFocusedPos(nextPos);
    stopRefs.current[nextPos]?.focus();
  };

  const handleStopKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    pos: GemstoneStopPosition
  ) => {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        moveFocusToIndex(index + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        moveFocusToIndex(index - 1);
        break;
      case 'Home':
        e.preventDefault();
        moveFocusToIndex(0);
        break;
      case 'End':
        e.preventDefault();
        moveFocusToIndex(gem.stops.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        handleSelectStop(pos);
        break;
      default:
        break;
    }
  };

  return (
    <article
      id={gem.id}
      className={`scroll-mt-32 rounded-xl bg-[#FAF9F6] border transition-all duration-200 overflow-hidden flex flex-col ${
        isHighlighted
          ? 'border-[#3A4FD1]/65 ring-4 ring-[#3A4FD1]/12'
          : 'border-[#1F1E1C]/[0.085] hover:border-[#1F1E1C]/[0.16] hover:shadow-[0_8px_24px_rgba(31,30,28,0.04)]'
      }`}
    >
      {/* Gemstone Gradient Plate */}
      <div
        style={{ background: gradientCss }}
        className="relative p-6 sm:p-7 min-h-[196px] flex flex-col justify-between border-b border-[#1F1E1C]/[0.08]"
      >
        <div className="flex items-start justify-between gap-4">
          <div style={{ color: topLeftInk }} className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium opacity-80">
              <span className="font-mono tabular-nums">{gem.index}/10</span>
              <span aria-hidden="true">·</span>
              <span>{gem.groupLabel}</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight leading-none">
              {gem.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerCopy(
                `background: ${gradientCss};`,
                `${gem.name} (${rampMode === 'full' ? '5-stop CSS' : '3-stop CSS'}, ${angle}°)`,
                gem.stops[2].hex,
                'gradient'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1F1E1C]/80 hover:bg-[#1F1E1C]/92 text-[#F3F1EC] backdrop-blur-sm ring-1 ring-inset ring-white/14 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F1EC]/85"
          >
            {recentCopiedKey === 'gradient' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#AEC5AB]" aria-hidden="true" />
                <span>Copied CSS</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy CSS</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-9 flex items-end justify-between gap-4">
          <span
            style={{ color: bottomLeftInk }}
            className="font-mono text-xs opacity-85 whitespace-nowrap tabular-nums"
          >
            {rampMode === 'full' ? '5-Stop Full' : 'from · via · to'}
          </span>
          <span
            style={{ color: bottomRightInk }}
            className="font-mono text-xs opacity-85 shrink-0 tabular-nums truncate"
          >
            {gem.token}
          </span>
        </div>
      </div>

      {/* Interactive 5-Stop Gemstone Ramp */}
      <div className="p-6 sm:px-7 sm:py-5">
        <div className="flex items-center justify-between gap-3 text-xs text-[#686F76] mb-3.5">
          <span>5-Stop Ramp (0% → 100%)</span>
          <span className="font-mono text-[11px] tabular-nums">
            Stop {activeStop.position}%
          </span>
        </div>

        <div
          className="grid grid-cols-5 gap-1 sm:gap-1.5 -mx-1 sm:-mx-1.5"
          role="radiogroup"
          aria-label={`${gem.name} gemstone gradient stops. Use arrow keys to navigate and Enter to copy.`}
        >
          {gem.stops.map((stop, idx) => {
            const isSelected = stop.position === selectedPos;
            const isFocused = stop.position === focusedPos;
            const stopInk = getReadableInk(stop.hex);
            const isDarkStop = stopInk === '#F3F1EC';

            return (
              <button
                key={stop.position}
                ref={(el) => {
                  stopRefs.current[stop.position] = el;
                }}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${gem.name} ${stop.position}%, ${stop.hex}`}
                tabIndex={isFocused ? 0 : -1}
                onFocus={() => setFocusedPos(stop.position)}
                onKeyDown={(e) => handleStopKeyDown(e, idx, stop.position)}
                onClick={() => handleSelectStop(stop.position)}
                className={`group flex flex-col items-start gap-2 p-1 sm:p-1.5 rounded-[10px] border transition-all duration-150 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/60 focus-visible:ring-offset-1 focus-visible:ring-offset-[#FAF9F6] ${
                  isSelected
                    ? 'bg-[#F3F1EC] border-[#1F1E1C]/[0.14] shadow-[0_2px_6px_rgba(31,30,28,0.06)]'
                    : 'bg-transparent border-transparent hover:bg-[#F3F1EC]/75 hover:border-[#1F1E1C]/[0.08]'
                }`}
                title={`Copy ${gem.name} ${stop.position}% (${stop.hex})`}
              >
                <span
                  style={{ backgroundColor: stop.hex }}
                  className={`relative w-full h-11 rounded-[5px] flex items-center justify-center overflow-hidden transition-shadow duration-150 ${
                    isSelected
                      ? isDarkStop
                        ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]'
                        : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.14)]'
                      : isDarkStop
                        ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.22)]'
                        : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.10)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(31,30,28,0.24)]'
                  }`}
                >
                  {isSelected ? (
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center backdrop-blur-[2px] ${
                        isDarkStop
                          ? 'bg-white/20 text-[#F3F1EC]'
                          : 'bg-[#1F1E1C]/12 text-[#1F1E1C]'
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                  ) : (
                    <span
                      className={`opacity-0 group-hover:opacity-100 transition-opacity duration-150 w-5 h-5 rounded-full flex items-center justify-center ${
                        isDarkStop
                          ? 'bg-white/15 text-[#F3F1EC]'
                          : 'bg-[#1F1E1C]/10 text-[#1F1E1C]'
                      }`}
                      aria-hidden="true"
                    >
                      <Copy className="w-2.5 h-2.5" />
                    </span>
                  )}
                </span>
                <div className="w-full min-w-0 px-0.5">
                  <div className="flex items-center justify-between gap-1 font-mono text-[10px] sm:text-[11px] tabular-nums">
                    <span
                      className={
                        isSelected
                          ? 'font-semibold text-[#1F1E1C]'
                          : 'text-[#54524E] group-hover:text-[#1F1E1C]'
                      }
                    >
                      {stop.position}%
                    </span>
                  </div>
                  <div
                    className={`font-mono text-[10px] sm:text-[11px] tabular-nums truncate mt-0.5 transition-colors ${
                      isSelected
                        ? 'text-[#1F1E1C] font-medium'
                        : 'text-[#686F76] group-hover:text-[#1F1E1C]'
                    }`}
                  >
                    {stop.hex}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Simplified from / via / to Shorthand Row */}
        <div className="mt-4 pt-3.5 border-t border-[#1F1E1C]/[0.07] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#54524E] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 shrink-0"
                style={{ backgroundColor: gem.shorthand.from }}
                aria-hidden="true"
              />
              <span className="text-[#686F76]">from</span>
              <span className="text-[#1F1E1C]">{gem.shorthand.from}</span>
            </span>
            <span aria-hidden="true" className="text-[#BFBDB9]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 shrink-0"
                style={{ backgroundColor: gem.shorthand.via }}
                aria-hidden="true"
              />
              <span className="text-[#686F76]">via</span>
              <span className="text-[#1F1E1C]">{gem.shorthand.via}</span>
            </span>
            <span aria-hidden="true" className="text-[#BFBDB9]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 shrink-0"
                style={{ backgroundColor: gem.shorthand.to }}
                aria-hidden="true"
              />
              <span className="text-[#686F76]">to</span>
              <span className="text-[#1F1E1C]">{gem.shorthand.to}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerCopy(
                tailwindClass,
                `${gem.name} Tailwind classes`,
                gem.shorthand.via,
                'tailwind'
              )
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-[#1F1E1C] bg-[#F3F1EC] hover:bg-[#EAE6DD] border border-[#1F1E1C]/[0.09] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45"
            title={`Copy Tailwind utility: ${tailwindClass}`}
          >
            {recentCopiedKey === 'tailwind' ? (
              <>
                <Check className="w-3 h-3 text-[#445941]" aria-hidden="true" />
                <span>Copied Tailwind</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#686F76]" aria-hidden="true" />
                <span>Copy Tailwind</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Selected Stop Spec Readout */}
      <div className="mt-auto px-6 sm:px-7 py-3.5 bg-[#F3F1EC]/65 border-t border-[#1F1E1C]/[0.07] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] tabular-nums">
          <span className="inline-flex items-center gap-2 text-[#1F1E1C] font-medium">
            <span
              className="w-3 h-3 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 shrink-0"
              style={{ backgroundColor: activeVals.hex }}
              aria-hidden="true"
            />
            <span>{activeVals.hex}</span>
          </span>
          <span className="text-[#686F76]">oklch({activeVals.oklch})</span>
        </div>

        <PaperContrastReadout
          meetsAA={activeVals.meetsAAOnPaper}
          ratio={activeVals.ratioOnPaper}
        />
      </div>
    </article>
  );
};

export const GemstoneShowcase: React.FC<GemstoneShowcaseProps> = ({
  copyFormat,
  onCopy,
}) => {
  const [filter, setFilter] = useState<GemstoneFilter>('all');
  const [angle, setAngle] = useState<GemstoneAngle>(135);
  const [rampMode, setRampMode] = useState<GemstoneRampMode>('full');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const visibleGems =
    filter === 'all'
      ? GEMSTONE_GRADIENTS
      : GEMSTONE_GRADIENTS.filter((g) => g.group === filter);

  const handleJumpToGem = (gemId: string) => {
    setFilter('all');
    setHighlightedId(gemId);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(gemId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId(null);
    }, 2000);
  };

  return (
    <section
      id="gemstones"
      className="scroll-mt-24 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col gap-6 mb-8 sm:mb-10">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#686F76]">
                06 · Mineral &amp; Gemstone Finishes
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
                Gemstone Gradients
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
                Ten faceted mineral progressions with full five-stop ramps (0% → 100%) alongside
                ready-to-copy <span className="font-mono text-[13px] text-[#1F1E1C]">from / via / to</span>{' '}
                Tailwind utility shorthand.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              {/* 5-Stop vs 3-Stop Shorthand Mode */}
              <div className="inline-flex items-center gap-2.5">
                <span className="text-xs text-[#686F76] hidden sm:inline">Stops</span>
                <SegmentedControl
                  options={RAMP_MODE_OPTIONS}
                  value={rampMode}
                  onChange={setRampMode}
                  ariaLabel="Gemstone gradient stop density"
                />
              </div>

              {/* Gradient Angle Selector */}
              <div className="inline-flex items-center gap-2.5">
                <span className="text-xs text-[#686F76] hidden sm:inline">Angle</span>
                <SegmentedControl
                  options={ANGLE_OPTIONS}
                  value={angle}
                  onChange={setAngle}
                  ariaLabel="Gemstone gradient angle"
                  mono
                />
              </div>
            </div>
          </div>

          {/* Mineral Family Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SegmentedControl
              options={FILTER_OPTIONS}
              value={filter}
              onChange={setFilter}
              ariaLabel="Filter gemstones by mineral family"
              wrap
            />

            <span className="text-xs text-[#686F76] font-mono tabular-nums">
              Showing {visibleGems.length} of {GEMSTONE_GRADIENTS.length} gemstones
            </span>
          </div>
        </div>

        {/* 10-Gemstone Quick-Jump Index Strip */}
        <div className="mb-10 sm:mb-12">
          <div
            className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-px bg-[#1F1E1C]/[0.08] rounded-xl overflow-hidden border border-[#1F1E1C]/[0.09] shadow-[0_4px_16px_rgba(31,30,28,0.03)]"
            role="list"
            aria-label="Index of all 10 gemstone gradients"
          >
            {GEMSTONE_GRADIENTS.map((gem) => {
              const topInk = getReadableInk(gem.stops[0].hex);
              const bottomInk = getReadableInk(gem.stops[4].hex);
              const isLightTop = topInk === '#1F1E1C';

              return (
                <button
                  key={gem.id}
                  type="button"
                  role="listitem"
                  onClick={() => handleJumpToGem(gem.id)}
                  style={{ background: buildGemstoneGradient(gem, 180, rampMode) }}
                  className={`group relative h-24 sm:h-28 p-2.5 sm:p-3 flex flex-col justify-between text-left cursor-pointer transition-opacity duration-150 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isLightTop
                      ? 'focus-visible:ring-[#1F1E1C]/75'
                      : 'focus-visible:ring-[#F3F1EC]/85'
                  }`}
                  title={`Jump to ${gem.index}. ${gem.name}`}
                >
                  <div
                    style={{ color: topInk }}
                    className="flex items-center justify-between gap-1 font-mono text-[10px] font-medium opacity-80 tabular-nums"
                  >
                    <span>{gem.index}</span>
                    <ArrowDownRight
                      className="w-3 h-3 shrink-0 opacity-0 -translate-x-0.5 -translate-y-0.5 group-hover:opacity-80 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    style={{ color: bottomInk }}
                    className="text-[11px] font-medium leading-tight truncate opacity-95 group-hover:underline underline-offset-2"
                  >
                    {gem.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 10 Gemstone Gradient Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleGems.map((gem) => (
            <GemstoneCard
              key={gem.id}
              gem={gem}
              angle={angle}
              rampMode={rampMode}
              copyFormat={copyFormat}
              isHighlighted={highlightedId === gem.id}
              onCopy={onCopy}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
