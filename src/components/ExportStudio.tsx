import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Braces,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileCode2,
  FileJson,
} from 'lucide-react';
import {
  METALLICS,
  generateMetallicsExportCode,
} from '../data/metallics';
import {
  ExportFormat,
  JsonThemePreset,
  PALETTE,
  generateExportCode,
  generateJsonThemeFile,
} from '../data/palette';
import {
  SKY_GRADIENTS,
  generateSkiesExportCode,
} from '../data/skies';
import {
  GRADIENT_BLENDS,
  generateBlendsExportCode,
} from '../data/blends';
import {
  GEMSTONE_GRADIENTS,
  generateGemstonesExportCode,
} from '../data/gemstones';
import {
  TEXTURED_GRADIENTS,
  generateTexturedExportCode,
} from '../data/texturedGradients';
import { SegmentedControl, SegmentedOption } from './DesignSystemUI';
import {
  CopyButtonContent,
  IconSwap,
  NumberPopIn,
  TextSwap,
  useDropdownTransition,
} from './TransitionPrimitives';

type ExportScope = 'all' | 'roles' | 'metallics' | 'skies' | 'textured' | 'blends' | 'gemstones';

const SCOPE_OPTIONS: readonly SegmentedOption<ExportScope>[] = [
  { id: 'all', label: 'All 100 Shades' },
  { id: 'roles', label: '10 Core Roles' },
  { id: 'metallics', label: 'Metallics (20)' },
  { id: 'skies', label: 'Skies (10)' },
  { id: 'textured', label: 'Textured (20)' },
  { id: 'blends', label: 'Blends (11)' },
  { id: 'gemstones', label: 'Gemstones (10)' },
];

interface ExportStudioProps {
  onCopy: (value: string, label: string, hex: string) => void;
}

interface FormatTabMeta {
  id: ExportFormat;
  label: string;
  ext: string;
  mime: string;
  isJson: boolean;
  schemaNote: string;
}

const FORMAT_TABS: FormatTabMeta[] = [
  {
    id: 'figma',
    label: 'Figma Tokens',
    ext: 'json',
    mime: 'application/json',
    isJson: true,
    schemaNote: 'W3C DTCG / Tokens Studio JSON',
  },
  {
    id: 'json',
    label: 'Tailwind JSON',
    ext: 'json',
    mime: 'application/json',
    isJson: true,
    schemaNote: 'Tailwind theme.extend.colors JSON',
  },
  {
    id: 'css',
    label: 'CSS Variables',
    ext: 'css',
    mime: 'text/css',
    isJson: false,
    schemaNote: 'CSS Custom Properties (:root)',
  },
  {
    id: 'tailwind',
    label: 'Tailwind v4',
    ext: 'css',
    mime: 'text/css',
    isJson: false,
    schemaNote: 'Tailwind CSS v4 @theme block',
  },
  {
    id: 'ts',
    label: 'TypeScript',
    ext: 'ts',
    mime: 'text/typescript',
    isJson: false,
    schemaNote: 'Typed const token map',
  },
];

interface OutlineNode {
  id: string;
  label: string;
  meta?: string;
  lineIndex: number;
  swatchHex?: string;
  indent: 0 | 1;
}

const HEX_PATTERN = /(#[0-9A-Fa-f]{6})\b/g;

function getFilename(format: ExportFormat, scope: ExportScope): string {
  if (scope === 'metallics') {
    if (format === 'figma') return 'chroma-folio-metallics-figma.json';
    if (format === 'json') return 'chroma-folio-metallics-tailwind.json';
    const ext = format === 'ts' ? 'ts' : 'css';
    return `chroma-folio-metallics-${format}.${ext}`;
  }
  if (scope === 'skies') {
    if (format === 'figma') return 'chroma-folio-skies-figma.json';
    if (format === 'json') return 'chroma-folio-skies-tailwind.json';
    const ext = format === 'ts' ? 'ts' : 'css';
    return `chroma-folio-skies-${format}.${ext}`;
  }
  if (scope === 'textured') {
    if (format === 'figma') return 'chroma-folio-textured-figma.json';
    if (format === 'json') return 'chroma-folio-textured-tailwind.json';
    const ext = format === 'ts' ? 'ts' : 'css';
    return `chroma-folio-textured-${format}.${ext}`;
  }
  if (scope === 'blends') {
    if (format === 'figma') return 'chroma-folio-blends-figma.json';
    if (format === 'json') return 'chroma-folio-blends-tailwind.json';
    const ext = format === 'ts' ? 'ts' : 'css';
    return `chroma-folio-blends-${format}.${ext}`;
  }
  if (scope === 'gemstones') {
    if (format === 'figma') return 'chroma-folio-gemstones-figma.json';
    if (format === 'json') return 'chroma-folio-gemstones-tailwind.json';
    const ext = format === 'ts' ? 'ts' : 'css';
    return `chroma-folio-gemstones-${format}.${ext}`;
  }
  const includeAllShades = scope === 'all';
  if (format === 'figma') {
    return includeAllShades
      ? 'chroma-folio-figma-tokens.json'
      : 'chroma-folio-figma-roles.json';
  }
  if (format === 'json') {
    return includeAllShades
      ? 'chroma-folio-tailwind-theme.json'
      : 'chroma-folio-roles.json';
  }
  const ext = format === 'ts' ? 'ts' : 'css';
  return `chroma-folio-${format}-${includeAllShades ? 'full' : 'roles'}.${ext}`;
}

function formatByteSize(text: string): string {
  const bytes = new TextEncoder().encode(text).length;
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function buildJsonOutline(
  lines: string[],
  format: ExportFormat,
  scope: ExportScope
): OutlineNode[] {
  const nodes: OutlineNode[] = [];
  const findLine = (pattern: RegExp, fromIndex = 0) => {
    for (let i = fromIndex; i < lines.length; i++) {
      if (pattern.test(lines[i])) return i;
    }
    return -1;
  };

  if (scope === 'metallics') {
    if (format === 'figma') {
      const metaLine = findLine(/^\s{2}"\$metadata":/);
      if (metaLine !== -1) {
        nodes.push({ id: 'metal-meta', label: '$metadata', meta: 'info', lineIndex: metaLine, indent: 0 });
      }
      const rootLine = findLine(/^\s{2}"metallics":/);
      if (rootLine !== -1) {
        nodes.push({ id: 'metal-root', label: 'metallics', meta: '20 metals', lineIndex: rootLine, indent: 0 });
        for (const m of METALLICS) {
          const idx = findLine(new RegExp(`^\\s{4}"${m.slug}":`), rootLine);
          if (idx !== -1) {
            nodes.push({
              id: `metal-${m.slug}`,
              label: m.slug,
              meta: `Lib ${m.library === 1 ? 'I' : 'II'}`,
              lineIndex: idx,
              swatchHex: m.stops[1].hex,
              indent: 1,
            });
          }
        }
      }
      return nodes;
    }

    const colorsLine = findLine(/^\s{6}"colors":/);
    if (colorsLine !== -1) {
      nodes.push({ id: 'metal-tw-colors', label: 'colors', meta: '80 stops', lineIndex: colorsLine, indent: 0 });
      for (const m of METALLICS) {
        const idx = findLine(new RegExp(`^\\s{8}"metal-${m.slug}":`), colorsLine);
        if (idx !== -1) {
          nodes.push({
            id: `metal-tw-${m.slug}`,
            label: `metal-${m.slug}`,
            meta: '0–100%',
            lineIndex: idx,
            swatchHex: m.stops[1].hex,
            indent: 1,
          });
        }
      }
    }
    const bgImgLine = findLine(/^\s{6}"backgroundImage":/);
    if (bgImgLine !== -1) {
      nodes.push({
        id: 'metal-tw-bg',
        label: 'backgroundImage',
        meta: '20 grads',
        lineIndex: bgImgLine,
        indent: 0,
      });
    }
    return nodes;
  }

  if (scope === 'skies') {
    if (format === 'figma') {
      const metaLine = findLine(/^\s{2}"\$metadata":/);
      if (metaLine !== -1) {
        nodes.push({ id: 'sky-meta', label: '$metadata', meta: 'info', lineIndex: metaLine, indent: 0 });
      }
      const rootLine = findLine(/^\s{2}"skies":/);
      if (rootLine !== -1) {
        nodes.push({ id: 'sky-root', label: 'skies', meta: '10 skies', lineIndex: rootLine, indent: 0 });
        for (const s of SKY_GRADIENTS) {
          const idx = findLine(new RegExp(`^\\s{4}"${s.slug}":`), rootLine);
          if (idx !== -1) {
            nodes.push({
              id: `sky-${s.slug}`,
              label: s.slug,
              meta: s.time,
              lineIndex: idx,
              swatchHex: s.stops[1].hex,
              indent: 1,
            });
          }
        }
      }
      return nodes;
    }

    const colorsLine = findLine(/^\s{6}"colors":/);
    if (colorsLine !== -1) {
      nodes.push({ id: 'sky-tw-colors', label: 'colors', meta: '40 stops', lineIndex: colorsLine, indent: 0 });
      for (const s of SKY_GRADIENTS) {
        const idx = findLine(new RegExp(`^\\s{8}"sky-${s.slug}":`), colorsLine);
        if (idx !== -1) {
          nodes.push({
            id: `sky-tw-${s.slug}`,
            label: `sky-${s.slug}`,
            meta: s.time,
            lineIndex: idx,
            swatchHex: s.stops[1].hex,
            indent: 1,
          });
        }
      }
    }
    const bgImgLine = findLine(/^\s{6}"backgroundImage":/);
    if (bgImgLine !== -1) {
      nodes.push({
        id: 'sky-tw-bg',
        label: 'backgroundImage',
        meta: '10 grads',
        lineIndex: bgImgLine,
        indent: 0,
      });
    }
    return nodes;
  }

  if (scope === 'textured') {
    if (format === 'figma') {
      const metaLine = findLine(/^\s{2}"\$metadata":/);
      if (metaLine !== -1) {
        nodes.push({ id: 'tex-meta', label: '$metadata', meta: 'info', lineIndex: metaLine, indent: 0 });
      }
      const rootLine = findLine(/^\s{2}"textured":/);
      if (rootLine !== -1) {
        nodes.push({ id: 'tex-root', label: 'textured', meta: '20 plates', lineIndex: rootLine, indent: 0 });
        for (const g of TEXTURED_GRADIENTS) {
          const idx = findLine(new RegExp(`^\\s{4}"${g.slug}":`), rootLine);
          if (idx !== -1) {
            nodes.push({
              id: `tex-${g.slug}`,
              label: g.slug,
              meta: g.effectLabel,
              lineIndex: idx,
              swatchHex: g.stops[2].hex,
              indent: 1,
            });
          }
        }
      }
      return nodes;
    }

    const colorsLine = findLine(/^\s{6}"colors":/);
    if (colorsLine !== -1) {
      nodes.push({ id: 'tex-tw-colors', label: 'colors', meta: '100 stops', lineIndex: colorsLine, indent: 0 });
      for (const g of TEXTURED_GRADIENTS) {
        const idx = findLine(new RegExp(`^\\s{8}"textured-${g.slug}":`), colorsLine);
        if (idx !== -1) {
          nodes.push({
            id: `tex-tw-${g.slug}`,
            label: `textured-${g.slug}`,
            meta: g.effectLabel,
            lineIndex: idx,
            swatchHex: g.stops[2].hex,
            indent: 1,
          });
        }
      }
    }
    const bgImgLine = findLine(/^\s{6}"backgroundImage":/);
    if (bgImgLine !== -1) {
      nodes.push({
        id: 'tex-tw-bg',
        label: 'backgroundImage',
        meta: '20 grads',
        lineIndex: bgImgLine,
        indent: 0,
      });
    }
    return nodes;
  }

  if (scope === 'blends') {
    if (format === 'figma') {
      const metaLine = findLine(/^\s{2}"\$metadata":/);
      if (metaLine !== -1) {
        nodes.push({ id: 'blend-meta', label: '$metadata', meta: 'info', lineIndex: metaLine, indent: 0 });
      }
      const rootLine = findLine(/^\s{2}"blends":/);
      if (rootLine !== -1) {
        nodes.push({ id: 'blend-root', label: 'blends', meta: '11 blends', lineIndex: rootLine, indent: 0 });
        for (const b of GRADIENT_BLENDS) {
          const idx = findLine(new RegExp(`^\\s{4}"${b.slug}":`), rootLine);
          if (idx !== -1) {
            nodes.push({
              id: `blend-${b.slug}`,
              label: b.slug,
              meta: '4 stops',
              lineIndex: idx,
              swatchHex: b.stops[1].hex,
              indent: 1,
            });
          }
        }
      }
      return nodes;
    }

    const colorsLine = findLine(/^\s{6}"colors":/);
    if (colorsLine !== -1) {
      nodes.push({ id: 'blend-tw-colors', label: 'colors', meta: '44 stops', lineIndex: colorsLine, indent: 0 });
      for (const b of GRADIENT_BLENDS) {
        const idx = findLine(new RegExp(`^\\s{8}"blend-${b.slug}":`), colorsLine);
        if (idx !== -1) {
          nodes.push({
            id: `blend-tw-${b.slug}`,
            label: `blend-${b.slug}`,
            meta: '0–100%',
            lineIndex: idx,
            swatchHex: b.stops[1].hex,
            indent: 1,
          });
        }
      }
    }
    const bgImgLine = findLine(/^\s{6}"backgroundImage":/);
    if (bgImgLine !== -1) {
      nodes.push({
        id: 'blend-tw-bg',
        label: 'backgroundImage',
        meta: '11 grads',
        lineIndex: bgImgLine,
        indent: 0,
      });
    }
    return nodes;
  }

  if (scope === 'gemstones') {
    if (format === 'figma') {
      const metaLine = findLine(/^\s{2}"\$metadata":/);
      if (metaLine !== -1) {
        nodes.push({ id: 'gem-meta', label: '$metadata', meta: 'info', lineIndex: metaLine, indent: 0 });
      }
      const rootLine = findLine(/^\s{2}"gemstones":/);
      if (rootLine !== -1) {
        nodes.push({ id: 'gem-root', label: 'gemstones', meta: '10 stones', lineIndex: rootLine, indent: 0 });
        for (const g of GEMSTONE_GRADIENTS) {
          const idx = findLine(new RegExp(`^\\s{4}"${g.slug}":`), rootLine);
          if (idx !== -1) {
            nodes.push({
              id: `gem-${g.slug}`,
              label: g.slug,
              meta: '5 stops',
              lineIndex: idx,
              swatchHex: g.stops[2].hex,
              indent: 1,
            });
          }
        }
      }
      return nodes;
    }

    const colorsLine = findLine(/^\s{6}"colors":/);
    if (colorsLine !== -1) {
      nodes.push({ id: 'gem-tw-colors', label: 'colors', meta: '50 stops', lineIndex: colorsLine, indent: 0 });
      for (const g of GEMSTONE_GRADIENTS) {
        const idx = findLine(new RegExp(`^\\s{8}"gem-${g.slug}":`), colorsLine);
        if (idx !== -1) {
          nodes.push({
            id: `gem-tw-${g.slug}`,
            label: `gem-${g.slug}`,
            meta: '0–100%',
            lineIndex: idx,
            swatchHex: g.stops[2].hex,
            indent: 1,
          });
        }
      }
    }
    const bgImgLine = findLine(/^\s{6}"backgroundImage":/);
    if (bgImgLine !== -1) {
      nodes.push({
        id: 'gem-tw-bg',
        label: 'backgroundImage',
        meta: '10 grads',
        lineIndex: bgImgLine,
        indent: 0,
      });
    }
    return nodes;
  }

  const includeAllShades = scope === 'all';

  if (format === 'figma') {
    const metaLine = findLine(/^\s{2}"\$metadata":/);
    if (metaLine !== -1) {
      nodes.push({
        id: 'meta',
        label: '$metadata',
        meta: 'info',
        lineIndex: metaLine,
        indent: 0,
      });
    }

    const globalLine = findLine(/^\s{2}"global":/);
    if (globalLine !== -1) {
      nodes.push({
        id: 'global',
        label: 'global',
        meta: '10 scales',
        lineIndex: globalLine,
        indent: 0,
      });

      for (const family of PALETTE) {
        const idx = findLine(new RegExp(`^\\s{4}"${family.id}":`), globalLine);
        if (idx !== -1) {
          nodes.push({
            id: `global-${family.id}`,
            label: family.id,
            meta: '50–900',
            lineIndex: idx,
            swatchHex: family.mainHex,
            indent: 1,
          });
        }
      }
    }

    const semanticLine = findLine(/^\s{2}"semantic":/);
    if (semanticLine !== -1) {
      nodes.push({
        id: 'semantic',
        label: 'semantic',
        meta: '10 roles',
        lineIndex: semanticLine,
        indent: 0,
      });

      if (!includeAllShades) {
        for (const family of PALETTE) {
          const roleKey = family.role.toLowerCase();
          const idx = findLine(new RegExp(`^\\s{4}"${roleKey}":`), semanticLine);
          if (idx !== -1) {
            nodes.push({
              id: `semantic-${roleKey}`,
              label: roleKey,
              meta: family.name,
              lineIndex: idx,
              swatchHex: family.mainHex,
              indent: 1,
            });
          }
        }
      }
    }
    return nodes;
  }

  // Tailwind JSON format
  if (includeAllShades) {
    const colorsLine = findLine(/^\s{6}"colors":/);
    if (colorsLine !== -1) {
      nodes.push({
        id: 'colors',
        label: 'theme.extend.colors',
        meta: 'root',
        lineIndex: colorsLine,
        indent: 0,
      });

      const firstSemanticIdx = findLine(/^\s{8}"canvas":/, colorsLine);
      if (firstSemanticIdx !== -1) {
        nodes.push({
          id: 'tw-semantic',
          label: 'semantic aliases',
          meta: '10 roles',
          lineIndex: firstSemanticIdx,
          indent: 0,
        });
      }

      for (const family of PALETTE) {
        const idx = findLine(new RegExp(`^\\s{8}"${family.id}":\\s*\\{`), colorsLine);
        if (idx !== -1) {
          nodes.push({
            id: `tw-${family.id}`,
            label: family.id,
            meta: 'DEFAULT + 10',
            lineIndex: idx,
            swatchHex: family.mainHex,
            indent: 1,
          });
        }
      }
    }
  } else {
    for (const family of PALETTE) {
      const roleKey = family.role.toLowerCase();
      const idx = findLine(new RegExp(`^\\s{2}"${roleKey}":`));
      if (idx !== -1) {
        nodes.push({
          id: `role-${roleKey}`,
          label: roleKey,
          meta: family.mainHex,
          lineIndex: idx,
          swatchHex: family.mainHex,
          indent: 0,
        });
      }
    }
  }

  return nodes;
}

function renderJsonLine(line: string): React.ReactNode {
  // Match key-value pair: indent + "key" + ": " + value + optional trailing comma
  const kvMatch = line.match(/^(\s*)("[^"]+")(:\s*)(.*)$/);
  if (kvMatch) {
    const [, indent, rawKey, colon, rest] = kvMatch;
    const isMetaKey =
      rawKey.startsWith('"$') || rawKey === '"DEFAULT"' || rawKey === '"colors"';

    // Check if value is a quoted string
    const strMatch = rest.match(/^("([^"]*)")(,?)$/);
    if (strMatch) {
      const [, fullStr, innerVal, comma] = strMatch;
      const isHex = /^#[0-9A-Fa-f]{6}$/.test(innerVal);
      const isAlias = /^\{[^}]+\}$/.test(innerVal);
      const isGradient = innerVal.startsWith('linear-gradient(');

      return (
        <>
          <span>{indent}</span>
          <span className={isMetaKey ? 'text-[#A5B8FF]' : 'text-[#B5D0FF]'}>{rawKey}</span>
          <span className="text-[#9B9994]">{colon}</span>
          {isHex ? (
            <span className="inline-flex items-center gap-1.5 align-baseline">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-inset ring-white/25 translate-y-[1px] shrink-0"
                style={{ backgroundColor: innerVal }}
                aria-hidden="true"
              />
              <span className="text-[#FCD099]">{fullStr}</span>
            </span>
          ) : isGradient ? (
            <span className="inline-flex items-center gap-1.5 align-baseline">
              <span
                className="inline-block w-5 h-2.5 rounded-full ring-1 ring-inset ring-white/25 translate-y-[1px] shrink-0"
                style={{ background: innerVal }}
                aria-hidden="true"
              />
              <span className="text-[#FCD099]">{fullStr}</span>
            </span>
          ) : isAlias ? (
            <span className="text-[#AEC5AB]">{fullStr}</span>
          ) : (
            <span className="text-[#FEC9BD]">{fullStr}</span>
          )}
          {comma && <span className="text-[#9B9994]">{comma}</span>}
        </>
      );
    }

    // Numeric or structural value ({, [, number)
    const numMatch = rest.match(/^(\d+)(,?)$/);
    if (numMatch) {
      return (
        <>
          <span>{indent}</span>
          <span className={isMetaKey ? 'text-[#A5B8FF]' : 'text-[#B5D0FF]'}>{rawKey}</span>
          <span className="text-[#9B9994]">{colon}</span>
          <span className="text-[#FCD099]">{numMatch[1]}</span>
          {numMatch[2] && <span className="text-[#9B9994]">{numMatch[2]}</span>}
        </>
      );
    }

    return (
      <>
        <span>{indent}</span>
        <span className={isMetaKey ? 'text-[#A5B8FF]' : 'text-[#B5D0FF]'}>{rawKey}</span>
        <span className="text-[#9B9994]">{colon}</span>
        <span className="text-[#9B9994]">{rest}</span>
      </>
    );
  }

  // Standalone array string element
  const arrStrMatch = line.match(/^(\s*)("[^"]+")(,?)$/);
  if (arrStrMatch) {
    return (
      <>
        <span>{arrStrMatch[1]}</span>
        <span className="text-[#FEC9BD]">{arrStrMatch[2]}</span>
        {arrStrMatch[3] && <span className="text-[#9B9994]">{arrStrMatch[3]}</span>}
      </>
    );
  }

  // Braces / brackets
  return <span className="text-[#9B9994]">{line}</span>;
}

function renderCodeLine(line: string, isJson: boolean): React.ReactNode {
  if (isJson) {
    return renderJsonLine(line);
  }

  const trimmed = line.trimStart();
  if (trimmed.startsWith('/*') || trimmed.startsWith('//')) {
    return <span className="text-[#9B9994]">{line}</span>;
  }

  const parts = line.split(HEX_PATTERN);
  if (parts.length === 1) {
    return line;
  }

  return parts.map((part, i) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(part)) {
      return (
        <span key={i} className="inline-flex items-center gap-1.5 align-baseline">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-inset ring-white/25 translate-y-[1px] shrink-0"
            style={{ backgroundColor: part }}
            aria-hidden="true"
          />
          <span className="text-[#FCD099]">{part}</span>
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function triggerFileDownload(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const ExportStudio: React.FC<ExportStudioProps> = ({ onCopy }) => {
  const [format, setFormat] = useState<ExportFormat>('figma');
  const [scope, setScope] = useState<ExportScope>('all');
  const [copied, setCopied] = useState<boolean>(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState<boolean>(false);
  const [downloadedPreset, setDownloadedPreset] = useState<string | null>(null);
  const [activeOutlineId, setActiveOutlineId] = useState<string | null>(null);
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const themeDropdownRef = useDropdownTransition<HTMLDivElement>(themeMenuOpen);
  const codeScrollRef = useRef<HTMLDivElement | null>(null);
  const lineHighlightTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const downloadTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (lineHighlightTimerRef.current) {
        window.clearTimeout(lineHighlightTimerRef.current);
      }
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (downloadTimerRef.current) {
        window.clearTimeout(downloadTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!themeMenuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [themeMenuOpen]);

  const code = useMemo(() => {
    if (scope === 'metallics') {
      return generateMetallicsExportCode(format);
    }
    if (scope === 'skies') {
      return generateSkiesExportCode(format);
    }
    if (scope === 'textured') {
      return generateTexturedExportCode(format);
    }
    if (scope === 'blends') {
      return generateBlendsExportCode(format);
    }
    if (scope === 'gemstones') {
      return generateGemstonesExportCode(format);
    }
    return generateExportCode(format, scope === 'all');
  }, [format, scope]);

  const lines = useMemo(() => code.split('\n'), [code]);
  const activeMeta = FORMAT_TABS.find((t) => t.id === format) ?? FORMAT_TABS[0];
  const filename = useMemo(() => getFilename(format, scope), [format, scope]);
  const byteSize = useMemo(() => formatByteSize(code), [code]);

  const jsonOutline = useMemo(
    () => (activeMeta.isJson ? buildJsonOutline(lines, format, scope) : []),
    [activeMeta.isJson, lines, format, scope]
  );

  // Reset scroll & outline highlight when switching format/scope
  useEffect(() => {
    setActiveOutlineId(jsonOutline[0]?.id ?? null);
    setHighlightedLine(null);
    if (codeScrollRef.current) {
      codeScrollRef.current.scrollTop = 0;
    }
  }, [format, scope, jsonOutline]);

  const handleJumpToLine = (node: OutlineNode) => {
    setActiveOutlineId(node.id);
    setHighlightedLine(node.lineIndex);

    const container = codeScrollRef.current;
    if (container) {
      const targetEl = container.querySelector<HTMLElement>(
        `[data-code-line="${node.lineIndex}"]`
      );
      if (targetEl) {
        const targetTop = targetEl.offsetTop - 20;
        container.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'smooth',
        });
      }
    }

    if (lineHighlightTimerRef.current) {
      window.clearTimeout(lineHighlightTimerRef.current);
    }
    lineHighlightTimerRef.current = window.setTimeout(() => {
      setHighlightedLine(null);
    }, 1800);
  };

  const handleCopyCode = () => {
    const scopeLabel =
      scope === 'gemstones'
        ? '10 gemstones'
        : scope === 'blends'
          ? '11 blends'
          : scope === 'textured'
            ? '20 textured'
            : scope === 'skies'
              ? '10 skies'
              : scope === 'metallics'
                ? '20 metallics'
                : scope === 'all'
                  ? '100 shades'
                  : '10 roles';
    onCopy(code, `${activeMeta.label} (${scopeLabel})`, '#3A4FD1');
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const handleDownload = () => {
    triggerFileDownload(code, filename, activeMeta.mime);
  };

  const handleDownloadJsonTheme = (preset: JsonThemePreset) => {
    const content = generateJsonThemeFile(preset);
    const presetFilename =
      preset === 'figma'
        ? 'chroma-folio-figma-tokens.json'
        : 'chroma-folio-tailwind-theme.json';

    // Sync preview window to the chosen JSON theme file so structure matches download
    setFormat(preset === 'figma' ? 'figma' : 'json');
    setScope('all');

    triggerFileDownload(content, presetFilename, 'application/json');
    setThemeMenuOpen(false);
    setDownloadedPreset(preset === 'figma' ? 'Figma Tokens' : 'Tailwind JSON');
    if (downloadTimerRef.current) window.clearTimeout(downloadTimerRef.current);
    downloadTimerRef.current = window.setTimeout(() => setDownloadedPreset(null), 2000);
  };

  const handlePreviewJsonPreset = (preset: JsonThemePreset) => {
    setFormat(preset === 'figma' ? 'figma' : 'json');
    setScope('all');
    setThemeMenuOpen(false);
  };

  return (
    <section id="export" className="scroll-mt-24 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Row 1: Editorial Heading + Primary JSON Theme Download */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 sm:mb-7">
          <div>
            <p className="text-xs font-medium text-[#686F76]">09 · Developer Handoff</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
              Token Export Studio
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
              Inspect the generated JSON theme structure live—or switch to CSS, Tailwind v4, and
              TypeScript—before copying or downloading your design tokens.
            </p>
          </div>

          {/* Dedicated JSON Theme File Download Button + Format Menu */}
          <div ref={menuContainerRef} className="relative self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium bg-[#1F1E1C] hover:bg-[#3A4FD1] text-[#F3F1EC] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1EC]"
            >
              <IconSwap
                state={downloadedPreset ? 'b' : 'a'}
                iconA={<FileJson className="w-3.5 h-3.5" />}
                iconB={<Check className="w-3.5 h-3.5 text-[#AEC5AB]" />}
              />
              <TextSwap
                text={
                  downloadedPreset
                    ? `Downloaded ${downloadedPreset}`
                    : 'Download JSON Theme'
                }
              />
              {!downloadedPreset && (
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-80 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
                    themeMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              )}
            </button>

            <div
              ref={themeDropdownRef}
              role="menu"
              aria-label="Choose JSON theme format"
              aria-hidden={!themeMenuOpen}
              inert={!themeMenuOpen || undefined}
              data-origin="top-right"
              className="t-dropdown absolute left-0 md:left-auto md:right-0 mt-2 w-[min(320px,calc(100vw-3rem))] sm:w-80 rounded-xl bg-[#FAF9F6] border border-[#1F1E1C]/[0.12] shadow-lg py-1.5 z-30"
            >
              <div className="px-4 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1F1E1C]">
                    Figma Tokens (W3C DTCG)
                  </span>
                  <span className="font-mono text-[10px] text-[#686F76]">.json</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#686F76] leading-snug">
                  All 100 shades &amp; semantic aliases using{' '}
                  <span className="font-mono">$value</span> /{' '}
                  <span className="font-mono">$type</span>.
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handlePreviewJsonPreset('figma')}
                    className="flex-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#1F1E1C] bg-[#F3F1EC] hover:bg-[#EFEBE2] border border-[#1F1E1C]/[0.10] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45"
                  >
                    Preview Structure
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleDownloadJsonTheme('figma')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-[#1F1E1C] hover:bg-[#3A4FD1] text-[#F3F1EC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

              <div className="my-1 border-t border-[#1F1E1C]/[0.07]" aria-hidden="true" />

              <div className="px-4 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1F1E1C]">
                    Tailwind JSON Config
                  </span>
                  <span className="font-mono text-[10px] text-[#686F76]">.json</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#686F76] leading-snug">
                  Ready for <span className="font-mono">theme.extend.colors</span> with{' '}
                  <span className="font-mono">DEFAULT</span> anchors.
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handlePreviewJsonPreset('tailwind-json')}
                    className="flex-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#1F1E1C] bg-[#F3F1EC] hover:bg-[#EFEBE2] border border-[#1F1E1C]/[0.10] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45"
                  >
                    Preview Structure
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleDownloadJsonTheme('tailwind-json')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-[#1F1E1C] hover:bg-[#3A4FD1] text-[#F3F1EC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4FD1]/45"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Export Scope Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
          <SegmentedControl
            options={SCOPE_OPTIONS}
            value={scope}
            onChange={setScope}
            ariaLabel="Export scope"
            wrap
          />
          <span className="text-xs font-mono text-[#686F76] tabular-nums">
            <NumberPopIn value={String(lines.length)} /> lines · <NumberPopIn value={byteSize} />
          </span>
        </div>

        {/* Visual Code Preview Window */}
        <div className="rounded-xl overflow-hidden border border-[#1F1E1C]/[0.16] bg-[#1F1E1C] text-[#F3F1EC] shadow-[0_18px_40px_rgba(31,30,28,0.10)]">
          {/* Window Header Bar (Filename + Schema Meta) */}
          <div className="px-5 sm:px-6 py-3 bg-[#181715] border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {activeMeta.isJson ? (
                <Braces className="w-3.5 h-3.5 text-[#A5B8FF] shrink-0" aria-hidden="true" />
              ) : (
                <FileCode2 className="w-3.5 h-3.5 text-[#A3A19F] shrink-0" aria-hidden="true" />
              )}
              <span className="font-mono text-xs text-[#F3F1EC] truncate">{filename}</span>
              <span className="hidden sm:inline-block h-3 w-px bg-white/10" aria-hidden="true" />
              <span className="hidden sm:inline text-[11px] text-[#A3A19F] truncate">
                {activeMeta.schemaNote}
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] text-[#A3A19F] tabular-nums shrink-0">
              <span>{lines.length} lines</span>
              <span aria-hidden="true">·</span>
              <span>{byteSize}</span>
              {activeMeta.isJson && (
                <>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="hidden sm:inline text-[#AEC5AB]">Valid JSON</span>
                </>
              )}
            </div>
          </div>

          {/* Format Tabs + Action Controls */}
          <div className="px-5 sm:px-6 py-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Export format"
            >
              {FORMAT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={format === tab.id}
                  onClick={() => setFormat(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/60 ${
                    format === tab.id
                      ? 'bg-[#3C3A36] text-[#F3F1EC] ring-1 ring-white/[0.10]'
                      : 'text-[#A3A19F] hover:text-[#F3F1EC]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.isJson && (
                    <span
                      className={`font-mono text-[10px] ${
                        format === tab.id ? 'text-[#B5D0FF]' : 'text-[#9B9994]'
                      }`}
                    >
                      .json
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-white/[0.14] text-[#ECEBE8] hover:border-white/[0.3] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/60"
              >
                <CopyButtonContent
                  copied={copied}
                  idleLabel="Copy"
                  checkClassName="text-[#AEC5AB]"
                />
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#3A4FD1] hover:bg-[#5878FA] text-[#F4F7FF] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/70"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download .{activeMeta.ext}</span>
              </button>
            </div>
          </div>

          {/* Main Code Preview Body (Split Structure Outline + Code Pane for JSON) */}
          <div className="flex flex-col lg:flex-row">
            <aside
              aria-label="JSON structure outline"
              aria-hidden={!(activeMeta.isJson && jsonOutline.length > 0)}
              inert={!(activeMeta.isJson && jsonOutline.length > 0) || undefined}
              className={`t-resize shrink-0 bg-[#1A1917] overflow-hidden ${
                activeMeta.isJson && jsonOutline.length > 0
                  ? 'w-full lg:w-64 xl:w-72 border-b lg:border-b-0 lg:border-r border-white/[0.07] max-h-48 lg:max-h-[480px]'
                  : 'w-0 max-h-0 border-0 pointer-events-none'
              }`}
            >
              <div
                data-open={activeMeta.isJson && jsonOutline.length > 0 ? 'true' : 'false'}
                style={{ '--panel-translate-y': 'var(--distance-base)' } as React.CSSProperties}
                className="t-panel-slide p-4 max-h-48 lg:max-h-[480px] overflow-y-auto lg:w-64 xl:w-72"
              >
                <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-white/[0.06]">
                  <span className="text-[11px] font-medium text-[#C8C6C2]">
                    JSON Structure
                  </span>
                  <span className="font-mono text-[10px] text-[#9B9994] tabular-nums">
                    Jump to key
                  </span>
                </div>

                <nav className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-0.5">
                  {jsonOutline.map((node) => {
                    const isActive = activeOutlineId === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleJumpToLine(node)}
                        className={`w-full flex items-center justify-between gap-2 py-1.5 rounded-md text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E9AFF]/60 ${
                          node.indent === 1 ? 'px-2.5 lg:pl-5 lg:pr-2.5' : 'px-2.5'
                        } ${
                          isActive
                            ? 'bg-white/[0.08] text-[#F3F1EC]'
                            : 'text-[#A3A19F] hover:text-[#F3F1EC] hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {node.swatchHex ? (
                            <span
                              className="w-2.5 h-2.5 rounded-full ring-1 ring-inset ring-white/25 shrink-0"
                              style={{ backgroundColor: node.swatchHex }}
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronRight
                              className={`w-3 h-3 shrink-0 ${
                                isActive ? 'text-[#A5B8FF]' : 'text-[#9B9994]'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-mono text-[11px] truncate">{node.label}</span>
                        </span>

                        {node.meta && (
                          <span className="font-mono text-[10px] text-[#9B9994] shrink-0 tabular-nums">
                            {node.meta}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Syntax-Highlighted Scrollable Code Preview */}
            <div
              ref={codeScrollRef}
              className="relative flex-1 overflow-auto max-h-[480px] py-5 px-5 sm:px-6 font-mono text-xs sm:text-[13px] leading-[1.7] text-[#ECEBE8] tabular-nums"
            >
              <pre className="m-0">
                <code>
                  {lines.map((line, index) => {
                    const isJumpTarget = highlightedLine === index;
                    return (
                      <div
                        key={index}
                        data-code-line={index}
                        className={`flex gap-5 px-2 -mx-2 rounded-xs transition-colors duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
                          isJumpTarget
                            ? 'bg-[#3A4FD1]/28 ring-1 ring-inset ring-[#7E9AFF]/40'
                            : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <span
                          className={`select-none w-8 text-right shrink-0 ${
                            isJumpTarget ? 'text-[#A5B8FF]' : 'text-[#8E8C88]'
                          }`}
                          aria-hidden="true"
                        >
                          {index + 1}
                        </span>
                        <span className="whitespace-pre">
                          {renderCodeLine(line, activeMeta.isJson)}
                        </span>
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>
          </div>

          {/* Window Footer Summary Bar */}
          <div className="px-5 sm:px-6 py-3 bg-[#181715] border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#A3A19F]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                {scope === 'gemstones'
                  ? '10 gemstone gradients · 50 five-stop values + from/via/to Tailwind shorthand'
                  : scope === 'blends'
                    ? '11 ambient gradient blends · 44 color stops + CSS linear & mesh gradients'
                    : scope === 'textured'
                      ? '20 textured gradients · 100 five-stop values (0% → 100%) + CSS linear-gradients'
                      : scope === 'skies'
                        ? '10 atmospheric sky gradients · 40 solar stops (04:58 → 23:30) + CSS linear-gradients'
                        : scope === 'metallics'
                          ? '20 metallic finishes · 80 gradient stops (0%, 33%, 67%, 100%) + CSS linear-gradients'
                          : scope === 'all'
                            ? '10 color families · 100 shade stops (50–900) + semantic aliases'
                            : '10 core semantic role anchors only'}
              </span>
            </div>
            <span className="font-mono tabular-nums text-[#A3A19F]">
              UTF-8 · {activeMeta.ext.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
