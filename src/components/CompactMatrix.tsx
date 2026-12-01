import React, { useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  ColorFamily,
  CopyFormat,
  SHADE_STEPS,
  ShadeStep,
  formatCopyValue,
  getReadableInk,
  getShadeValues,
} from '../data/palette';

interface CompactMatrixProps {
  families: ColorFamily[];
  copyFormat: CopyFormat;
  onCopy: (value: string, label: string, hex: string) => void;
}

export const CompactMatrix: React.FC<CompactMatrixProps> = ({
  families,
  copyFormat,
  onCopy,
}) => {
  const defaultFamily = families[0];
  const [hovered, setHovered] = useState<{ familyId: string; step: ShadeStep } | null>(null);
  const [selectedCell, setSelectedCell] = useState<{ familyId: string; step: ShadeStep } | null>(
    null
  );
  const [focusedCoord, setFocusedCoord] = useState<{ row: number; col: number }>({
    row: 0,
    col: Math.max(0, SHADE_STEPS.indexOf(defaultFamily.mainShade)),
  });

  const cellRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const inspectedFamily =
    families.find((f) => f.id === hovered?.familyId) ?? defaultFamily;
  const inspectedStep = hovered?.step ?? inspectedFamily.mainShade;
  const inspected = getShadeValues(inspectedFamily, inspectedStep);

  const safeRow = Math.min(focusedCoord.row, Math.max(0, families.length - 1));
  const safeCol = Math.min(focusedCoord.col, SHADE_STEPS.length - 1);

  const focusCell = (row: number, col: number) => {
    const nextRow = (row + families.length) % families.length;
    const nextCol = (col + SHADE_STEPS.length) % SHADE_STEPS.length;
    const fam = families[nextRow];
    const step = SHADE_STEPS[nextCol];
    setFocusedCoord({ row: nextRow, col: nextCol });
    setHovered({ familyId: fam.id, step });
    cellRefs.current[`${fam.id}-${step}`]?.focus();
  };

  const handleSelectCell = (family: ColorFamily, step: ShadeStep, rowIdx: number, colIdx: number) => {
    setSelectedCell({ familyId: family.id, step });
    setFocusedCoord({ row: rowIdx, col: colIdx });
    setHovered({ familyId: family.id, step });
    onCopy(
      formatCopyValue(family, step, copyFormat),
      `${family.name} ${step}`,
      family.shades[step]
    );
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    family: ColorFamily,
    step: ShadeStep,
    rowIdx: number,
    colIdx: number
  ) => {
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        focusCell(rowIdx, colIdx + 1);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        focusCell(rowIdx, colIdx - 1);
        break;
      case 'ArrowDown':
        e.preventDefault();
        focusCell(rowIdx + 1, colIdx);
        break;
      case 'ArrowUp':
        e.preventDefault();
        focusCell(rowIdx - 1, colIdx);
        break;
      case 'Home':
        e.preventDefault();
        focusCell(rowIdx, 0);
        break;
      case 'End':
        e.preventDefault();
        focusCell(rowIdx, SHADE_STEPS.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        handleSelectCell(family, step, rowIdx, colIdx);
        break;
      default:
        break;
    }
  };

  return (
    <div className="rounded-xl bg-[#FAF9F6] border border-[#1F1E1C]/[0.09] overflow-hidden">
      {/* Live Inspector Strip */}
      <div className="px-6 py-3.5 bg-[#F3F1EC]/70 border-b border-[#1F1E1C]/[0.07] flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-5 h-5 rounded-full ring-1 ring-inset ring-[#1F1E1C]/15 shrink-0 transition-colors duration-100"
            style={{ backgroundColor: inspected.hex }}
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="font-serif text-sm text-[#1F1E1C]">
              {inspectedFamily.name} {inspectedStep}
            </span>
            <span aria-hidden="true" className="text-[#888681]">
              ·
            </span>
            <span className="text-[#686F76]">{inspectedFamily.role}</span>
            <span aria-hidden="true" className="text-[#888681]">
              ·
            </span>
            <span className="font-mono text-[#54524E] tabular-nums">{inspected.token}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[#54524E] tabular-nums">
          <span className="font-medium text-[#1F1E1C]">{inspected.hex}</span>
          <span>rgb({inspected.rgb})</span>
          <span>oklch({inspected.oklch})</span>
          <span
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[5px] text-[10px] leading-none ${
              inspected.meetsAAOnPaper
                ? 'bg-[#DEF2DB] text-[#2E482C] font-semibold ring-1 ring-inset ring-[#6E8A6A]/35'
                : 'bg-[#FAF9F6] text-[#888681] font-medium ring-1 ring-inset ring-[#1F1E1C]/12'
            }`}
            title={
              inspected.meetsAAOnPaper
                ? `Meets WCAG 2.1 AA on Paper (#F3F1EC) — ${inspected.ratioOnPaper.toFixed(2)}:1`
                : `Does not meet WCAG 2.1 AA on Paper (#F3F1EC) — ${inspected.ratioOnPaper.toFixed(2)}:1`
            }
          >
            {inspected.meetsAAOnPaper ? (
              <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <X className="w-2.5 h-2.5 stroke-[2.25]" aria-hidden="true" />
            )}
            <span>AA</span>
          </span>
          <span className="text-[#686F76]">
            Light {inspected.ratioOnLight.toFixed(1)} · Dark{' '}
            {inspected.ratioOnGraphite.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Scrollable 10x10 Swatch Grid */}
      <div className="overflow-x-auto">
        <div
          className="min-w-[880px] p-6"
          role="grid"
          aria-label="Color matrix. Use arrow keys to navigate shades and Enter to select and copy."
        >
          {/* Column headers */}
          <div
            role="row"
            className="grid grid-cols-[156px_repeat(10,minmax(0,1fr))] gap-2.5 pb-3 border-b border-[#1F1E1C]/[0.07] items-center"
          >
            <div role="columnheader" className="text-xs font-medium text-[#686F76]">
              Scale / Role
            </div>
            {SHADE_STEPS.map((step) => (
              <div
                key={step}
                role="columnheader"
                className="text-center font-mono text-xs text-[#686F76] tabular-nums"
              >
                {step}
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#1F1E1C]/[0.06]">
            {families.map((family, rowIdx) => (
              <div
                key={family.id}
                role="row"
                className="grid grid-cols-[156px_repeat(10,minmax(0,1fr))] gap-2.5 py-3 items-center"
              >
                <div role="rowheader" className="pr-2 min-w-0">
                  <div className="font-serif text-base text-[#1F1E1C] leading-tight truncate">
                    {family.name}
                  </div>
                  <div className="text-xs text-[#686F76] mt-0.5 truncate">
                    {family.role} · {family.mainShade}
                  </div>
                </div>

                {SHADE_STEPS.map((step: ShadeStep, colIdx: number) => {
                  const hex = family.shades[step];
                  const isMain = step === family.mainShade;
                  const isSelected =
                    selectedCell?.familyId === family.id && selectedCell?.step === step;
                  const isRovingTarget = rowIdx === safeRow && colIdx === safeCol;
                  const ink = getReadableInk(hex);

                  return (
                    <div key={step} role="gridcell">
                      <button
                        ref={(el) => {
                          cellRefs.current[`${family.id}-${step}`] = el;
                        }}
                        type="button"
                        tabIndex={isRovingTarget ? 0 : -1}
                        aria-pressed={isSelected}
                        aria-label={`${family.name} ${step}, ${hex}${isMain ? ', main shade' : ''}`}
                        onMouseEnter={() => setHovered({ familyId: family.id, step })}
                        onFocus={() => {
                          setFocusedCoord({ row: rowIdx, col: colIdx });
                          setHovered({ familyId: family.id, step });
                        }}
                        onKeyDown={(e) => handleCellKeyDown(e, family, step, rowIdx, colIdx)}
                        onClick={() => handleSelectCell(family, step, rowIdx, colIdx)}
                        style={{ backgroundColor: hex, color: ink }}
                        className={`group relative w-full h-12 rounded-[7px] flex flex-col items-center justify-center cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:z-10 focus:outline-none focus-visible:z-10 focus-visible:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#3A4FD1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] ${
                          isSelected
                            ? 'ring-[1.5px] ring-[#1F1E1C]/80 ring-offset-2 ring-offset-[#FAF9F6] shadow-[inset_0_0_0_1px_rgba(31,30,28,0.08)]'
                            : isMain
                              ? 'ring-[1.5px] ring-[#1F1E1C]/45 ring-offset-2 ring-offset-[#FAF9F6] shadow-[inset_0_0_0_1px_rgba(31,30,28,0.08)]'
                              : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.09)] hover:shadow-[inset_0_0_0_1px_rgba(31,30,28,0.2)]'
                        }`}
                        title={`Copy ${family.name} ${step} (${hex})`}
                      >
                        <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity tabular-nums">
                          {hex}
                        </span>
                        {isMain && (
                          <span
                            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full opacity-90"
                            style={{ backgroundColor: ink }}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
