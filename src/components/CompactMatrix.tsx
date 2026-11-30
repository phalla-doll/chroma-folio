import React from 'react';
import {
  ColorFamily,
  CopyFormat,
  SHADE_STEPS,
  ShadeStep,
  formatCopyValue,
  getReadableInk,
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
  return (
    <div className="rounded-xl bg-[#FAF9F6] border border-[#DAD6CD] overflow-x-auto">
      <div className="min-w-[880px] p-6">
        {/* Column headers */}
        <div className="grid grid-cols-[150px_repeat(10,minmax(0,1fr))] gap-2 pb-3 border-b border-[#ECEBE8] items-center">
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
        <div className="divide-y divide-[#ECEBE8]">
          {families.map((family) => (
            <div
              key={family.id}
              className="grid grid-cols-[150px_repeat(10,minmax(0,1fr))] gap-2 py-3 items-center"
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
                    onClick={() =>
                      onCopy(
                        formatCopyValue(family, step, copyFormat),
                        `${family.name} ${step}`,
                        hex
                      )
                    }
                    style={{ backgroundColor: hex, color: ink }}
                    className={`group relative h-12 rounded-md border flex flex-col items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-[1.04] hover:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A4FD1] ${
                      isMain
                        ? 'border-[#1F1E1C] ring-2 ring-[#1F1E1C]/20'
                        : 'border-black/8'
                    }`}
                    title={`Copy ${family.name} ${step} (${hex})`}
                  >
                    <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                      {hex}
                    </span>
                    {isMain && (
                      <span
                        className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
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
  );
};
