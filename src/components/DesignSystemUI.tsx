import React from 'react';
import { Check, Copy, X } from 'lucide-react';
import { NumberPopIn } from './TransitionPrimitives';

export interface SegmentedOption<T extends string | number> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
}

interface SegmentedControlProps<T extends string | number> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  mono?: boolean;
  wrap?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Shared editorial segmented control used consistently across all showcase filters,
 * angle selectors, copy format toggles, and theme switchers.
 */
export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
  mono = false,
  wrap = false,
  compact = false,
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#E8E4DA]/80 border border-[#1F1E1C]/[0.07] ${
        wrap ? 'flex-wrap' : ''
      } ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const isActive = opt.id === value;
        return (
          <button
            key={String(opt.id)}
            type="button"
            aria-pressed={isActive}
            aria-label={opt.ariaLabel}
            onClick={() => onChange(opt.id)}
            className={`inline-flex items-center gap-1.5 rounded-[6px] font-medium transition-[color,background-color,box-shadow] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/50 ${
              compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
            } ${mono ? 'font-mono tabular-nums' : ''} ${
              isActive
                ? 'bg-[#FAF9F6] text-[#1F1E1C] ring-1 ring-[#1F1E1C]/[0.08] shadow-[0_1px_2px_rgba(31,30,28,0.06)]'
                : 'text-[#54524E] hover:text-[#1F1E1C]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

interface PaperContrastReadoutProps {
  meetsAA: boolean;
  ratio: number;
  compact?: boolean;
  animateRatio?: boolean;
}

/**
 * Clean, unboxed typographic WCAG 2.1 AA contrast indicator against Paper (#F3F1EC).
 * Shared across ColorCard, CompactMatrix, and all 5 gradient specimen collections.
 */
export const PaperContrastReadout: React.FC<PaperContrastReadoutProps> = ({
  meetsAA,
  ratio,
  compact = false,
  animateRatio = true,
}) => {
  const title = meetsAA
    ? `Meets WCAG 2.1 AA on Paper (#F3F1EC) — ${ratio.toFixed(2)}:1`
    : `Does not meet WCAG 2.1 AA on Paper (#F3F1EC) — ${ratio.toFixed(2)}:1 (4.5:1 required)`;

  const ariaLabel = meetsAA
    ? `Passes WCAG 2.1 AA on Paper (${ratio.toFixed(1)} to 1)`
    : `Fails WCAG 2.1 AA on Paper (${ratio.toFixed(1)} to 1)`;

  const formattedRatio = ratio.toFixed(1);

  return (
    <div
      className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums"
      title={title}
      aria-label={ariaLabel}
    >
      <span
        className={`inline-flex items-center gap-1 font-medium ${
          meetsAA ? 'text-[#2E482C]' : 'text-[#686F76]'
        }`}
      >
        {meetsAA ? (
          <Check className="w-3 h-3 stroke-[2.5] text-[#445941]" aria-hidden="true" />
        ) : (
          <X className="w-3 h-3 stroke-[2.25] text-[#686F76]" aria-hidden="true" />
        )}
        <span>AA</span>
      </span>
      <span className="text-[#686F76]">
        {compact ? (
          'Paper'
        ) : (
          <>
            on Paper ({animateRatio ? <NumberPopIn value={formattedRatio} /> : formattedRatio})
          </>
        )}
      </span>
    </div>
  );
};

/**
 * Consistent swatch box border and Indigo selection ring shared across ColorCard
 * and all gradient stop collections.
 */
export function getSwatchFrameClasses(
  isSelected: boolean,
  isDark: boolean,
  radiusClass = 'rounded-[5px]',
): string {
  const edgeBorder = isDark ? 'border-white/10' : 'border-[#1F1E1C]/10';
  const selectionRing = isSelected
    ? 'ring-2 ring-[#3A4FD1] ring-offset-2 ring-offset-[#FAF9F6]'
    : 'group-hover:ring-1 group-hover:ring-[#3A4FD1]/45';

  return `relative w-full h-11 ${radiusClass} border ${edgeBorder} flex items-center justify-center transition-[border-color,box-shadow] duration-150 ${selectionRing}`;
}

/**
 * Small Indigo indicator dot shown beside the active shade or stop label.
 */
export const ActiveSelectionDot: React.FC = () => (
  <span
    className="w-1.5 h-1.5 rounded-full bg-[#3A4FD1] shrink-0"
    aria-hidden="true"
  />
);

interface GradientStopTileProps {
  buttonRef?: React.Ref<HTMLButtonElement>;
  hex: string;
  isSelected: boolean;
  isFocused: boolean;
  isDarkStop: boolean;
  ariaLabel: string;
  title: string;
  primaryLabel: string;
  secondaryLabel?: string;
  note?: string;
  compact?: boolean;
  className?: string;
  onMouseEnter?: () => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}

/**
 * Interactive gradient stop button with unobstructed swatch, Indigo focus/selection
 * ring, and active dot label readout.
 */
export const GradientStopTile: React.FC<GradientStopTileProps> = ({
  buttonRef,
  hex,
  isSelected,
  isFocused,
  isDarkStop,
  ariaLabel,
  title,
  primaryLabel,
  secondaryLabel,
  note,
  compact = false,
  className = '',
  onMouseEnter,
  onFocus,
  onKeyDown,
  onClick,
}) => {
  return (
    <button
      ref={buttonRef}
      type="button"
      role="radio"
      aria-checked={isSelected}
      aria-label={ariaLabel}
      tabIndex={isFocused ? 0 : -1}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      onClick={onClick}
      className={`group flex flex-col items-start gap-2 rounded-[10px] transition-colors duration-150 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/60 focus-visible:ring-offset-1 focus-visible:ring-offset-[#FAF9F6] ${
        compact ? 'p-1 sm:p-1.5' : 'p-1.5'
      } ${className}`}
      title={title}
    >
      <span
        style={{ backgroundColor: hex }}
        className={`${getSwatchFrameClasses(isSelected, isDarkStop)} overflow-hidden`}
      >
        {!isSelected && (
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
        <div
          className={`flex items-center justify-between gap-1 font-mono tabular-nums ${
            compact ? 'text-[10px] sm:text-[11px]' : 'text-[11px]'
          }`}
        >
          <span
            className={`inline-flex items-center gap-1 sm:gap-1.5 min-w-0 truncate ${
              isSelected
                ? 'font-semibold text-[#1F1E1C]'
                : 'text-[#54524E] group-hover:text-[#1F1E1C]'
            }`}
          >
            {isSelected && <ActiveSelectionDot />}
            <span className="truncate">{primaryLabel}</span>
          </span>

          {secondaryLabel && (
            <span
              className={`text-[10px] hidden sm:inline truncate ${
                isSelected ? 'text-[#3A4FD1] font-medium' : 'text-[#686F76]'
              }`}
            >
              {secondaryLabel}
            </span>
          )}

          {note && (
            <span className="text-[#686F76]" title={note} aria-label={note}>
              *
            </span>
          )}
        </div>

        <div
          className={`font-mono tabular-nums truncate mt-0.5 transition-colors ${
            compact ? 'text-[10px] sm:text-[11px]' : 'text-[11px]'
          } ${
            isSelected
              ? 'text-[#1F1E1C] font-medium'
              : 'text-[#686F76] group-hover:text-[#1F1E1C]'
          }`}
        >
          {hex}
        </div>
      </div>
    </button>
  );
};
