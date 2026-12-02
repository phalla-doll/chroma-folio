import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy } from 'lucide-react';
import {
  GradientAngle,
  METALLICS,
  MetallicFinish,
  MetallicGroup,
  MetallicStopPosition,
  buildMetallicGradient,
  formatMetallicStopCopy,
  getMetallicStopValues,
} from '../data/metallics';
import { CopyFormat, getReadableInk } from '../data/palette';
import { PaperContrastReadout, SegmentedControl } from './DesignSystemUI';

interface MetallicShowcaseProps {
  copyFormat: CopyFormat;
  onCopy: (value: string, label: string, hex: string) => void;
}

type MetallicFilter = 'all' | 'lib-1' | 'lib-2' | MetallicGroup;

const ANGLE_OPTIONS: { id: GradientAngle; label: string }[] = [
  { id: 135, label: '135°' },
  { id: 90, label: '90°' },
  { id: 180, label: '180°' },
];

const FILTER_OPTIONS: { id: MetallicFilter; label: string }[] = [
  { id: 'all', label: 'All (20)' },
  { id: 'lib-1', label: 'Library I (10)' },
  { id: 'lib-2', label: 'Library II (10)' },
  { id: 'industrial', label: 'Industrial (11)' },
  { id: 'warm', label: 'Precious & Patina (9)' },
];

interface MetallicCardProps {
  finish: MetallicFinish;
  angle: GradientAngle;
  copyFormat: CopyFormat;
  isHighlighted: boolean;
  onCopy: (value: string, label: string, hex: string) => void;
}

const MetallicCard: React.FC<MetallicCardProps> = ({
  finish,
  angle,
  copyFormat,
  isHighlighted,
  onCopy,
}) => {
  const [selectedPos, setSelectedPos] = useState<MetallicStopPosition>(33);
  const [focusedPos, setFocusedPos] = useState<MetallicStopPosition>(33);
  const [recentCopiedKey, setRecentCopiedKey] = useState<string | null>(null);

  const stopRefs = useRef<Partial<Record<MetallicStopPosition, HTMLButtonElement | null>>>({});
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeStop =
    finish.stops.find((s) => s.position === selectedPos) ?? finish.stops[1];
  const activeVals = getMetallicStopValues(finish, activeStop);
  const gradientCss = buildMetallicGradient(finish, angle);

  // Corner ink accurately computed for 135°, 90°, and 180° linear angles
  const topLeftInk = getReadableInk(finish.stops[0].hex);
  const bottomRightInk = getReadableInk(finish.stops[3].hex);
  const bottomLeftHex =
    angle === 90
      ? finish.stops[0].hex
      : angle === 180
        ? finish.stops[3].hex
        : finish.stops[2].hex;
  const bottomLeftInk = getReadableInk(bottomLeftHex);

  const triggerCopy = (value: string, label: string, hex: string, key: string) => {
    onCopy(value, label, hex);
    setRecentCopiedKey(key);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setRecentCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const handleSelectStop = (pos: MetallicStopPosition) => {
    const stop = finish.stops.find((s) => s.position === pos) ?? finish.stops[0];
    setSelectedPos(pos);
    setFocusedPos(pos);
    triggerCopy(
      formatMetallicStopCopy(finish, stop, copyFormat),
      `${finish.name} ${stop.position}%`,
      stop.hex,
      `stop-${pos}`
    );
  };

  const moveFocusToIndex = (nextIndex: number) => {
    const wrapped = (nextIndex + finish.stops.length) % finish.stops.length;
    const nextPos = finish.stops[wrapped].position;
    setFocusedPos(nextPos);
    stopRefs.current[nextPos]?.focus();
  };

  const handleStopKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    pos: MetallicStopPosition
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
        moveFocusToIndex(finish.stops.length - 1);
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
      id={finish.id}
      className={`scroll-mt-32 rounded-xl bg-[#FAF9F6] border transition-all duration-200 overflow-hidden flex flex-col ${
        isHighlighted
          ? 'border-[#3A4FD1]/65 ring-4 ring-[#3A4FD1]/12'
          : 'border-[#1F1E1C]/[0.085] hover:border-[#1F1E1C]/[0.16] hover:shadow-[0_8px_24px_rgba(31,30,28,0.04)]'
      }`}
    >
      {/* Metallic Specular Gradient Plate */}
      <div
        style={{ background: gradientCss }}
        className="relative p-6 sm:p-7 min-h-[196px] flex flex-col justify-between border-b border-[#1F1E1C]/[0.08]"
      >
        <div className="flex items-start justify-between gap-4">
          <div style={{ color: topLeftInk }} className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium opacity-80">
              <span className="font-mono tabular-nums">{finish.index}/20</span>
              <span aria-hidden="true">·</span>
              <span>Library {finish.library === 1 ? 'I' : 'II'}</span>
              <span aria-hidden="true">·</span>
              <span>{finish.finishType}</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight leading-none">
              {finish.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerCopy(
                `background: ${gradientCss};`,
                `${finish.name} Gradient (${angle}°)`,
                finish.stops[1].hex,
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
            className="font-mono text-xs opacity-85 tabular-nums truncate"
          >
            0% → 33% → 67% → 100%
          </span>
          <span
            style={{ color: bottomRightInk }}
            className="font-mono text-xs opacity-85 shrink-0 tabular-nums truncate"
          >
            {finish.token}
          </span>
        </div>
      </div>

      {/* Interactive 4-Stop Ramp */}
      <div className="p-6 sm:px-7 sm:py-5">
        <div className="flex items-center justify-between gap-3 text-xs text-[#686F76] mb-3.5">
          <span>Gradient Stops</span>
          <span className="font-mono text-[11px] tabular-nums">
            {activeStop.label} · {activeStop.position}%
          </span>
        </div>

        <div
          className="grid grid-cols-4 gap-1.5 -mx-1.5"
          role="radiogroup"
          aria-label={`${finish.name} metallic gradient stops. Use arrow keys to navigate and Enter to copy.`}
        >
          {finish.stops.map((stop, idx) => {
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
                aria-label={`${finish.name} ${stop.position}% ${stop.label}, ${stop.hex}`}
                tabIndex={isFocused ? 0 : -1}
                onFocus={() => setFocusedPos(stop.position)}
                onKeyDown={(e) => handleStopKeyDown(e, idx, stop.position)}
                onClick={() => handleSelectStop(stop.position)}
                className={`group flex flex-col items-start gap-2 p-1.5 rounded-[10px] border transition-all duration-150 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/60 focus-visible:ring-offset-1 focus-visible:ring-offset-[#FAF9F6] ${
                  isSelected
                    ? 'bg-[#F3F1EC] border-[#1F1E1C]/[0.14] shadow-[0_2px_6px_rgba(31,30,28,0.06)]'
                    : 'bg-transparent border-transparent hover:bg-[#F3F1EC]/75 hover:border-[#1F1E1C]/[0.08]'
                }`}
                title={`Copy ${finish.name} ${stop.position}% (${stop.hex})`}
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
                  <div className="flex items-center justify-between gap-1 font-mono text-[11px] tabular-nums">
                    <span
                      className={
                        isSelected
                          ? 'font-semibold text-[#1F1E1C]'
                          : 'text-[#54524E] group-hover:text-[#1F1E1C]'
                      }
                    >
                      {stop.position}%
                    </span>
                    <span
                      className={`text-[10px] hidden sm:inline truncate ${
                        isSelected ? 'text-[#54524E]' : 'text-[#686F76]'
                      }`}
                    >
                      {stop.label}
                    </span>
                  </div>
                  <div
                    className={`font-mono text-[11px] tabular-nums truncate mt-0.5 transition-colors ${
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

export const MetallicShowcase: React.FC<MetallicShowcaseProps> = ({
  copyFormat,
  onCopy,
}) => {
  const [filter, setFilter] = useState<MetallicFilter>('all');
  const [angle, setAngle] = useState<GradientAngle>(135);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const visibleMetallics = METALLICS.filter((m) => {
    if (filter === 'all') return true;
    if (filter === 'lib-1') return m.library === 1;
    if (filter === 'lib-2') return m.library === 2;
    return m.group === filter;
  });

  const handleJumpToMetal = (metalId: string) => {
    setFilter('all');
    setHighlightedId(metalId);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(metalId);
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
      id="metallics"
      className="scroll-mt-24 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col gap-6 mb-8 sm:mb-10">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#686F76]">
                02 · Specular Material Finishes
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
                Metallic Gradients
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
                Twenty four-stop metallic material ramps (0%, 33%, 67%, 100%) spanning Library I
                classics and Library II rare alloys—ready to copy as CSS gradients or individual
                color stops.
              </p>
            </div>

            {/* Gradient Angle Selector */}
            <div className="inline-flex items-center gap-2.5 self-start xl:self-auto">
              <span className="text-xs text-[#686F76] hidden sm:inline">Angle</span>
              <SegmentedControl
                options={ANGLE_OPTIONS}
                value={angle}
                onChange={setAngle}
                ariaLabel="Metallic gradient angle"
                mono
              />
            </div>
          </div>

          {/* Material & Library Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SegmentedControl
              options={FILTER_OPTIONS}
              value={filter}
              onChange={setFilter}
              ariaLabel="Filter metallic finishes"
              wrap
            />

            <span className="text-xs text-[#686F76] font-mono tabular-nums">
              Showing {visibleMetallics.length} of {METALLICS.length} finishes
            </span>
          </div>
        </div>

        {/* 20-Metal Quick-Jump Specular Strip */}
        <div className="mb-10 sm:mb-12">
          <div
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-px bg-[#1F1E1C]/[0.08] rounded-xl overflow-hidden border border-[#1F1E1C]/[0.09] shadow-[0_4px_16px_rgba(31,30,28,0.03)]"
            role="list"
            aria-label="Index of all 20 metallic gradient finishes"
          >
            {METALLICS.map((finish) => {
              const topInk = getReadableInk(finish.stops[0].hex);
              const bottomInk = getReadableInk(finish.stops[3].hex);
              const isLightTop = topInk === '#1F1E1C';

              return (
                <button
                  key={finish.id}
                  type="button"
                  role="listitem"
                  onClick={() => handleJumpToMetal(finish.id)}
                  style={{ background: buildMetallicGradient(finish, 180) }}
                  className={`group relative h-24 sm:h-28 p-2.5 sm:p-3 flex flex-col justify-between text-left cursor-pointer transition-opacity duration-150 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isLightTop
                      ? 'focus-visible:ring-[#1F1E1C]/75'
                      : 'focus-visible:ring-[#F3F1EC]/85'
                  }`}
                  title={`Jump to ${finish.index}. ${finish.name} (Library ${finish.library === 1 ? 'I' : 'II'})`}
                >
                  <div
                    style={{ color: topInk }}
                    className="flex items-center justify-between gap-1 font-mono text-[10px] font-medium opacity-80 tabular-nums"
                  >
                    <span>
                      {finish.index} · {finish.library === 1 ? 'I' : 'II'}
                    </span>
                    <ArrowDownRight
                      className="w-3 h-3 shrink-0 opacity-0 -translate-x-0.5 -translate-y-0.5 group-hover:opacity-80 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <div style={{ color: bottomInk }} className="min-w-0">
                    <div className="text-[11px] font-medium leading-tight truncate opacity-95 group-hover:underline underline-offset-2">
                      {finish.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleMetallics.map((finish) => (
            <MetallicCard
              key={finish.id}
              finish={finish}
              angle={angle}
              copyFormat={copyFormat}
              isHighlighted={highlightedId === finish.id}
              onCopy={onCopy}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
