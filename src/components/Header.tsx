import React from 'react';
import { ColorVisionMode } from '../utils/colorVision';
import { VisionModeToggle } from './ColorVisionControls';

interface HeaderProps {
  visionMode: ColorVisionMode;
  onChangeVisionMode: (next: ColorVisionMode) => void;
  onJumpToExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  visionMode,
  onChangeVisionMode,
  onJumpToExport,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F3F1EC]/86 backdrop-blur-md border-b border-[#1F1E1C]/[0.07]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-[20px] font-medium tracking-[-0.015em] text-[#1F1E1C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] rounded-sm"
        >
          Chroma Folio
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-[#54524E]"
        >
          <a
            href="#swatches"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Swatches
          </a>
          <a
            href="#metallics"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Metallics
          </a>
          <a
            href="#skies"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Skies
          </a>
          <a
            href="#textured"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Textured
          </a>
          <a
            href="#blends"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Blends
          </a>
          <a
            href="#gemstones"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Gems
          </a>
          <a
            href="#contrast"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Contrast
          </a>
          <a
            href="#preview"
            className="hover:text-[#1F1E1C] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[5px] hover:underline decoration-[#1F1E1C]/30"
          >
            Preview
          </a>
        </nav>

        {/* Zone 3: Vision Simulator Toggle & Primary Export Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <VisionModeToggle mode={visionMode} onChangeMode={onChangeVisionMode} />
          <button
            type="button"
            onClick={onJumpToExport}
            className="h-9 inline-flex items-center px-3.5 sm:px-4 text-[13px] font-medium text-[#F3F1EC] bg-[#1F1E1C] hover:bg-[#3A4FD1] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC]"
          >
            Export Tokens
          </button>
        </div>
      </div>
    </header>
  );
};
