import React, { useState } from 'react';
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

  const inspectedFamily =
    families.find((f) => f.id === hovered?.familyId) ?? defaultFamily;
  const inspectedStep = hovered?.step ?? inspectedFamily.mainShade;
  const inspected = getShadeValues(inspectedFamily, inspectedStep);

  return (
    <div className="rounded-xl bg-[#FAF9F6] border border-[#1F1E1C]/[0.09] overflow-hidden">
      {/* Live Inspector Strip */}
      <div className="px-6 py-3.5 bg-[#F3F1EC]/70 border-b border-[#1F1E1C]/[0.07] flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-6 h-6 rounded-md ring-1 ring-inset ring-[#1F1E1C]/12 shrink-0 transition-colors duration-100"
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

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#54524E] tabular-nums">
          <span className="font-medium text-[#1F1E1C]">{inspected.hex}</span>
          <span>rgb({inspected.rgb})</span>
          <span>oklch({inspected.oklch})</span>
          <span className="text-[#686F76]">
            Light {inspected.ratioOnLight.toFixed(1)} · Dark{' '}
            {inspected.ratioOnGraphite.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Scrollable 10x10 Swatch Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[880px] p-6">
          {/* Column headers */}
          <div className="grid grid-cols-[156px_repeat(10,minmax(0,1fr))] gap-2.5 pb-3 border-b border-[#1F1E1C]/[0.07] items-center">
            <div className="text-xs font-medium text-[#686F76]">Scale / Role</div>
            {SHADE_STEPS.map((step) => (
              <div
                key={step}
                className="text-center font-mono text-xs text-[#686F76] tabular-nums"
              >
                {step}
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#1F1E1C]/[0.06]">
            {families.map((family) => (
              <div
                key={family.id}
                className="grid grid-cols-[156px_repeat(10,minmax(0,1fr))] gap-2.5 py-3 items-center"
              >
                <div className="pr-2 min-w-0">
                  <div className="font-serif text-base text-[#1F1E1C] leading-tight truncate">
                    {family.name}
                  </div>
                  <div className="text-xs text-[#686F76] mt-0.5 truncate">
                    {family.role} · {family.mainShade}
                  </div>
                </div>

                {SHADE_STEPS.map((step: ShadeStep) => {
                  const hex = family.shades[step];
                  const isMain = step === family.mainShade;
                  const ink = getReadableInk(hex);

                  return (
                    <button
                      key={step}
                      type="button"
                      onMouseEnter={() => setHovered({ familyId: family.id, step })}
                      onFocus={() => setHovered({ familyId: family.id, step })}
                      onClick={() =>
                        onCopy(
                          formatCopyValue(family, step, copyFormat),
                          `${family.name} ${step}`,
                          hex
                        )
                      }
                      style={{ backgroundColor: hex, color: ink }}
                      className={`group relative h-12 rounded-[7px] flex flex-col items-center justify-center cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] ${
                        isMain
                          ? 'ring-[1.5px] ring-[#1F1E1C]/50 ring-offset-2 ring-offset-[#FAF9F6] shadow-[inset_0_0_0_1px_rgba(31,30,28,0.08)]'
                          : 'shadow-[inset_0_0_0_1px_rgba(31,30,28,0.09)] hover:shadow-[inset_0_0_0_1px_rgba(31,30,28,0.2)]'
                      }`}
                      title={`Copy ${family.name} ${step} (${hex})`}
                    >
                      <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                        {hex}
                      </span>
                      {isMain && (
                        <span
                          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full opacity-90"
                          style={{ backgroundColor: ink }}
                          aria-label="Main shade"
                        />
                      )}
                    </button>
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
