import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Eye, EyeOff, RotateCcw } from 'lucide-react';
import {
  COLOR_VISION_MODES,
  ColorVisionMode,
  getColorVisionOption,
  getSvgColorMatrixValues,
  simulateHex,
} from '../utils/colorVision';
import {
  IconSwap,
  TextSwap,
  useAvatarGroupHover,
  useDropdownTransition,
} from './TransitionPrimitives';

/** Key semantic palette anchors previewed as circular dots in the dropdown */
const PREVIEW_ANCHORS = [
  { name: 'Indigo', hex: '#3A4FD1' },
  { name: 'Coral', hex: '#E26648' },
  { name: 'Amber', hex: '#E0A23A' },
  { name: 'Sage', hex: '#6E8A6A' },
  { name: 'Crimson', hex: '#C23B38' },
];

/**
 * Hidden inline SVG filter definitions in linearRGB color space.
 * Kept in DOM with zero dimensions (not display:none) for full cross-browser filter support.
 */
export const ColorVisionFilters: React.FC = () => {
  const simulatedModes = COLOR_VISION_MODES.filter((m) => m.id !== 'normal');

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute w-0 h-0 overflow-hidden"
    >
      <defs>
        {simulatedModes.map((mode) => (
          <filter
            key={mode.id}
            id={`cvd-${mode.id}`}
            colorInterpolationFilters="linearRGB"
          >
            <feColorMatrix type="matrix" values={getSvgColorMatrixValues(mode.id)} />
          </filter>
        ))}
      </defs>
    </svg>
  );
};

interface SemanticPreviewDotsProps {
  modeId: ColorVisionMode;
  label: string;
  isSelected: boolean;
}

const SemanticPreviewDots: React.FC<SemanticPreviewDotsProps> = ({
  modeId,
  label,
  isSelected,
}) => {
  const { groupRef, onItemEnter, onGroupLeave } = useAvatarGroupHover<HTMLDivElement>();

  return (
    <div
      ref={groupRef}
      onMouseLeave={onGroupLeave}
      className="flex items-center -space-x-1 shrink-0"
      aria-hidden="true"
      title={`Preview of semantic colors under ${label}`}
    >
      {PREVIEW_ANCHORS.map((anchor, idx) => (
        <span
          key={anchor.name}
          onMouseEnter={() => onItemEnter(idx)}
          className={`t-avatar w-3 h-3 rounded-full ring-[1.5px] transition-colors duration-150 shadow-[inset_0_0_0_0.5px_rgba(31,30,28,0.14)] ${
            isSelected
              ? 'ring-[#F3F1EC]'
              : 'ring-[#FAF9F6] group-hover:ring-[#F5F3EE]'
          }`}
          style={{
            backgroundColor: simulateHex(anchor.hex, modeId),
          }}
        />
      ))}
    </div>
  );
};

interface VisionModeToggleProps {
  mode: ColorVisionMode;
  onChangeMode: (next: ColorVisionMode) => void;
}

export const VisionModeToggle: React.FC<VisionModeToggleProps> = ({
  mode,
  onChangeMode,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownPanelRef = useDropdownTransition<HTMLDivElement>(open);

  const activeOption = getColorVisionOption(mode);
  const isSimulating = mode !== 'normal';

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Color vision simulation: ${activeOption.label}`}
        className={`relative h-9 inline-flex items-center gap-2 px-2.5 sm:px-3 text-[13px] font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] ${
          isSimulating
            ? 'bg-[#3A4FD1]/[0.08] text-[#1F1E1C] border-[#3A4FD1]/30 hover:bg-[#3A4FD1]/[0.12]'
            : 'bg-[#FAF9F6]/85 text-[#1F1E1C] border-[#1F1E1C]/[0.09] hover:border-[#1F1E1C]/[0.20] hover:bg-[#FAF9F6]'
        }`}
      >
        <Eye
          className={`w-3.5 h-3.5 shrink-0 ${isSimulating ? 'text-[#3A4FD1]' : 'text-[#54524E]'}`}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">
          <TextSwap text={isSimulating ? activeOption.shortLabel : 'Vision'} />
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#686F76] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
        <span className="t-badge t-badge--trigger" data-open={isSimulating ? 'true' : 'false'}>
          <span className="t-badge-dot w-2 h-2 rounded-full bg-[#3A4FD1] ring-2 ring-[#F3F1EC]" />
        </span>
      </button>

      <div
        ref={dropdownPanelRef}
        role="menu"
        aria-label="Simulate color vision deficiency"
        aria-hidden={!open}
        inert={!open || undefined}
        data-origin="top-right"
        className="t-dropdown absolute right-0 mt-2 w-[min(320px,calc(100vw-2rem))] sm:w-[344px] rounded-xl bg-[#FAF9F6] border border-[#1F1E1C]/[0.10] shadow-[0_12px_32px_rgba(31,30,28,0.09)] p-1.5 z-50"
      >
        <div className="px-3 py-2 border-b border-[#1F1E1C]/[0.07] mb-1 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-[#1F1E1C]">
              Color Vision Simulation
            </div>
            <div className="text-[11px] text-[#686F76]">
              Optical linear-RGB palette preview
            </div>
          </div>
          {isSimulating && (
            <button
              type="button"
              onClick={() => {
                onChangeMode('normal');
                setOpen(false);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#3A4FD1] hover:bg-[#3A4FD1]/8 rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="space-y-0.5">
          {COLOR_VISION_MODES.map((option) => {
            const isSelected = option.id === mode;

            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  onChangeMode(option.id);
                  setOpen(false);
                }}
                className={`group w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 ${
                  isSelected
                    ? 'bg-[#F3F1EC] ring-1 ring-inset ring-[#1F1E1C]/[0.08]'
                    : 'hover:bg-[#F3F1EC]/75'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-semibold text-[#1F1E1C] truncate">
                      {option.label}
                    </span>
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 text-[#3A4FD1] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Overlapping 5-dot semantic preview */}
                  <SemanticPreviewDots
                    modeId={option.id}
                    label={option.label}
                    isSelected={isSelected}
                  />
                </div>

                <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#686F76]">
                  <span className="truncate">{option.category}</span>
                  <span className="font-mono text-[10px] shrink-0 tabular-nums text-[#686F76]">
                    {option.prevalence}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-1 px-3 py-2 border-t border-[#1F1E1C]/[0.07] text-[11px] text-[#686F76] leading-snug">
          Copied HEX, RGB, OKLCH, and exported tokens always preserve original values.
        </div>
      </div>
    </div>
  );
};

interface VisionSimulationBarProps {
  mode: ColorVisionMode;
  isComparingOriginal: boolean;
  onChangeMode: (next: ColorVisionMode) => void;
  onCompareStart: () => void;
  onCompareEnd: () => void;
}

export const VisionSimulationBar: React.FC<VisionSimulationBarProps> = ({
  mode,
  isComparingOriginal,
  onChangeMode,
  onCompareStart,
  onCompareEnd,
}) => {
  const isOpen = mode !== 'normal';
  const lastActiveModeRef = useRef<ColorVisionMode>('deuteranopia');
  if (mode !== 'normal') {
    lastActiveModeRef.current = mode;
  }

  const displayMode = mode !== 'normal' ? mode : lastActiveModeRef.current;
  const activeOption = getColorVisionOption(displayMode);
  const cvdModes = COLOR_VISION_MODES.filter((m) => m.id !== 'normal');

  return (
    <div
      role="region"
      aria-label="Active color vision simulation"
      aria-hidden={!isOpen}
      inert={!isOpen || undefined}
      data-open={isOpen ? 'true' : 'false'}
      className={`t-collapse sticky top-16 z-30 ${
        isOpen ? 'border-b border-[#1F1E1C]/[0.09]' : 'pointer-events-none'
      }`}
    >
      <div className="t-collapse-inner bg-[#FAF9F6]/95 backdrop-blur-md">
        <div
          data-open={isOpen ? 'true' : 'false'}
          style={{ '--panel-translate-y': 'calc(var(--distance-medium) * -1)' } as React.CSSProperties}
          className="t-panel-slide max-w-[1280px] mx-auto px-6 sm:px-8 py-2 flex items-center justify-between gap-3 sm:gap-6"
        >
          {/* Left: Active simulation description */}
          <div className="flex items-center gap-2 min-w-0">
            <Eye
              className={`w-3.5 h-3.5 shrink-0 transition-colors duration-150 ${
                isComparingOriginal ? 'text-[#686F76]' : 'text-[#3A4FD1]'
              }`}
              aria-hidden="true"
            />
            <div className="flex items-baseline gap-2 text-xs min-w-0">
              <span className="font-semibold text-[#1F1E1C] truncate">
                <TextSwap
                  text={isComparingOriginal ? 'Original Vision' : activeOption.label}
                />
              </span>
              <span className="text-[#686F76] hidden md:inline truncate">
                <TextSwap
                  text={
                    isComparingOriginal
                      ? 'Release to return to simulated view'
                      : `${activeOption.category} · ${activeOption.prevalence}`
                  }
                />
              </span>
            </div>
          </div>

          {/* Right: Quick switcher, Hold-to-Compare, Reset */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden lg:inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#E8E4DA]/80 border border-[#1F1E1C]/[0.07]"
              role="group"
              aria-label="Quick switch color blindness type"
            >
              {cvdModes.map((opt) => {
                const active = opt.id === displayMode;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeMode(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/50 ${
                      active
                        ? 'bg-[#FAF9F6] text-[#1F1E1C] ring-1 ring-[#1F1E1C]/[0.08] shadow-[0_1px_2px_rgba(31,30,28,0.06)]'
                        : 'text-[#54524E] hover:text-[#1F1E1C]'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onPointerDown={onCompareStart}
              onPointerUp={onCompareEnd}
              onPointerLeave={onCompareEnd}
              onPointerCancel={onCompareEnd}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  onCompareStart();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  onCompareEnd();
                }
              }}
              onBlur={onCompareEnd}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 ${
                isComparingOriginal
                  ? 'bg-[#1F1E1C] text-[#F3F1EC] border-[#1F1E1C]'
                  : 'bg-[#F3F1EC] text-[#1F1E1C] border-[#1F1E1C]/[0.10] hover:bg-[#EFEBE2] hover:border-[#1F1E1C]/[0.20]'
              }`}
              title="Press and hold to temporarily view the unfiltered palette"
            >
              <IconSwap
                state={isComparingOriginal ? 'b' : 'a'}
                iconA={<EyeOff className="w-3.5 h-3.5 text-[#686F76]" />}
                iconB={<Eye className="w-3.5 h-3.5" />}
              />
              <span className="hidden sm:inline">Hold to compare</span>
              <span className="sm:hidden">Compare</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeMode('normal')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#54524E] hover:text-[#1F1E1C] hover:bg-[#EFEBE2]/80 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Normal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
