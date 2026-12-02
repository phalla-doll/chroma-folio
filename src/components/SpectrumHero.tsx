import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy } from 'lucide-react';
import {
  ColorFamily,
  CopyFormat,
  PALETTE,
  SHADE_STEPS,
  formatCopyValue,
  getReadableInk,
} from '../data/palette';
import { IconSwap } from './TransitionPrimitives';

interface SpectrumHeroProps {
  copyFormat: CopyFormat;
  onCopy: (value: string, label: string, hex: string) => void;
  onSelectFamily: (familyId: string) => void;
}

export const SpectrumHero: React.FC<SpectrumHeroProps> = ({
  copyFormat,
  onCopy,
  onSelectFamily,
}) => {
  const [hoveredId, setHoveredId] = useState<string>(PALETTE[4].id); // Default spotlight: Indigo
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bandRefs = useRef<Partial<Record<string, HTMLDivElement | null>>>({});
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeFamily: ColorFamily =
    PALETTE.find((c) => c.id === hoveredId) ?? PALETTE[0];
  const isCopied = copiedId === activeFamily.id;

  const handleBandCopy = (e: React.MouseEvent, family: ColorFamily) => {
    e.stopPropagation();
    const val = formatCopyValue(family, family.mainShade, copyFormat);
    onCopy(val, `${family.name} ${family.mainShade}`, family.mainHex);
    setCopiedId(family.id);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === family.id ? null : prev));
    }, 1400);
  };

  const handleBandKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, index: number, familyId: string) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = PALETTE[(index + 1) % PALETTE.length];
      setHoveredId(next.id);
      bandRefs.current[next.id]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = PALETTE[(index - 1 + PALETTE.length) % PALETTE.length];
      setHoveredId(prev.id);
      bandRefs.current[prev.id]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setHoveredId(PALETTE[0].id);
      bandRefs.current[PALETTE[0].id]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = PALETTE[PALETTE.length - 1];
      setHoveredId(last.id);
      bandRefs.current[last.id]?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectFamily(familyId);
    }
  };

  return (
    <section id="top" className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-[#1F1E1C]/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#686F76] mb-5">
              <span>Color Architecture</span>
              <span aria-hidden="true">·</span>
              <span>10 Scales, 100 Shades</span>
              <span aria-hidden="true">·</span>
              <span>WCAG Verified</span>
              <span aria-hidden="true">·</span>
              <a
                href="https://manthaa.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3A4FD1] hover:underline underline-offset-4"
              >
                Curated by Mantha
              </a>
            </div>

            <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#1F1E1C] [text-wrap:balance]">
              A quiet, tactile ten-color design system.
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#54524E] max-w-[58ch]">
              Grounded in warm archival Paper and Stone neutrals, anchored by deep Graphite ink,
              and balanced with six measured chromatic scales for interface hierarchy, semantic
              clarity, and effortless legibility.
            </p>
          </div>

          {/* Right editorial readout synced to hovered spectrum plate */}
          <div className="lg:col-span-5 lg:pb-1">
            <div className="border-t border-[#1F1E1C]/[0.09] pt-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <span
                    className="w-12 h-12 rounded-lg ring-1 ring-inset ring-[#1F1E1C]/10 shrink-0 mt-0.5 transition-colors duration-150"
                    style={{ backgroundColor: activeFamily.mainHex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#686F76]">
                      <span className="font-mono tabular-nums">{activeFamily.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeFamily.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{activeFamily.token}</span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span className="font-serif text-2xl text-[#1F1E1C] leading-none">
                        {activeFamily.name}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#1F1E1C] tabular-nums">
                        {activeFamily.mainHex}
                      </span>
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-[#686F76] tabular-nums truncate">
                      oklch({activeFamily.mainOklch}) · rgb({activeFamily.mainRgb})
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleBandCopy(e, activeFamily)}
                  className={`inline-flex items-center justify-center p-2.5 rounded-lg border bg-[#FAF9F6] transition-[color,background-color,border-color,box-shadow] duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] ${
                    isCopied
                      ? 'border-[#445941]/35 text-[#2E482C] shadow-[0_2px_6px_rgba(31,30,28,0.05)]'
                      : 'border-[#1F1E1C]/[0.09] text-[#1F1E1C] hover:border-[#1F1E1C]/[0.20] hover:bg-[#FAF9F6] hover:shadow-[0_2px_6px_rgba(31,30,28,0.05)]'
                  }`}
                  aria-label={
                    isCopied
                      ? `Copied ${activeFamily.name} ${activeFamily.mainShade}`
                      : `Copy ${activeFamily.name} ${activeFamily.mainShade}`
                  }
                  title={
                    isCopied
                      ? `Copied ${activeFamily.name} ${activeFamily.mainShade}`
                      : `Copy ${activeFamily.name} ${activeFamily.mainShade}`
                  }
                >
                  <IconSwap
                    state={isCopied ? 'b' : 'a'}
                    iconA={<Copy className="w-4 h-4" />}
                    iconB={<Check className="w-4 h-4 stroke-[2.25] text-[#445941]" />}
                  />
                </button>
              </div>

              {/* 10-step mini ramp preview of hovered family */}
              <div
                className="mt-4 grid grid-cols-10 h-2.5 rounded-sm overflow-hidden ring-1 ring-inset ring-[#1F1E1C]/10"
                aria-hidden="true"
              >
                {SHADE_STEPS.map((step) => (
                  <span
                    key={step}
                    style={{ backgroundColor: activeFamily.shades[step] }}
                    className="h-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 10-band architectural spectrum ribbon */}
        <div className="mt-12 sm:mt-14">
          <div
            className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-px bg-[#1F1E1C]/[0.07] rounded-xl overflow-hidden border border-[#1F1E1C]/[0.09] shadow-[0_6px_20px_rgba(31,30,28,0.035)]"
            role="listbox"
            aria-label="Ten core palette colors. Use arrow keys to browse and Enter to jump to a specimen card."
          >
            {PALETTE.map((family, index) => {
              const ink = getReadableInk(family.mainHex);
              const isLightBand = ink === '#1F1E1C';
              const isActive = family.id === hoveredId;

              return (
                <div
                  key={family.id}
                  ref={(el) => {
                    bandRefs.current[family.id] = el;
                  }}
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setHoveredId(family.id)}
                  onFocus={() => setHoveredId(family.id)}
                  onClick={() => onSelectFamily(family.id)}
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(e) => handleBandKeyDown(e, index, family.id)}
                  style={{ backgroundColor: family.mainHex, color: ink }}
                  className={`group relative h-28 sm:h-36 lg:h-40 p-4 flex flex-col justify-between cursor-pointer transition-opacity duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isLightBand
                      ? 'focus-visible:ring-[#1F1E1C]/75'
                      : 'focus-visible:ring-[#F3F1EC]/85'
                  }`}
                >
                  {/* Delicate active top hairline indicator */}
                  <span
                    style={{ backgroundColor: ink }}
                    className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-150 ${
                      isActive ? 'opacity-75' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] opacity-75 tabular-nums">
                      {family.index}
                    </span>
                    <ArrowDownRight
                      className={`w-3.5 h-3.5 shrink-0 transition-[opacity,transform] duration-150 ${
                        isActive
                          ? 'opacity-95 translate-x-0 translate-y-0'
                          : 'opacity-0 -translate-x-0.5 -translate-y-0.5 group-hover:opacity-80 group-hover:translate-x-0 group-hover:translate-y-0'
                      }`}
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="text-sm font-semibold leading-tight tracking-tight truncate">
                      {family.name}
                    </div>
                    <div className="text-[11px] opacity-75 mt-0.5 truncate">{family.role}</div>
                    <div className="font-mono text-[11px] opacity-85 mt-2 tabular-nums truncate">
                      {family.mainHex}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#686F76]">
            <span>
              Hover to preview each chromatic scale · Select any plate to jump to its 50–900
              specimen.
            </span>
            <span className="font-mono tabular-nums text-[#686F76]">
              50 → 900 · 10 steps per scale
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
