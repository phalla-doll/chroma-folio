import {
  CopyFormat,
  ExportFormat,
  formatOklchFromHex,
  formatRgbFromHex,
  getContrastRatio,
} from './palette';

export type TexturedStopPosition = 0 | 25 | 50 | 75 | 100;

export type TexturedGradientAngle = 180 | 135 | 90;

export type TextureCategory = 'linework' | 'halftone' | 'dither' | 'screen';

export type TextureEffectId =
  | 'hatching'
  | 'flow-lines'
  | 'film-grain'
  | 'digits'
  | 'ring-halftone'
  | 'engraving'
  | 'triangle-dots'
  | 'led-matrix'
  | 'hex-dots'
  | 'fluted-glass'
  | 'wave-lines'
  | 'contour-bands'
  | 'ascii'
  | 'braille'
  | 'mezzotint'
  | 'diamond-dots'
  | 'bayer-dither'
  | 'pixel-dither'
  | 'crt-scanlines'
  | 'halftone';

export interface TexturedStop {
  position: TexturedStopPosition;
  hex: string;
  note?: string;
}

export interface TexturedGradient {
  id: string;
  slug: string;
  index: string;
  name: string;
  effect: TextureEffectId;
  effectLabel: string;
  category: TextureCategory;
  categoryLabel: string;
  token: string;
  stops: readonly [TexturedStop, TexturedStop, TexturedStop, TexturedStop, TexturedStop];
}

export const TEXTURED_GRADIENTS: TexturedGradient[] = [
  {
    id: 'textured-indigo-hour',
    slug: 'indigo-hour',
    index: '01',
    name: 'Indigo hour',
    effect: 'hatching',
    effectLabel: 'Hatching',
    category: 'linework',
    categoryLabel: 'Linework & Print',
    token: '--textured-indigo-hour',
    stops: [
      { position: 0, hex: '#23284F' },
      { position: 25, hex: '#483D6E' },
      { position: 50, hex: '#826897' },
      { position: 75, hex: '#BAA29E' },
      { position: 100, hex: '#F4C99E' },
    ],
  },
  {
    id: 'textured-cedar-smoke',
    slug: 'cedar-smoke',
    index: '02',
    name: 'Cedar smoke',
    effect: 'flow-lines',
    effectLabel: 'Flow lines',
    category: 'linework',
    categoryLabel: 'Linework & Print',
    token: '--textured-cedar-smoke',
    stops: [
      { position: 0, hex: '#1E1A17' },
      { position: 25, hex: '#3A312A' },
      { position: 50, hex: '#6B5850' },
      { position: 75, hex: '#A89A87' },
      { position: 100, hex: '#F7F0EA' },
    ],
  },
  {
    id: 'textured-moon-haze',
    slug: 'moon-haze',
    index: '03',
    name: 'Moon haze',
    effect: 'film-grain',
    effectLabel: 'Film grain',
    category: 'dither',
    categoryLabel: 'Dither & Grain',
    token: '--textured-moon-haze',
    stops: [
      { position: 0, hex: '#3A404E' },
      { position: 25, hex: '#A19098' },
      { position: 50, hex: '#E2D8C7' },
      { position: 75, hex: '#747083' },
      { position: 100, hex: '#2B2936' },
    ],
  },
  {
    id: 'textured-kyoto-dusk',
    slug: 'kyoto-dusk',
    index: '04',
    name: 'Kyoto dusk',
    effect: 'digits',
    effectLabel: 'Digits',
    category: 'screen',
    categoryLabel: 'Screen & Glyph',
    token: '--textured-kyoto-dusk',
    stops: [
      { position: 0, hex: '#0A1633' },
      { position: 25, hex: '#1E3D6E' },
      { position: 50, hex: '#294A48' },
      { position: 75, hex: '#EBAE7E' },
      { position: 100, hex: '#F66627' },
    ],
  },
  {
    id: 'textured-harbor-dawn',
    slug: 'harbor-dawn',
    index: '05',
    name: 'Harbor dawn',
    effect: 'ring-halftone',
    effectLabel: 'Ring halftone',
    category: 'halftone',
    categoryLabel: 'Halftone & Dots',
    token: '--textured-harbor-dawn',
    stops: [
      { position: 0, hex: '#0F1A38' },
      { position: 25, hex: '#2B3953' },
      { position: 50, hex: '#62687C' },
      { position: 75, hex: '#B288A7' },
      { position: 100, hex: '#D0A89E' },
    ],
  },
  {
    id: 'textured-moss-light',
    slug: 'moss-light',
    index: '06',
    name: 'Moss light',
    effect: 'engraving',
    effectLabel: 'Engraving',
    category: 'linework',
    categoryLabel: 'Linework & Print',
    token: '--textured-moss-light',
    stops: [
      { position: 0, hex: '#DFE3D3' },
      { position: 25, hex: '#A6B79C' },
      { position: 50, hex: '#5D785D' },
      { position: 75, hex: '#223225' },
      { position: 100, hex: '#08080A' },
    ],
  },
  {
    id: 'textured-yuzu-grove',
    slug: 'yuzu-grove',
    index: '07',
    name: 'Yuzu grove',
    effect: 'triangle-dots',
    effectLabel: 'Triangle dots',
    category: 'halftone',
    categoryLabel: 'Halftone & Dots',
    token: '--textured-yuzu-grove',
    stops: [
      { position: 0, hex: '#F3EF02' },
      { position: 25, hex: '#E9DEA1' },
      { position: 50, hex: '#CFC778' },
      { position: 75, hex: '#9A9454' },
      { position: 100, hex: '#686B38' },
    ],
  },
  {
    id: 'textured-aurora-field',
    slug: 'aurora-field',
    index: '08',
    name: 'Aurora field',
    effect: 'led-matrix',
    effectLabel: 'LED matrix',
    category: 'screen',
    categoryLabel: 'Screen & Glyph',
    token: '--textured-aurora-field',
    stops: [
      {
        position: 0,
        hex: '#AAE0BF',
        note: 'Completed from truncated 5-digit source hex (#AAE0B → #AAE0BF light cyan-green).',
      },
      { position: 25, hex: '#9BC79F' },
      { position: 50, hex: '#487F48' },
      { position: 75, hex: '#0F271A' },
      { position: 100, hex: '#050807' },
    ],
  },
  {
    id: 'textured-sage-horizon',
    slug: 'sage-horizon',
    index: '09',
    name: 'Sage horizon',
    effect: 'hex-dots',
    effectLabel: 'Hex dots',
    category: 'halftone',
    categoryLabel: 'Halftone & Dots',
    token: '--textured-sage-horizon',
    stops: [
      { position: 0, hex: '#0E1A31' },
      { position: 25, hex: '#284872' },
      { position: 50, hex: '#709FC4' },
      { position: 75, hex: '#308887' },
      { position: 100, hex: '#F39658' },
    ],
  },
  {
    id: 'textured-kelp-forest',
    slug: 'kelp-forest',
    index: '10',
    name: 'Kelp forest',
    effect: 'fluted-glass',
    effectLabel: 'Fluted glass',
    category: 'linework',
    categoryLabel: 'Linework & Print',
    token: '--textured-kelp-forest',
    stops: [
      { position: 0, hex: '#0B130F' },
      { position: 25, hex: '#15332F' },
      { position: 50, hex: '#51664D' },
      { position: 75, hex: '#A5A30E' },
      { position: 100, hex: '#E3D7A4' },
    ],
  },
  {
    id: 'textured-low-tide',
    slug: 'low-tide',
    index: '11',
    name: 'Low tide',
    effect: 'wave-lines',
    effectLabel: 'Wave lines',
    category: 'linework',
    categoryLabel: 'Linework & Print',
    token: '--textured-low-tide',
    stops: [
      { position: 0, hex: '#C8D5C7' },
      { position: 25, hex: '#86B1AD' },
      { position: 50, hex: '#3E767E' },
      { position: 75, hex: '#173C4A' },
      { position: 100, hex: '#0A1A24' },
    ],
  },
  {
    id: 'textured-fuji-morning',
    slug: 'fuji-morning',
    index: '12',
    name: 'Fuji morning',
    effect: 'contour-bands',
    effectLabel: 'Contour bands',
    category: 'linework',
    categoryLabel: 'Linework & Print',
    token: '--textured-fuji-morning',
    stops: [
      { position: 0, hex: '#F4EAE2' },
      { position: 25, hex: '#ECC888' },
      { position: 50, hex: '#C8878E' },
      { position: 75, hex: '#7980A7' },
      { position: 100, hex: '#3E5879' },
    ],
  },
  {
    id: 'textured-snow-country',
    slug: 'snow-country',
    index: '13',
    name: 'Snow country',
    effect: 'ascii',
    effectLabel: 'ASCII',
    category: 'screen',
    categoryLabel: 'Screen & Glyph',
    token: '--textured-snow-country',
    stops: [
      {
        position: 0,
        hex: '#D6DADF',
        note: 'Normalized whitespace from source value (#D6DAD F → #D6DADF).',
      },
      { position: 25, hex: '#C7CDD4' },
      { position: 50, hex: '#9BA2AC' },
      { position: 75, hex: '#590D0B' },
      { position: 100, hex: '#252A32' },
    ],
  },
  {
    id: 'textured-lantern-dusk',
    slug: 'lantern-dusk',
    index: '14',
    name: 'Lantern dusk',
    effect: 'braille',
    effectLabel: 'Braille',
    category: 'screen',
    categoryLabel: 'Screen & Glyph',
    token: '--textured-lantern-dusk',
    stops: [
      { position: 0, hex: '#2B344F' },
      { position: 25, hex: '#55637A' },
      { position: 50, hex: '#C1AC9A' },
      { position: 75, hex: '#B0A6A3' },
      { position: 100, hex: '#B2B39E' },
    ],
  },
  {
    id: 'textured-tottori-dunes',
    slug: 'tottori-dunes',
    index: '15',
    name: 'Tottori dunes',
    effect: 'mezzotint',
    effectLabel: 'Mezzotint',
    category: 'dither',
    categoryLabel: 'Dither & Grain',
    token: '--textured-tottori-dunes',
    stops: [
      { position: 0, hex: '#1A2B4A' },
      { position: 25, hex: '#476285' },
      { position: 50, hex: '#B28AAF' },
      { position: 75, hex: '#CCA371' },
      { position: 100, hex: '#A8733F' },
    ],
  },
  {
    id: 'textured-autumn-ridge',
    slug: 'autumn-ridge',
    index: '16',
    name: 'Autumn ridge',
    effect: 'diamond-dots',
    effectLabel: 'Diamond dots',
    category: 'halftone',
    categoryLabel: 'Halftone & Dots',
    token: '--textured-autumn-ridge',
    stops: [
      { position: 0, hex: '#24160F' },
      { position: 25, hex: '#5D2E1C' },
      { position: 50, hex: '#A45631' },
      { position: 75, hex: '#D3805C' },
      { position: 100, hex: '#EAC30C' },
    ],
  },
  {
    id: 'textured-persimmon-haze',
    slug: 'persimmon-haze',
    index: '17',
    name: 'Persimmon haze',
    effect: 'bayer-dither',
    effectLabel: 'Bayer dither',
    category: 'dither',
    categoryLabel: 'Dither & Grain',
    token: '--textured-persimmon-haze',
    stops: [
      { position: 0, hex: '#C4CDD3' },
      { position: 25, hex: '#D3BE88' },
      { position: 50, hex: '#EA668F' },
      { position: 75, hex: '#E28858' },
      { position: 100, hex: '#D45539' },
    ],
  },
  {
    id: 'textured-plum-ember',
    slug: 'plum-ember',
    index: '18',
    name: 'Plum ember',
    effect: 'pixel-dither',
    effectLabel: 'Pixel dither',
    category: 'dither',
    categoryLabel: 'Dither & Grain',
    token: '--textured-plum-ember',
    stops: [
      { position: 0, hex: '#2ADE16' },
      { position: 25, hex: '#8F3028' },
      { position: 50, hex: '#B8666C' },
      { position: 75, hex: '#C8B8C4' },
      { position: 100, hex: '#D8D30C' },
    ],
  },
  {
    id: 'textured-shrine-gate',
    slug: 'shrine-gate',
    index: '19',
    name: 'Shrine gate',
    effect: 'crt-scanlines',
    effectLabel: 'CRT scanlines',
    category: 'screen',
    categoryLabel: 'Screen & Glyph',
    token: '--textured-shrine-gate',
    stops: [
      { position: 0, hex: '#18121E' },
      { position: 25, hex: '#2D1827' },
      { position: 50, hex: '#7C2032' },
      { position: 75, hex: '#C57B71' },
      { position: 100, hex: '#E2D3CE' },
    ],
  },
  {
    id: 'textured-red-horizon',
    slug: 'red-horizon',
    index: '20',
    name: 'Red horizon',
    effect: 'halftone',
    effectLabel: 'Halftone',
    category: 'halftone',
    categoryLabel: 'Halftone & Dots',
    token: '--textured-red-horizon',
    stops: [
      { position: 0, hex: '#0C080C' },
      { position: 25, hex: '#7A2621' },
      { position: 50, hex: '#D7585E' },
      { position: 75, hex: '#EE88AD' },
      { position: 100, hex: '#C2F5CD' },
    ],
  },
];

export function buildTexturedGradient(
  gradient: TexturedGradient,
  angle: TexturedGradientAngle = 180
): string {
  const stopList = gradient.stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
  return `linear-gradient(${angle}deg, ${stopList})`;
}

export function getTexturedStopValues(gradient: TexturedGradient, stop: TexturedStop) {
  const rgb = formatRgbFromHex(stop.hex);
  const oklch = formatOklchFromHex(stop.hex);
  const token = `${gradient.token}-${stop.position}`;
  const ratioOnPaper = getContrastRatio(stop.hex, '#F3F1EC');

  return {
    hex: stop.hex,
    rgb,
    oklch,
    token,
    ratioOnPaper,
    meetsAAOnPaper: ratioOnPaper >= 4.5,
  };
}

export function formatTexturedStopCopy(
  gradient: TexturedGradient,
  stop: TexturedStop,
  format: CopyFormat
): string {
  const vals = getTexturedStopValues(gradient, stop);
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

export function generateTexturedExportCode(format: ExportFormat): string {
  if (format === 'css') {
    const lines: string[] = [
      ':root {',
      '  /* 20 Textured Gradients (5 stops: 0% → 25% → 50% → 75% → 100%) */',
    ];
    for (const g of TEXTURED_GRADIENTS) {
      lines.push('', `  /* ${g.index}/20 · ${g.name} (${g.effectLabel}) */`);
      for (const stop of g.stops) {
        lines.push(`  ${g.token}-${stop.position}: ${stop.hex};`);
      }
      lines.push(`  ${g.token}-gradient: ${buildTexturedGradient(g, 180)};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Textured Gradient Color Stops */'];
    for (const g of TEXTURED_GRADIENTS) {
      lines.push('', `  /* ${g.index}/20 · ${g.name} (${g.effectLabel}) */`);
      for (const stop of g.stops) {
        lines.push(`  --color-textured-${g.slug}-${stop.position}: ${stop.hex};`);
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'figma') {
    const texturedObj = Object.fromEntries(
      TEXTURED_GRADIENTS.map((g) => [
        g.slug,
        {
          gradient: {
            $value: buildTexturedGradient(g, 180),
            $type: 'gradient',
            $description: `${g.index}/20 ${g.name} (${g.effectLabel})`,
          },
          ...Object.fromEntries(
            g.stops.map((stop) => [
              String(stop.position),
              {
                $value: stop.hex,
                $type: 'color',
                $description: `${g.name} ${stop.position}% (${g.effectLabel})`,
              },
            ])
          ),
        },
      ])
    );

    return JSON.stringify(
      {
        $metadata: {
          name: 'Chroma Folio Textured Gradients (20 × 5-Stop Palettes)',
          tokenSetOrder: ['textured'],
        },
        textured: texturedObj,
      },
      null,
      2
    );
  }

  if (format === 'json') {
    const colors = Object.fromEntries(
      TEXTURED_GRADIENTS.map((g) => [
        `textured-${g.slug}`,
        Object.fromEntries(g.stops.map((stop) => [String(stop.position), stop.hex])),
      ])
    );

    const backgroundImage = Object.fromEntries(
      TEXTURED_GRADIENTS.map((g) => [`textured-${g.slug}`, buildTexturedGradient(g, 180)])
    );

    return JSON.stringify(
      {
        theme: {
          extend: {
            colors,
            backgroundImage,
          },
        },
      },
      null,
      2
    );
  }

  // TypeScript
  const entries = TEXTURED_GRADIENTS.map((g) => {
    const key = g.slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    const stops = g.stops.map((stop) => `      ${stop.position}: '${stop.hex}',`).join('\n');
    return `  ${key}: {\n    effect: '${g.effect}',\n    stops: {\n${stops}\n    },\n    gradient: '${buildTexturedGradient(g, 180)}',\n  },`;
  }).join('\n');

  return `export const texturedGradients = {\n${entries}\n} as const;\n\nexport type TexturedGradientName = keyof typeof texturedGradients;`;
}
