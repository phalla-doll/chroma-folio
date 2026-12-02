export type ShadeStep = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

export const SHADE_STEPS: ShadeStep[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

export type ColorGroup = 'neutral' | 'semantic';

export type CopyFormat = 'hex' | 'rgb' | 'oklch' | 'css';

export interface ShadeNote {
  step: ShadeStep;
  note: string;
}

export interface ColorFamily {
  id: string;
  index: string;
  name: string;
  role: string;
  group: ColorGroup;
  description: string;
  token: string;
  mainShade: ShadeStep;
  mainHex: string;
  mainRgb: string;
  mainOklch: string;
  contrastRef: {
    light: string;
    dark: string;
  };
  shades: Record<ShadeStep, string>;
  notes?: Partial<Record<ShadeStep, string>>;
}

export const PALETTE: ColorFamily[] = [
  {
    id: 'paper',
    index: '01',
    name: 'Paper',
    role: 'Canvas',
    group: 'neutral',
    description: 'Warm archival ground that replaces sterile white across primary layouts and reading surfaces.',
    token: '--paper-50',
    mainShade: 50,
    mainHex: '#F3F1EC',
    mainRgb: '243 241 236',
    mainOklch: '95.8% 0.007 89',
    contrastRef: {
      light: 'Aa 1.1',
      dark: 'Aa 16.3 AAA',
    },
    shades: {
      50: '#F3F1EC',
      100: '#EDEBE6',
      200: '#D9D7D2',
      300: '#BFBDB9',
      400: '#A3A19D',
      500: '#888681',
      600: '#6D6C67',
      700: '#54524E',
      800: '#3C3A36',
      900: '#252420',
    },
  },
  {
    id: 'stone',
    index: '02',
    name: 'Stone',
    role: 'Surface',
    group: 'neutral',
    description: 'Tactile warm-neutral elevation tone for structural containers, hairlines, and secondary panels.',
    token: '--stone-200',
    mainShade: 200,
    mainHex: '#DAD6CD',
    mainRgb: '218 214 205',
    mainOklch: '87.7% 0.013 87',
    contrastRef: {
      light: 'Aa 1.5',
      dark: 'Aa 12.7 AAA',
    },
    shades: {
      50: '#FBF6ED',
      100: '#EFEBE2',
      200: '#DAD6CD',
      300: '#C1BDB5',
      400: '#A5A199',
      500: '#89867E',
      600: '#6F6B63',
      700: '#565248',
      800: '#3D3A33',
      900: '#27241D',
    },
  },
  {
    id: 'slate',
    index: '03',
    name: 'Slate',
    role: 'Muted',
    group: 'neutral',
    description: 'Cool-leaning neutral reserved for secondary prose, metadata captions, and subtle interface chrome.',
    token: '--slate-600',
    mainShade: 600,
    mainHex: '#686F76',
    mainRgb: '107 111 118',
    mainOklch: '54.1% 0.012 262',
    contrastRef: {
      light: 'Aa 5.0 AA',
      dark: 'Aa 3.7 AA L',
    },
    shades: {
      50: '#F3F7FE',
      100: '#E7EBF3',
      200: '#D3D8E0',
      300: '#B9BEC6',
      400: '#9DA2A9',
      500: '#82868E',
      600: '#686F76',
      700: '#4F5359',
      800: '#373841',
      900: '#21242A',
    },
  },
  {
    id: 'graphite',
    index: '04',
    name: 'Graphite',
    role: 'Ink',
    group: 'neutral',
    description: 'Deep letterpress charcoal for primary display headlines, body text, and high-contrast surfaces.',
    token: '--graphite-900',
    mainShade: 900,
    mainHex: '#1F1E1C',
    mainRgb: '31 30 28',
    mainOklch: '23.5% 0.004 85',
    contrastRef: {
      light: 'Aa 16.7 AAA',
      dark: 'Aa 1.1',
    },
    shades: {
      50: '#F8F7F4',
      100: '#ECEBE8',
      200: '#D9D7D4',
      300: '#BFBDB8',
      400: '#A3A19F',
      500: '#878683',
      600: '#6D6C69',
      700: '#535250',
      800: '#3B3A38',
      900: '#1F1E1C',
    },
  },
  {
    id: 'indigo',
    index: '05',
    name: 'Indigo',
    role: 'Primary',
    group: 'semantic',
    description: 'Confident ultramarine anchor for primary actions, active navigation states, and focus rings.',
    token: '--indigo-600',
    mainShade: 600,
    mainHex: '#3A4FD1',
    mainRgb: '58 79 209',
    mainOklch: '49.5% 0.200 270',
    contrastRef: {
      light: 'Aa 6.5 AA',
      dark: 'Aa 2.8',
    },
    shades: {
      50: '#F4F7FF',
      100: '#E4EBFE',
      200: '#C9D6FE',
      300: '#A5B8FF',
      400: '#7E9AFF',
      500: '#5878FA',
      600: '#3A4FD1',
      700: '#3245AC',
      800: '#282EB4',
      900: '#1D175F',
    },
  },
  {
    id: 'sky',
    index: '06',
    name: 'Sky',
    role: 'Info',
    group: 'semantic',
    description: 'Clear cerulean tone for informational notices, active links, and analytical highlights.',
    token: '--sky-500',
    mainShade: 500,
    mainHex: '#4C93C9',
    mainRgb: '76 147 201',
    mainOklch: '64.0% 0.108 244',
    contrastRef: {
      light: 'Aa 3.3 AA L',
      dark: 'Aa 5.6 AA',
    },
    shades: {
      50: '#F0F8FE',
      100: '#DBEEFE',
      200: '#B5D0FF',
      300: '#8EC4F1',
      400: '#6AABD9',
      500: '#4C93C9',
      600: '#3D71A1',
      700: '#2E5780',
      800: '#1A3E60',
      900: '#01263F',
    },
    notes: {
      700: 'Corrected from OCR ambiguity (#2E5700 → #2E5780 per original reference plate).',
    },
  },
  {
    id: 'coral',
    index: '07',
    name: 'Coral',
    role: 'Accent',
    group: 'semantic',
    description: 'Sunlit vermilion-terracotta accent bringing warmth to editorial callouts and highlights.',
    token: '--coral-500',
    mainShade: 500,
    mainHex: '#E26648',
    mainRgb: '226 102 75',
    mainOklch: '65.7% 0.161 34',
    contrastRef: {
      light: 'Aa 3.4 AA L',
      dark: 'Aa 5.5 AA',
    },
    shades: {
      50: '#FFF4F1',
      100: '#FFE4DE',
      200: '#FEC9BD',
      300: '#FFA28C',
      400: '#EC7E65',
      500: '#E26648',
      600: '#B1432C',
      700: '#8D2E1A',
      800: '#6A1A08',
      900: '#470A01',
    },
    notes: {
      900: 'Corrected from OCR ambiguity (#47DA01 → #470A01 per original reference plate).',
    },
  },
  {
    id: 'amber',
    index: '08',
    name: 'Amber',
    role: 'Warning',
    group: 'semantic',
    description: 'Burnished ochre signal for cautionary states, pending reviews, and attention markers.',
    token: '--amber-400',
    mainShade: 400,
    mainHex: '#E0A23A',
    mainRgb: '224 162 58',
    mainOklch: '75.4% 0.137 76',
    contrastRef: {
      light: 'Aa 2.2',
      dark: 'Aa 8.3 AAA',
    },
    shades: {
      50: '#FFF5EB',
      100: '#FFE7C7',
      200: '#FCD099',
      300: '#E5B46C',
      400: '#E0A23A',
      500: '#B27901',
      600: '#9D6102',
      700: '#6F4A03',
      800: '#503400',
      900: '#332001',
    },
    notes: {
      600: 'Corrected from OCR ambiguity (#9D6182 → #9D6102 per original reference plate).',
    },
  },
  {
    id: 'sage',
    index: '09',
    name: 'Sage',
    role: 'Success',
    group: 'semantic',
    description: 'Botanical mineral green signaling confirmation, verified status, and balanced growth.',
    token: '--sage-500',
    mainShade: 500,
    mainHex: '#6E8A6A',
    mainRgb: '110 138 106',
    mainOklch: '60.3% 0.057 142',
    contrastRef: {
      light: 'Aa 3.8 AA L',
      dark: 'Aa 4.8 AA',
    },
    shades: {
      50: '#EBFDEB',
      100: '#DEF2DB',
      200: '#CADFC6',
      300: '#AEC5AB',
      400: '#90AABD',
      500: '#6E8A6A',
      600: '#5B7457',
      700: '#445941',
      800: '#2E482C',
      900: '#1A2818',
    },
    notes: {
      400: 'Preserved as #90AABD from the source reference card.',
    },
  },
  {
    id: 'crimson',
    index: '10',
    name: 'Crimson',
    role: 'Danger',
    group: 'semantic',
    description: 'Measured vermilion-red reserved for destructive actions, validation errors, and critical alerts.',
    token: '--crimson-600',
    mainShade: 600,
    mainHex: '#C23B38',
    mainRgb: '194 59 59',
    mainOklch: '55.1% 0.172 25',
    contrastRef: {
      light: 'Aa 5.3 AA',
      dark: 'Aa 3.5 AA L',
    },
    shades: {
      50: '#FEF4F3',
      100: '#FFE4E1',
      200: '#FFCBC3',
      300: '#FFA099',
      400: '#F17771',
      500: '#D95450',
      600: '#C23B38',
      700: '#912727',
      800: '#6D1216',
      900: '#4A0107',
    },
  },
];

// --- Color Math Utilities ---

export function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function formatRgbFromHex(hex: string): string {
  const [r, g, b] = hexToRgbTuple(hex);
  return `${r} ${g} ${b}`;
}

function srgbChannelToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

/**
 * Exact CSS Color 4 conversion from sRGB HEX to OKLCH string (e.g. "65.7% 0.161 34")
 */
export function formatOklchFromHex(hex: string): string {
  const [r8, g8, b8] = hexToRgbTuple(hex);
  const r = srgbChannelToLinear(r8);
  const g = srgbChannelToLinear(g8);
  const b = srgbChannelToLinear(b8);

  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bVal = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const C = Math.sqrt(a * a + bVal * bVal);
  let H = (Math.atan2(bVal, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  const lPct = (Math.max(0, Math.min(1, L)) * 100).toFixed(1);
  const cStr = C.toFixed(3);
  const hStr = C < 0.0005 ? '0' : Math.round(H).toString();

  return `${lPct}% ${cStr} ${hStr}`;
}

export function getRelativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgbTuple(hex);
  return (
    0.2126 * srgbChannelToLinear(r) +
    0.7152 * srgbChannelToLinear(g) +
    0.0722 * srgbChannelToLinear(b)
  );
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getContrastRating(ratio: number): 'AAA' | 'AA' | 'AA L' | 'Fail' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA L';
  return 'Fail';
}

/**
 * Returns crisp accessible foreground text color (Graphite 900 or Paper 50) for a given swatch hex.
 */
export function getReadableInk(bgHex: string): string {
  const onDark = getContrastRatio(bgHex, '#1F1E1C');
  const onLight = getContrastRatio(bgHex, '#F3F1EC');
  return onDark >= onLight ? '#1F1E1C' : '#F3F1EC';
}

export interface GradientStopSample {
  position: number;
  hex: string;
}

/**
 * Samples an interpolated sRGB hex color at `percent` (0–100) along a linear gradient's stops.
 */
export function sampleLinearGradientHex(
  stops: readonly GradientStopSample[],
  percent: number
): string {
  if (stops.length === 0) return '#F3F1EC';
  if (stops.length === 1 || percent <= stops[0].position) return stops[0].hex;
  const last = stops[stops.length - 1];
  if (percent >= last.position) return last.hex;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (percent >= a.position && percent <= b.position) {
      const span = b.position - a.position;
      const t = span <= 0 ? 0 : (percent - a.position) / span;
      const [r1, g1, b1] = hexToRgbTuple(a.hex);
      const [r2, g2, b2] = hexToRgbTuple(b.hex);
      const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
      return `#${toHex(r1 + (r2 - r1) * t)}${toHex(g1 + (g2 - g1) * t)}${toHex(b1 + (b2 - b1) * t)}`;
    }
  }
  return last.hex;
}

/**
 * Computes readable corner inks for wide gradient card headers across 90°, 135°, and 180° angles.
 */
export function getLinearCornerInks(
  stops: readonly GradientStopSample[],
  angle: 90 | 135 | 180
): { topLeftInk: string; bottomLeftInk: string; bottomRightInk: string } {
  // Sample points account for label inset (~10% horizontally, ~15% vertically) and
  // CSS 135deg gradient projection t = (x + y) / (W + H) on wide specimen plates.
  const topLeftPos = angle === 90 ? 6 : 8;
  const bottomLeftPos = angle === 90 ? 6 : angle === 180 ? 88 : 28;
  const bottomRightPos = angle === 90 ? 90 : angle === 180 ? 88 : 85;

  return {
    topLeftInk: getReadableInk(sampleLinearGradientHex(stops, topLeftPos)),
    bottomLeftInk: getReadableInk(sampleLinearGradientHex(stops, bottomLeftPos)),
    bottomRightInk: getReadableInk(sampleLinearGradientHex(stops, bottomRightPos)),
  };
}

export function getShadeValues(family: ColorFamily, step: ShadeStep) {
  const hex = family.shades[step];
  const isMain = step === family.mainShade;
  const rgb = isMain ? family.mainRgb : formatRgbFromHex(hex);
  const oklch = isMain ? family.mainOklch : formatOklchFromHex(hex);
  const token = `--${family.id}-${step}`;

  const ratioOnLight = getContrastRatio(hex, '#FFFFFF');
  const ratioOnPaper = getContrastRatio(hex, '#F3F1EC');
  const ratioOnGraphite = getContrastRatio(hex, '#1F1E1C');

  return {
    hex,
    rgb,
    oklch,
    token,
    isMain,
    ratioOnLight,
    ratioOnPaper,
    meetsAAOnPaper: ratioOnPaper >= 4.5,
    ratioOnGraphite,
    ratingOnLight: getContrastRating(ratioOnLight),
    ratingOnGraphite: getContrastRating(ratioOnGraphite),
  };
}

export function formatCopyValue(
  family: ColorFamily,
  step: ShadeStep,
  format: CopyFormat
): string {
  const vals = getShadeValues(family, step);
  switch (format) {
    case 'hex':
      return vals.hex;
    case 'rgb':
      return `rgb(${vals.rgb})`;
    case 'oklch':
      return `oklch(${vals.oklch})`;
    case 'css':
      return `var(${vals.token})`;
  }
}

// --- Export Generators ---

export type ExportFormat = 'css' | 'tailwind' | 'figma' | 'json' | 'ts';

export type JsonThemePreset = 'figma' | 'tailwind-json';

export function generateJsonThemeFile(preset: JsonThemePreset): string {
  if (preset === 'figma') {
    const globalTokens = Object.fromEntries(
      PALETTE.map((c) => [
        c.id,
        Object.fromEntries(
          SHADE_STEPS.map((step) => [
            String(step),
            {
              $value: c.shades[step],
              $type: 'color',
              ...(step === c.mainShade
                ? { $description: `${c.name} ${step} — ${c.role} anchor` }
                : {}),
            },
          ])
        ),
      ])
    );

    const semanticTokens = Object.fromEntries(
      PALETTE.map((c) => [
        c.role.toLowerCase(),
        {
          $value: `{global.${c.id}.${c.mainShade}}`,
          $type: 'color',
          $description: `${c.name} (${c.role}) — ${c.description}`,
        },
      ])
    );

    return JSON.stringify(
      {
        $metadata: {
          name: 'Chroma Folio 10-Color Design System',
          source: 'https://x.com/volkanakielle/status/2127090722142892328',
          tokenSetOrder: ['global', 'semantic'],
        },
        global: globalTokens,
        semantic: semanticTokens,
      },
      null,
      2
    );
  }

  // Tailwind JSON config format (theme.extend.colors)
  const semanticRoles = Object.fromEntries(
    PALETTE.map((c) => [c.role.toLowerCase(), c.mainHex])
  );

  const scaleColors = Object.fromEntries(
    PALETTE.map((c) => [
      c.id,
      {
        DEFAULT: c.mainHex,
        ...Object.fromEntries(SHADE_STEPS.map((step) => [String(step), c.shades[step]])),
      },
    ])
  );

  return JSON.stringify(
    {
      theme: {
        extend: {
          colors: {
            ...semanticRoles,
            ...scaleColors,
          },
        },
      },
    },
    null,
    2
  );
}

export function generateExportCode(format: ExportFormat, includeAllShades: boolean): string {
  if (format === 'css') {
    const lines: string[] = [':root {', '  /* Semantic Role Tokens */'];
    for (const color of PALETTE) {
      lines.push(
        `  --color-${color.role.toLowerCase()}: ${includeAllShades ? `var(${color.token})` : color.mainHex}; /* ${color.name} ${color.mainShade} */`
      );
    }
    if (includeAllShades) {
      for (const color of PALETTE) {
        lines.push('', `  /* ${color.index}. ${color.name} (${color.role}) */`);
        for (const step of SHADE_STEPS) {
          lines.push(`  --${color.id}-${step}: ${color.shades[step]};`);
        }
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Semantic Roles */'];
    for (const color of PALETTE) {
      lines.push(`  --color-${color.role.toLowerCase()}: ${color.mainHex};`);
    }
    if (includeAllShades) {
      for (const color of PALETTE) {
        lines.push('', `  /* ${color.name} */`);
        for (const step of SHADE_STEPS) {
          lines.push(`  --color-${color.id}-${step}: ${color.shades[step]};`);
        }
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'figma') {
    if (!includeAllShades) {
      const semantic = Object.fromEntries(
        PALETTE.map((c) => [
          c.role.toLowerCase(),
          {
            $value: c.mainHex,
            $type: 'color',
            $description: `${c.name} ${c.mainShade} (${c.role})`,
          },
        ])
      );
      return JSON.stringify({ semantic }, null, 2);
    }
    return generateJsonThemeFile('figma');
  }

  if (format === 'json') {
    if (!includeAllShades) {
      const obj = Object.fromEntries(
        PALETTE.map((c) => [
          c.role.toLowerCase(),
          {
            name: c.name,
            token: c.token,
            shade: c.mainShade,
            hex: c.mainHex,
            rgb: c.mainRgb,
            oklch: c.mainOklch,
          },
        ])
      );
      return JSON.stringify(obj, null, 2);
    }
    return generateJsonThemeFile('tailwind-json');
  }

  // TypeScript
  if (!includeAllShades) {
    const entries = PALETTE.map(
      (c) => `  ${c.role.toLowerCase()}: '${c.mainHex}', // ${c.name} ${c.mainShade} (${c.token})`
    ).join('\n');
    return `export const semanticColors = {\n${entries}\n} as const;\n\nexport type SemanticRole = keyof typeof semanticColors;`;
  }

  const blocks = PALETTE.map((c) => {
    const shades = SHADE_STEPS.map((s) => `    ${s}: '${c.shades[s]}',`).join('\n');
    return `  ${c.id}: {\n${shades}\n  },`;
  }).join('\n');

  return `export const palette = {\n${blocks}\n} as const;\n\nexport type ColorFamilyName = keyof typeof palette;`;
}
