import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import {
  BlendAngle,
  BlendMood,
  BlendRenderStyle,
  BlendStopPosition,
  GRADIENT_BLENDS,
  GradientBlend,
  buildBlendBackground,
  formatBlendStopCopy,
  getBlendStopValues,
} from '../data/blends';
import { CopyFormat, getReadableInk } from '../data/palette';
import { GradientStopTile, PaperContrastReadout, SegmentedControl } from './DesignSystemUI';
import {
  CopyButtonContent,
  NumberPopIn,
  useAvatarGroupHover,
} from './TransitionPrimitives';

interface BlendShowcaseProps {
  copyFormat: CopyFormat;
  onCopy: (value: string, label: string, hex: string) => void;
}

type BlendFilter = 'all' | BlendMood;

const STYLE_OPTIONS: { id: BlendRenderStyle; label: string }[] = [
  { id: 'mesh', label: 'Mesh' },
  { id: 'linear', label: 'Linear' },
];

const ANGLE_OPTIONS: { id: BlendAngle; label: string }[] = [
  { id: 135, label: '135°' },
  { id: 90, label: '90°' },
  { id: 180, label: '180°' },
];

const FILTER_OPTIONS: { id: BlendFilter; label: string }[] = [
  { id: 'all', label: 'All (11)' },
  { id: 'luminous', label: 'Pastel & Luminous (3)' },
  { id: 'nature', label: 'Nature & Mineral (4)' },
  { id: 'warm', label: 'Warm & Neutral (4)' },
];

interface BlendCardProps {
  blend: GradientBlend;
  renderStyle: BlendRenderStyle;
  angle: BlendAngle;
  copyFormat: CopyFormat;
  isHighlighted: boolean;
  onCopy: (value: string, label: string, hex: string) => void;
}

const BlendCard: React.FC<BlendCardProps> = ({
  blend,
  renderStyle,
  angle,
  copyFormat,
  isHighlighted,
  onCopy,
}) => {
  const [selectedPos, setSelectedPos] = useState<BlendStopPosition>(33);
  const [focusedPos, setFocusedPos] = useState<BlendStopPosition>(33);
  const [recentCopiedKey, setRecentCopiedKey] = useState<string | null>(null);

  const stopRefs = useRef<Partial<Record<BlendStopPosition, HTMLButtonElement | null>>>({});
  const copyTimerRef = useRef<number | null>(null);
  const {
    groupRef: rampGroupRef,
    onItemEnter: onRampItemEnter,
    onGroupLeave: onRampGroupLeave,
  } = useAvatarGroupHover<HTMLDivElement>();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeStop = blend.stops.find((s) => s.position === selectedPos) ?? blend.stops[1];
  const activeVals = getBlendStopValues(blend, activeStop);
  const backgroundCss = buildBlendBackground(blend, renderStyle, angle);

  // Stop 0 anchors top-left and Stop 3 anchors bottom-right in both Mesh and Linear modes
  const topLeftInk = getReadableInk(blend.stops[0].hex);
  const bottomRightInk = getReadableInk(blend.stops[3].hex);
  const bottomLeftHex =
    renderStyle === 'mesh'
      ? blend.stops[2].hex
      : angle === 90
        ? blend.stops[0].hex
        : angle === 180
          ? blend.stops[3].hex
          : blend.stops[2].hex;
  const bottomLeftInk = getReadableInk(bottomLeftHex);

  const triggerCopy = (value: string, label: string, hex: string, key: string) => {
    onCopy(value, label, hex);
    setRecentCopiedKey(key);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setRecentCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const handleSelectStop = (pos: BlendStopPosition) => {
    const stop = blend.stops.find((s) => s.position === pos) ?? blend.stops[0];
    setSelectedPos(pos);
    setFocusedPos(pos);
    triggerCopy(
      formatBlendStopCopy(blend, stop, copyFormat),
      `${blend.name} ${stop.label}`,
      stop.hex,
      `stop-${pos}`
    );
  };

  const moveFocusToIndex = (nextIndex: number) => {
    const wrapped = (nextIndex + blend.stops.length) % blend.stops.length;
    const nextPos = blend.stops[wrapped].position;
    setFocusedPos(nextPos);
    stopRefs.current[nextPos]?.focus();
  };

  const handleStopKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    pos: BlendStopPosition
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
        moveFocusToIndex(blend.stops.length - 1);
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
      id={blend.id}
      className={`scroll-mt-32 rounded-xl bg-[#FAF9F6] border transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] overflow-hidden flex flex-col ${
        isHighlighted
          ? 'border-[#3A4FD1]/65 ring-4 ring-[#3A4FD1]/12'
          : 'border-[#1F1E1C]/[0.085] hover:border-[#1F1E1C]/[0.16] hover:shadow-[0_8px_24px_rgba(31,30,28,0.04)]'
      }`}
    >
      {/* Ambient / Linear Gradient Plate */}
      <div
        style={{ background: backgroundCss }}
        className="relative p-6 sm:p-7 min-h-[196px] flex flex-col justify-between border-b border-[#1F1E1C]/[0.08]"
      >
        <div className="flex items-start justify-between gap-4">
          <div style={{ color: topLeftInk }} className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium opacity-80">
              <span className="font-mono tabular-nums">{blend.index}/11</span>
              <span aria-hidden="true">·</span>
              <span>{blend.moodLabel}</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight leading-none">
              {blend.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerCopy(
                `background: ${backgroundCss};`,
                `${blend.name} (${renderStyle === 'mesh' ? 'Mesh CSS' : `${angle}° Linear`})`,
                blend.stops[1].hex,
                'gradient'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1F1E1C]/80 hover:bg-[#1F1E1C]/92 text-[#F3F1EC] backdrop-blur-sm ring-1 ring-inset ring-white/14 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F1EC]/85"
          >
            <CopyButtonContent
              copied={recentCopiedKey === 'gradient'}
              idleLabel="Copy CSS"
              copiedLabel="Copied CSS"
              checkClassName="text-[#AEC5AB]"
            />
          </button>
        </div>

        <div className="mt-9 flex items-end justify-between gap-4">
          <span
            style={{ color: bottomLeftInk }}
            className="font-mono text-xs opacity-85 whitespace-nowrap"
          >
            {renderStyle === 'mesh' ? '4-Point Mesh' : `Linear ${angle}°`}
          </span>
          <span
            style={{ color: bottomRightInk }}
            className="font-mono text-xs opacity-85 shrink-0 tabular-nums truncate"
          >
            {blend.token}
          </span>
        </div>
      </div>

      {/* Interactive 4-Color Stop Ramp */}
      <div className="p-6 sm:px-7 sm:py-5">
        <div className="flex items-center justify-between gap-3 text-xs text-[#686F76] mb-3.5">
          <span>Blend Stops</span>
          <span className="font-mono text-[11px] tabular-nums">
            {activeStop.label} · {activeStop.position}%
          </span>
        </div>

        <div
          ref={rampGroupRef}
          onMouseLeave={onRampGroupLeave}
          style={
            {
              '--avatar-lift': '-3px',
              '--avatar-scale': '1.03',
            } as React.CSSProperties
          }
          className="grid grid-cols-4 gap-1.5 -mx-1.5"
          role="radiogroup"
          aria-label={`${blend.name} gradient stops. Use arrow keys to navigate and Enter to copy.`}
        >
          {blend.stops.map((stop, idx) => {
            const isSelected = stop.position === selectedPos;
            const isFocused = stop.position === focusedPos;
            const isDarkStop = getReadableInk(stop.hex) === '#F3F1EC';

            return (
              <GradientStopTile
                key={stop.position}
                buttonRef={(el) => {
                  stopRefs.current[stop.position] = el;
                }}
                hex={stop.hex}
                isSelected={isSelected}
                isFocused={isFocused}
                isDarkStop={isDarkStop}
                ariaLabel={`${blend.name} ${stop.label} ${stop.position}%, ${stop.hex}`}
                title={`Copy ${blend.name} ${stop.label} (${stop.hex})`}
                primaryLabel={`${stop.position}%`}
                secondaryLabel={stop.label}
                className="t-avatar"
                onMouseEnter={() => onRampItemEnter(idx)}
                onFocus={() => setFocusedPos(stop.position)}
                onKeyDown={(e) => handleStopKeyDown(e, idx, stop.position)}
                onClick={() => handleSelectStop(stop.position)}
              />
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

export const BlendShowcase: React.FC<BlendShowcaseProps> = ({ copyFormat, onCopy }) => {
  const [filter, setFilter] = useState<BlendFilter>('all');
  const [renderStyle, setRenderStyle] = useState<BlendRenderStyle>('mesh');
  const [angle, setAngle] = useState<BlendAngle>(135);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const visibleBlends =
    filter === 'all' ? GRADIENT_BLENDS : GRADIENT_BLENDS.filter((b) => b.mood === filter);

  const handleJumpToBlend = (blendId: string) => {
    setFilter('all');
    setHighlightedId(blendId);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(blendId);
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
      id="blends"
      className="scroll-mt-24 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col gap-6 mb-8 sm:mb-10">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#686F76]">
                05 · Ambient &amp; Mesh Palettes
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
                Gradient Blends
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
                Eleven curated four-color palettes spanning luminous pastels, coastal minerals,
                and warm earth tones—switch between soft CSS radial meshes and crisp linear
                ramps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              {/* Render Style Switch */}
              <div className="inline-flex items-center gap-2.5">
                <span className="text-xs text-[#686F76] hidden sm:inline">Style</span>
                <SegmentedControl
                  options={STYLE_OPTIONS}
                  value={renderStyle}
                  onChange={setRenderStyle}
                  ariaLabel="Gradient blend style"
                />
              </div>

              {/* Angle Selector (active in Linear mode) */}
              <div
                aria-hidden={renderStyle !== 'linear'}
                inert={renderStyle !== 'linear' || undefined}
                className={`inline-flex items-center overflow-hidden transition-[max-width] duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
                  renderStyle === 'linear' ? 'max-w-[260px]' : 'max-w-0 pointer-events-none'
                }`}
              >
                <div
                  data-open={renderStyle === 'linear' ? 'true' : 'false'}
                  style={{ '--panel-translate-y': 'var(--distance-base)' } as React.CSSProperties}
                  className="t-panel-slide inline-flex items-center gap-2.5 whitespace-nowrap"
                >
                  <span className="text-xs text-[#686F76] hidden sm:inline">Angle</span>
                  <SegmentedControl
                    options={ANGLE_OPTIONS}
                    value={angle}
                    onChange={setAngle}
                    ariaLabel="Blend linear angle"
                    mono
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mood Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SegmentedControl
              options={FILTER_OPTIONS}
              value={filter}
              onChange={setFilter}
              ariaLabel="Filter gradient blends by mood"
              wrap
            />

            <span className="text-xs text-[#686F76] font-mono tabular-nums">
              Showing <NumberPopIn value={String(visibleBlends.length)} /> of{' '}
              {GRADIENT_BLENDS.length} blends
            </span>
          </div>
        </div>

        {/* 11-Blend Quick-Jump Palette Strip */}
        <div className="mb-10 sm:mb-12">
          <div
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-px bg-[#EAE6DD] rounded-xl overflow-hidden border border-[#1F1E1C]/[0.09] shadow-[0_4px_16px_rgba(31,30,28,0.03)]"
            role="list"
            aria-label="Index of all 11 ambient gradient blends"
          >
            {GRADIENT_BLENDS.map((blend) => {
              const topInk = getReadableInk(blend.stops[0].hex);
              const bottomInk = getReadableInk(blend.stops[3].hex);
              const isLightTop = topInk === '#1F1E1C';

              return (
                <button
                  key={blend.id}
                  type="button"
                  role="listitem"
                  onClick={() => handleJumpToBlend(blend.id)}
                  style={{ background: buildBlendBackground(blend, renderStyle, 180) }}
                  className={`group relative h-24 sm:h-28 p-2.5 flex flex-col justify-between text-left cursor-pointer transition-opacity duration-150 hover:opacity-95 last:col-span-2 sm:last:col-span-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isLightTop
                      ? 'focus-visible:ring-[#1F1E1C]/75'
                      : 'focus-visible:ring-[#F3F1EC]/85'
                  }`}
                  title={`Jump to ${blend.index}. ${blend.name}`}
                >
                  <div
                    style={{ color: topInk }}
                    className="flex items-center justify-between gap-1 font-mono text-[10px] font-medium opacity-80 tabular-nums"
                  >
                    <span>{blend.index}</span>
                    <ArrowDownRight
                      className="w-3 h-3 shrink-0 opacity-0 -translate-x-0.5 -translate-y-0.5 group-hover:opacity-80 group-hover:translate-x-0 group-hover:translate-y-0 transition-[opacity,transform] duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    style={{ color: bottomInk }}
                    className="text-[11px] font-medium leading-tight truncate opacity-95 group-hover:underline underline-offset-2"
                  >
                    {blend.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 11 Gradient Blend Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleBlends.map((blend) => (
            <BlendCard
              key={blend.id}
              blend={blend}
              renderStyle={renderStyle}
              angle={angle}
              copyFormat={copyFormat}
              isHighlighted={highlightedId === blend.id}
              onCopy={onCopy}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
