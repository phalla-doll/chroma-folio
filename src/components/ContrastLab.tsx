import React from 'react';
import { ArrowLeftRight, CheckCircle2, ChevronDown, XCircle } from 'lucide-react';
import {
  PALETTE,
  SHADE_STEPS,
  ShadeStep,
  getContrastRatio,
  getReadableInk,
} from '../data/palette';
import {
  ColorVisionMode,
  getColorVisionOption,
  simulateHex,
} from '../utils/colorVision';
import {
  IconSwap,
  NumberPopIn,
  TextSwap,
  useAvatarGroupHover,
} from './TransitionPrimitives';

export interface PairingSelection {
  familyId: string;
  shade: ShadeStep;
}

interface ContrastLabProps {
  background: PairingSelection;
  foreground: PairingSelection;
  visionMode?: ColorVisionMode;
  onChangeBackground: (next: PairingSelection) => void;
  onChangeForeground: (next: PairingSelection) => void;
}

interface PresetPair {
  label: string;
  bg: PairingSelection;
  fg: PairingSelection;
}

const PRESETS: PresetPair[] = [
  {
    label: 'Ink on Paper',
    bg: { familyId: 'paper', shade: 50 },
    fg: { familyId: 'graphite', shade: 900 },
  },
  {
    label: 'Paper on Indigo',
    bg: { familyId: 'indigo', shade: 600 },
    fg: { familyId: 'paper', shade: 50 },
  },
  {
    label: 'Ink on Stone',
    bg: { familyId: 'stone', shade: 200 },
    fg: { familyId: 'graphite', shade: 900 },
  },
  {
    label: 'Muted on Paper',
    bg: { familyId: 'paper', shade: 50 },
    fg: { familyId: 'slate', shade: 600 },
  },
  {
    label: 'Paper on Crimson',
    bg: { familyId: 'crimson', shade: 600 },
    fg: { familyId: 'paper', shade: 50 },
  },
  {
    label: 'Sage on Tint',
    bg: { familyId: 'sage', shade: 100 },
    fg: { familyId: 'sage', shade: 800 },
  },
];

export const ContrastLab: React.FC<ContrastLabProps> = ({
  background,
  foreground,
  visionMode = 'normal',
  onChangeBackground,
  onChangeForeground,
}) => {
  const {
    groupRef: bgRampRef,
    onItemEnter: onBgRampEnter,
    onGroupLeave: onBgRampLeave,
  } = useAvatarGroupHover<HTMLDivElement>();
  const {
    groupRef: fgRampRef,
    onItemEnter: onFgRampEnter,
    onGroupLeave: onFgRampLeave,
  } = useAvatarGroupHover<HTMLDivElement>();

  const bgFamily = PALETTE.find((c) => c.id === background.familyId) ?? PALETTE[0];
  const fgFamily = PALETTE.find((c) => c.id === foreground.familyId) ?? PALETTE[3];

  const bgHex = bgFamily.shades[background.shade];
  const fgHex = fgFamily.shades[foreground.shade];
  const ratio = getContrastRatio(bgHex, fgHex);
  const simulatedRatio =
    visionMode !== 'normal'
      ? getContrastRatio(simulateHex(bgHex, visionMode), simulateHex(fgHex, visionMode))
      : null;
  const activeVisionLabel =
    visionMode !== 'normal' ? getColorVisionOption(visionMode).shortLabel : null;

  const checks = [
    { label: 'Normal Text (AA)', threshold: 4.5, pass: ratio >= 4.5 },
    { label: 'Normal Text (AAA)', threshold: 7.0, pass: ratio >= 7.0 },
    { label: 'Large Text (AA)', threshold: 3.0, pass: ratio >= 3.0 },
    { label: 'UI Controls (AA)', threshold: 3.0, pass: ratio >= 3.0 },
  ];

  const handleSwap = () => {
    onChangeBackground(foreground);
    onChangeForeground(background);
  };

  return (
    <section id="contrast" className="scroll-mt-24 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium text-[#686F76]">07 · Accessibility & Pairing</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
              Contrast Lab
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
              Test any of the 100 shades as foreground ink or surface background with live WCAG
              2.1 relative luminance verification.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 shrink-0">
            {PRESETS.map((preset) => {
              const pBgFamily = PALETTE.find((c) => c.id === preset.bg.familyId) ?? PALETTE[0];
              const pFgFamily = PALETTE.find((c) => c.id === preset.fg.familyId) ?? PALETTE[3];
              const pBgHex = pBgFamily.shades[preset.bg.shade];
              const pFgHex = pFgFamily.shades[preset.fg.shade];

              const isCurrent =
                preset.bg.familyId === background.familyId &&
                preset.bg.shade === background.shade &&
                preset.fg.familyId === foreground.familyId &&
                preset.fg.shade === foreground.shade;

              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => {
                    onChangeBackground(preset.bg);
                    onChangeForeground(preset.fg);
                  }}
                  className={`inline-flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] ${
                    isCurrent
                      ? 'bg-[#1F1E1C] text-[#F3F1EC] border-[#1F1E1C]'
                      : 'bg-[#FAF9F6] text-[#54524E] border-[#1F1E1C]/[0.085] hover:border-[#1F1E1C]/30 hover:text-[#1F1E1C]'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                      isCurrent
                        ? 'ring-1 ring-inset ring-white/25'
                        : 'ring-1 ring-inset ring-[#1F1E1C]/15'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${pBgHex} 50%, ${pFgHex} 50%)`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column */}
          <div className="lg:col-span-5 rounded-xl bg-[#FAF9F6] border border-[#1F1E1C]/[0.085] p-6 sm:p-7 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Background Picker */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label
                    htmlFor="bg-family-select"
                    className="text-xs font-semibold text-[#1F1E1C]"
                  >
                    Background Surface
                  </label>
                  <span className="font-mono text-xs text-[#686F76] tabular-nums">
                    --{bgFamily.id}-{background.shade} · {bgHex}
                  </span>
                </div>

                <div className="relative flex items-center">
                  <span
                    className="absolute left-3 w-3.5 h-3.5 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 pointer-events-none"
                    style={{ backgroundColor: bgHex }}
                    aria-hidden="true"
                  />
                  <select
                    id="bg-family-select"
                    value={background.familyId}
                    onChange={(e) => {
                      const nextFam = PALETTE.find((c) => c.id === e.target.value) ?? PALETTE[0];
                      onChangeBackground({
                        familyId: nextFam.id,
                        shade: nextFam.mainShade,
                      });
                    }}
                    className="w-full h-10 pl-9 pr-9 rounded-lg bg-[#F3F1EC] border border-[#1F1E1C]/[0.10] hover:border-[#1F1E1C]/[0.22] text-sm text-[#1F1E1C] appearance-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:border-[#3A4FD1]/60"
                  >
                    {PALETTE.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.role})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#686F76] absolute right-3 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Direct 10-step shade scrubber */}
                <div
                  ref={bgRampRef}
                  onMouseLeave={onBgRampLeave}
                  style={
                    {
                      '--avatar-lift': '-2.5px',
                      '--avatar-scale': '1.03',
                    } as React.CSSProperties
                  }
                  className="mt-3 grid grid-cols-5 sm:grid-cols-10 gap-1 sm:gap-0.5 sm:-mx-1"
                  role="group"
                  aria-label="Background shade steps"
                >
                  {SHADE_STEPS.map((s, idx) => {
                    const isSelected = s === background.shade;
                    const hex = bgFamily.shades[s];
                    const ink = getReadableInk(hex);
                    const isDark = ink === '#F3F1EC';

                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => onBgRampEnter(idx)}
                        onClick={() => onChangeBackground({ ...background, shade: s })}
                        className={`t-avatar group flex flex-col items-center gap-1 p-1 rounded-[7px] border transition-[background-color,border-color,box-shadow] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/60 ${
                          isSelected
                            ? 'bg-[#F3F1EC] border-[#1F1E1C]/[0.15] shadow-[0_1px_3px_rgba(31,30,28,0.06)]'
                            : 'bg-transparent border-transparent hover:bg-[#F3F1EC]/75 hover:border-[#1F1E1C]/[0.08]'
                        }`}
                        title={`${bgFamily.name} ${s} (${hex})`}
                      >
                        <span
                          style={{ backgroundColor: hex }}
                          className={`w-full h-6 rounded-[4px] flex items-center justify-center transition-shadow duration-150 ${
                            isDark
                              ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.24)]'
                              : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.10)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(31,30,28,0.24)]'
                          }`}
                        >
                          {isSelected && (
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: ink }}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span
                          className={`font-mono text-[10px] sm:text-[9px] tabular-nums leading-none ${
                            isSelected
                              ? 'text-[#1F1E1C] font-semibold'
                              : 'text-[#686F76] group-hover:text-[#1F1E1C]'
                          }`}
                        >
                          {s}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1F1E1C]/[0.10] bg-[#F3F1EC] hover:bg-[#EFEBE2] hover:border-[#1F1E1C]/[0.18] text-xs font-medium text-[#1F1E1C] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>Swap Foreground & Background</span>
                </button>
              </div>

              {/* Foreground Picker */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label
                    htmlFor="fg-family-select"
                    className="text-xs font-semibold text-[#1F1E1C]"
                  >
                    Foreground Ink
                  </label>
                  <span className="font-mono text-xs text-[#686F76] tabular-nums">
                    --{fgFamily.id}-{foreground.shade} · {fgHex}
                  </span>
                </div>

                <div className="relative flex items-center">
                  <span
                    className="absolute left-3 w-3.5 h-3.5 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 pointer-events-none"
                    style={{ backgroundColor: fgHex }}
                    aria-hidden="true"
                  />
                  <select
                    id="fg-family-select"
                    value={foreground.familyId}
                    onChange={(e) => {
                      const nextFam = PALETTE.find((c) => c.id === e.target.value) ?? PALETTE[3];
                      onChangeForeground({
                        familyId: nextFam.id,
                        shade: nextFam.mainShade,
                      });
                    }}
                    className="w-full h-10 pl-9 pr-9 rounded-lg bg-[#F3F1EC] border border-[#1F1E1C]/[0.10] hover:border-[#1F1E1C]/[0.22] text-sm text-[#1F1E1C] appearance-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:border-[#3A4FD1]/60"
                  >
                    {PALETTE.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.role})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#686F76] absolute right-3 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Direct 10-step shade scrubber */}
                <div
                  ref={fgRampRef}
                  onMouseLeave={onFgRampLeave}
                  style={
                    {
                      '--avatar-lift': '-2.5px',
                      '--avatar-scale': '1.03',
                    } as React.CSSProperties
                  }
                  className="mt-3 grid grid-cols-5 sm:grid-cols-10 gap-1 sm:gap-0.5 sm:-mx-1"
                  role="group"
                  aria-label="Foreground shade steps"
                >
                  {SHADE_STEPS.map((s, idx) => {
                    const isSelected = s === foreground.shade;
                    const hex = fgFamily.shades[s];
                    const ink = getReadableInk(hex);
                    const isDark = ink === '#F3F1EC';

                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => onFgRampEnter(idx)}
                        onClick={() => onChangeForeground({ ...foreground, shade: s })}
                        className={`t-avatar group flex flex-col items-center gap-1 p-1 rounded-[7px] border transition-[background-color,border-color,box-shadow] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/60 ${
                          isSelected
                            ? 'bg-[#F3F1EC] border-[#1F1E1C]/[0.15] shadow-[0_1px_3px_rgba(31,30,28,0.06)]'
                            : 'bg-transparent border-transparent hover:bg-[#F3F1EC]/75 hover:border-[#1F1E1C]/[0.08]'
                        }`}
                        title={`${fgFamily.name} ${s} (${hex})`}
                      >
                        <span
                          style={{ backgroundColor: hex }}
                          className={`w-full h-6 rounded-[4px] flex items-center justify-center transition-shadow duration-150 ${
                            isDark
                              ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.24)]'
                              : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.10)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(31,30,28,0.24)]'
                          }`}
                        >
                          {isSelected && (
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: ink }}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span
                          className={`font-mono text-[10px] sm:text-[9px] tabular-nums leading-none ${
                            isSelected
                              ? 'text-[#1F1E1C] font-semibold'
                              : 'text-[#686F76] group-hover:text-[#1F1E1C]'
                          }`}
                        >
                          {s}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* WCAG Ratio & Compliance Grid */}
            <div className="pt-6 border-t border-[#1F1E1C]/[0.07]">
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-xs text-[#686F76]">Computed Contrast Ratio</span>
                <span className="font-mono text-3xl font-medium text-[#1F1E1C] tabular-nums">
                  <NumberPopIn value={ratio.toFixed(2)} /> : 1
                </span>
              </div>
              {simulatedRatio !== null && activeVisionLabel ? (
                <div className="flex items-center justify-between text-xs text-[#686F76] mb-4">
                  <span>Simulated ({activeVisionLabel})</span>
                  <span className="font-mono font-medium text-[#1F1E1C] tabular-nums">
                    <NumberPopIn value={simulatedRatio.toFixed(2)} /> : 1
                  </span>
                </div>
              ) : (
                <div className="mb-3" />
              )}

              <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
                {checks.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between py-2 ${
                      idx < 2 ? 'border-b border-[#1F1E1C]/[0.06]' : ''
                    }`}
                  >
                    <span className="text-[#54524E]">{item.label}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono font-medium transition-colors duration-150 ${
                        item.pass ? 'text-[#445941]' : 'text-[#C23B38]'
                      }`}
                    >
                      <IconSwap
                        state={item.pass ? 'a' : 'b'}
                        iconA={<CheckCircle2 className="w-3.5 h-3.5" />}
                        iconB={<XCircle className="w-3.5 h-3.5" />}
                      />
                      <TextSwap text={item.pass ? 'Pass' : 'Fail'} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Specimen Preview */}
          <div
            style={{ backgroundColor: bgHex, color: fgHex }}
            className="lg:col-span-7 rounded-xl border border-[#1F1E1C]/[0.085] p-8 sm:p-11 flex flex-col justify-between transition-colors duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] min-h-[380px]"
          >
            <div className="flex items-center justify-between text-xs opacity-80 font-mono tabular-nums">
              <span>
                {fgFamily.name} {foreground.shade} on {bgFamily.name} {background.shade}
              </span>
              <span>{ratio.toFixed(2)}:1</span>
            </div>

            <div className="my-8">
              <div className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.1] [text-wrap:balance]">
                Clarity endures when contrast is measured, not guessed.
              </div>
              <p className="mt-5 text-sm sm:text-base leading-relaxed max-w-xl opacity-90">
                Body typography set at 16px should meet at least 4.5:1 (WCAG AA) for comfortable
                sustained reading, while large display headings above 24px require 3.0:1.
              </p>
            </div>

            <div
              className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t"
              style={{ borderColor: `${fgHex}28` }}
            >
              <div className="flex items-center gap-3">
                <span
                  style={{ backgroundColor: fgHex, color: bgHex }}
                  className="px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap"
                >
                  Inverted Action
                </span>
                <span
                  style={{ borderColor: `${fgHex}55` }}
                  className="px-4 py-2 rounded-lg text-xs font-medium border whitespace-nowrap"
                >
                  Outlined Control
                </span>
              </div>
              <span className="font-mono text-xs opacity-75 tabular-nums">
                Aa Bb Cc · 0123456789
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
