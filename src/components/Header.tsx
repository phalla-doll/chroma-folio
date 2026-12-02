import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ColorVisionMode } from '../utils/colorVision';
import { VisionModeToggle } from './ColorVisionControls';
import { useDropdownTransition } from './TransitionPrimitives';

interface HeaderProps {
  visionMode: ColorVisionMode;
  onChangeVisionMode: (next: ColorVisionMode) => void;
  onJumpToExport: () => void;
}

const COLLECTION_LINKS = [
  {
    id: 'metallics',
    index: '02',
    label: 'Metallic Gradients',
    count: '20 finishes',
    preview: 'linear-gradient(90deg, #E3E1DD 0%, #ABA7A1 35%, #6B6863 70%, #2B2926 100%)',
  },
  {
    id: 'skies',
    index: '03',
    label: 'Sky Gradients',
    count: '10 solar hours',
    preview: 'linear-gradient(90deg, #1E2A5A 0%, #3E5A9A 35%, #8FA6CF 70%, #FFD3A5 100%)',
  },
  {
    id: 'textured',
    index: '04',
    label: 'Textured Gradients',
    count: '20 print plates',
    preview: 'linear-gradient(90deg, #23284F 0%, #826897 50%, #F4C99E 100%)',
  },
  {
    id: 'blends',
    index: '05',
    label: 'Gradient Blends',
    count: '11 ambient meshes',
    preview: 'linear-gradient(90deg, #FFE3E8 0%, #E7D6FF 40%, #8EB7FF 100%)',
  },
  {
    id: 'gemstones',
    index: '06',
    label: 'Gemstone Gradients',
    count: '10 mineral ramps',
    preview: 'linear-gradient(90deg, #F1E9FB 0%, #9A6FD6 50%, #2E1856 100%)',
  },
] as const;

const TRACKED_SECTIONS = [
  'swatches',
  'metallics',
  'skies',
  'textured',
  'blends',
  'gemstones',
  'contrast',
  'preview',
  'export',
] as const;

export const Header: React.FC<HeaderProps> = ({
  visionMode,
  onChangeVisionMode,
  onJumpToExport,
}) => {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('swatches');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useDropdownTransition<HTMLDivElement>(collectionsOpen);

  useEffect(() => {
    if (!collectionsOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCollectionsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCollectionsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [collectionsOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const isCollectionActive = COLLECTION_LINKS.some((c) => c.id === activeSection);

  const navLinkClass = (active: boolean) =>
    `transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] rounded-sm ${
      active
        ? 'text-[#1F1E1C] underline decoration-[#1F1E1C]/45'
        : 'text-[#54524E] hover:text-[#1F1E1C] hover:underline decoration-[#1F1E1C]/30'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#F3F1EC]/90 backdrop-blur-md border-b border-[#1F1E1C]/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-[20px] font-medium tracking-[-0.015em] text-[#1F1E1C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC] rounded-sm"
        >
          Chroma Folio
        </a>

        {/* Zone 2: Concise 4-item primary navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-[13px] font-medium"
        >
          <a href="#swatches" className={navLinkClass(activeSection === 'swatches')}>
            Swatches
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCollectionsOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={collectionsOpen}
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                isCollectionActive || collectionsOpen
              )}`}
            >
              <span>Collections</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#686F76] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
                  collectionsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              ref={menuRef}
              role="menu"
              aria-label="Gradient collections"
              aria-hidden={!collectionsOpen}
              inert={!collectionsOpen || undefined}
              data-origin="top-center"
              className="t-dropdown absolute left-1/2 -translate-x-1/2 mt-3 w-[300px] rounded-xl bg-[#FAF9F6] border border-[#1F1E1C]/[0.10] shadow-[0_12px_32px_rgba(31,30,28,0.09)] p-1.5 z-50"
            >
              {COLLECTION_LINKS.map((item) => {
                const isCurrent = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    role="menuitem"
                    onClick={() => setCollectionsOpen(false)}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45 ${
                      isCurrent
                        ? 'bg-[#F3F1EC] text-[#1F1E1C] ring-1 ring-inset ring-[#1F1E1C]/[0.07]'
                        : 'text-[#1F1E1C] hover:bg-[#F3F1EC]/80'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="font-mono text-[11px] text-[#686F76] tabular-nums">
                          {item.index}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </div>
                      <div className="mt-0.5 pl-6 text-[11px] text-[#686F76]">
                        {item.count}
                      </div>
                    </div>
                    <span
                      className="w-10 h-3.5 rounded-[4px] ring-1 ring-inset ring-[#1F1E1C]/12 shrink-0"
                      style={{ background: item.preview }}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <a href="#contrast" className={navLinkClass(activeSection === 'contrast')}>
            Contrast
          </a>

          <a href="#preview" className={navLinkClass(activeSection === 'preview')}>
            Preview
          </a>
        </nav>

        {/* Zone 3: Vision Simulator & Primary Export Action */}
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
