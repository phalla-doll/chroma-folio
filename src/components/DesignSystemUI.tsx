import React from 'react';
import { Check, X } from 'lucide-react';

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
            className={`inline-flex items-center gap-1.5 rounded-[6px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/50 ${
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
}

/**
 * Clean, unboxed typographic WCAG 2.1 AA contrast indicator against Paper (#F3F1EC).
 * Shared across ColorCard, CompactMatrix, and all 5 gradient specimen collections.
 */
export const PaperContrastReadout: React.FC<PaperContrastReadoutProps> = ({
  meetsAA,
  ratio,
  compact = false,
}) => {
  const title = meetsAA
    ? `Meets WCAG 2.1 AA on Paper (#F3F1EC) — ${ratio.toFixed(2)}:1`
    : `Does not meet WCAG 2.1 AA on Paper (#F3F1EC) — ${ratio.toFixed(2)}:1 (4.5:1 required)`;

  const ariaLabel = meetsAA
    ? `Passes WCAG 2.1 AA on Paper (${ratio.toFixed(1)} to 1)`
    : `Fails WCAG 2.1 AA on Paper (${ratio.toFixed(1)} to 1)`;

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
        {compact ? 'Paper' : `on Paper (${ratio.toFixed(1)})`}
      </span>
    </div>
  );
};
