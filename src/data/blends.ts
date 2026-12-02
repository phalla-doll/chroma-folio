import {
  CopyFormat,
  ExportFormat,
  formatOklchFromHex,
  formatRgbFromHex,
  getContrastRatio,
} from './palette';

export type BlendStopPosition = 0 | 33 | 67 | 100;

export type BlendMood = 'luminous' | 'nature' | 'warm';

export type BlendRenderStyle = 'mesh' | 'linear';

export type BlendAngle = 135 | 90 | 180;

export interface BlendStop {
  position: BlendStopPosition;
  label: 'Stop 1' | 'Stop 2' | 'Stop 3' | 'Stop 4';
  hex: string;
}

export interface GradientBlend {
  id: string;
  slug: string;
  index: string;
  name: string;
  mood: BlendMood;
  moodLabel: string;
  token: string;
  stops: readonly [BlendStop, BlendStop, BlendStop, BlendStop];
}

export const GRADIENT_BLENDS: GradientBlend[] = [
  {
    id: 'blend-aurora-blend',
    slug: 'aurora-blend',
    index: '01',
    name: 'Aurora Blend',
    mood: 'luminous',
    moodLabel: 'Pastel & Luminous',
    token: '--blend-aurora-blend',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#FFE3E8' },
      { position: 33, label: 'Stop 2', hex: '#E7D6FF' },
      { position: 67, label: 'Stop 3', hex: '#C6CFFF' },
      { position: 100, label: 'Stop 4', hex: '#8EB7FF' },
    ],
  },
  {
    id: 'blend-mint-breeze',
    slug: 'mint-breeze',
    index: '02',
    name: 'Mint Breeze',
    mood: 'nature',
    moodLabel: 'Nature & Mineral',
    token: '--blend-mint-breeze',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#E8FFF1' },
      { position: 33, label: 'Stop 2', hex: '#B8F2D6' },
      { position: 67, label: 'Stop 3', hex: '#3ED3A4' },
      { position: 100, label: 'Stop 4', hex: '#0E8F6E' },
    ],
  },
  {
    id: 'blend-ocean-depths',
    slug: 'ocean-depths',
    index: '03',
    name: 'Ocean Depths',
    mood: 'nature',
    moodLabel: 'Nature & Mineral',
    token: '--blend-ocean-depths',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#D7F9EE' },
      { position: 33, label: 'Stop 2', hex: '#36D9C6' },
      { position: 67, label: 'Stop 3', hex: '#0D7F7B' },
      { position: 100, label: 'Stop 4', hex: '#062A4A' },
    ],
  },
  {
    id: 'blend-coral-velvet',
    slug: 'coral-velvet',
    index: '04',
    name: 'Coral Velvet',
    mood: 'warm',
    moodLabel: 'Warm & Neutral',
    token: '--blend-coral-velvet',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#FFF3E6' },
      { position: 33, label: 'Stop 2', hex: '#FFC6A8' },
      { position: 67, label: 'Stop 3', hex: '#FF7B6B' },
      { position: 100, label: 'Stop 4', hex: '#B14E3C' },
    ],
  },
  {
    id: 'blend-serene-mist',
    slug: 'serene-mist',
    index: '05',
    name: 'Serene Mist',
    mood: 'luminous',
    moodLabel: 'Pastel & Luminous',
    token: '--blend-serene-mist',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#B9D8FF' },
      { position: 33, label: 'Stop 2', hex: '#D8C5FF' },
      { position: 67, label: 'Stop 3', hex: '#D8F8E7' },
      { position: 100, label: 'Stop 4', hex: '#E6E9F0' },
    ],
  },
  {
    id: 'blend-earthy-olive',
    slug: 'earthy-olive',
    index: '06',
    name: 'Earthy Olive',
    mood: 'nature',
    moodLabel: 'Nature & Mineral',
    token: '--blend-earthy-olive',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#3E4A22' },
      { position: 33, label: 'Stop 2', hex: '#9BAF88' },
      { position: 67, label: 'Stop 3', hex: '#E8D9C1' },
      { position: 100, label: 'Stop 4', hex: '#8B5E3C' },
    ],
  },
  {
    id: 'blend-sunset-drift',
    slug: 'sunset-drift',
    index: '07',
    name: 'Sunset Drift',
    mood: 'warm',
    moodLabel: 'Warm & Neutral',
    token: '--blend-sunset-drift',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#FFD8B4' },
      { position: 33, label: 'Stop 2', hex: '#E76A3C' },
      { position: 67, label: 'Stop 3', hex: '#C0809B' },
      { position: 100, label: 'Stop 4', hex: '#4B2145' },
    ],
  },
  {
    id: 'blend-ivory-taupe',
    slug: 'ivory-taupe',
    index: '08',
    name: 'Ivory Taupe',
    mood: 'warm',
    moodLabel: 'Warm & Neutral',
    token: '--blend-ivory-taupe',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#FAF6EC' },
      { position: 33, label: 'Stop 2', hex: '#E6D8C8' },
      { position: 67, label: 'Stop 3', hex: '#A89A8C' },
      { position: 100, label: 'Stop 4', hex: '#3A3732' },
    ],
  },
  {
    id: 'blend-arctic-bloom',
    slug: 'arctic-bloom',
    index: '09',
    name: 'Arctic Bloom',
    mood: 'luminous',
    moodLabel: 'Pastel & Luminous',
    token: '--blend-arctic-bloom',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#E6FBFF' },
      { position: 33, label: 'Stop 2', hex: '#7EE6FF' },
      { position: 67, label: 'Stop 3', hex: '#2861FF' },
      { position: 100, label: 'Stop 4', hex: '#C9A6FF' },
    ],
  },
  {
    id: 'blend-terracotta-dusk',
    slug: 'terracotta-dusk',
    index: '10',
    name: 'Terracotta Dusk',
    mood: 'warm',
    moodLabel: 'Warm & Neutral',
    token: '--blend-terracotta-dusk',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#FFE6D9' },
      { position: 33, label: 'Stop 2', hex: '#FF8A6B' },
      { position: 67, label: 'Stop 3', hex: '#C85A49' },
      { position: 100, label: 'Stop 4', hex: '#5B2E56' },
    ],
  },
  {
    id: 'blend-forest-glow',
    slug: 'forest-glow',
    index: '11',
    name: 'Forest Glow',
    mood: 'nature',
    moodLabel: 'Nature & Mineral',
    token: '--blend-forest-glow',
    stops: [
      { position: 0, label: 'Stop 1', hex: '#0B2D1B' },
      { position: 33, label: 'Stop 2', hex: '#4E7A4A' },
      { position: 67, label: 'Stop 3', hex: '#D9A652' },
      { position: 100, label: 'Stop 4', hex: '#EEF1D6' },
    ],
  },
];

export function buildBlendLinearGradient(
  blend: GradientBlend,
  angle: BlendAngle = 135
): string {
  const stopList = blend.stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
  return `linear-gradient(${angle}deg, ${stopList})`;
}

/**
 * Layered pure-CSS radial mesh keeping stop 0 anchored top-left
 * and stop 3 anchored bottom-right for consistent ink legibility.
 */
export function buildBlendMeshGradient(blend: GradientBlend): string {
  const [c0, c1, c2, c3] = blend.stops.map((s) => s.hex);
  return [
    `radial-gradient(at 14% 18%, ${c0} 0px, transparent 58%)`,
    `radial-gradient(at 84% 18%, ${c1} 0px, transparent 58%)`,
    `radial-gradient(at 20% 84%, ${c2} 0px, transparent 60%)`,
    `radial-gradient(at 86% 86%, ${c3} 0px, transparent 62%)`,
    `linear-gradient(135deg, ${c0} 0%, ${c1} 35%, ${c2} 70%, ${c3} 100%)`,
  ].join(', ');
}

export function buildBlendBackground(
  blend: GradientBlend,
  style: BlendRenderStyle,
  angle: BlendAngle = 135
): string {
  return style === 'mesh'
    ? buildBlendMeshGradient(blend)
    : buildBlendLinearGradient(blend, angle);
}

export function getBlendStopValues(blend: GradientBlend, stop: BlendStop) {
  const rgb = formatRgbFromHex(stop.hex);
  const oklch = formatOklchFromHex(stop.hex);
  const token = `${blend.token}-${stop.position}`;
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

export function formatBlendStopCopy(
  blend: GradientBlend,
  stop: BlendStop,
  format: CopyFormat
): string {
  const vals = getBlendStopValues(blend, stop);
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

export function generateBlendsExportCode(format: ExportFormat): string {
  const total = GRADIENT_BLENDS.length;

  if (format === 'css') {
    const lines: string[] = [
      ':root {',
      `  /* ${total} Ambient Gradient Blends (4-color linear & mesh tokens) */`,
    ];
    for (const b of GRADIENT_BLENDS) {
      lines.push('', `  /* ${b.index}/${total} · ${b.name} (${b.moodLabel}) */`);
      for (const s of b.stops) {
        lines.push(`  ${b.token}-${s.position}: ${s.hex};`);
      }
      lines.push(`  ${b.token}-linear: ${buildBlendLinearGradient(b, 135)};`);
      lines.push(`  ${b.token}-mesh: ${buildBlendMeshGradient(b)};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Ambient Gradient Blend Stops */'];
    for (const b of GRADIENT_BLENDS) {
      lines.push('', `  /* ${b.index}/${total} · ${b.name} */`);
      for (const s of b.stops) {
        lines.push(`  --color-blend-${b.slug}-${s.position}: ${s.hex};`);
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'figma') {
    const blendsObj = Object.fromEntries(
      GRADIENT_BLENDS.map((b) => [
        b.slug,
        {
          gradient: {
            $value: buildBlendLinearGradient(b, 135),
            $type: 'gradient',
            $description: `${b.index}/${total} ${b.name} (${b.moodLabel})`,
          },
          ...Object.fromEntries(
            b.stops.map((s) => [
              String(s.position),
              {
                $value: s.hex,
                $type: 'color',
                $description: `${b.name} ${s.label} (${s.position}%)`,
              },
            ])
          ),
        },
      ])
    );

    return JSON.stringify(
      {
        $metadata: {
          name: `Chroma Folio Ambient Blends (${total} × 4-Color Palettes)`,
          tokenSetOrder: ['blends'],
        },
        blends: blendsObj,
      },
      null,
      2
    );
  }

  if (format === 'json') {
    const colors = Object.fromEntries(
      GRADIENT_BLENDS.map((b) => [
        `blend-${b.slug}`,
        Object.fromEntries(b.stops.map((s) => [String(s.position), s.hex])),
      ])
    );

    const backgroundImage = Object.fromEntries(
      GRADIENT_BLENDS.map((b) => [`blend-${b.slug}`, buildBlendLinearGradient(b, 135)])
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
  const entries = GRADIENT_BLENDS.map((b) => {
    const key = b.slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    const stops = b.stops.map((s) => `      ${s.position}: '${s.hex}',`).join('\n');
    return `  ${key}: {\n    mood: '${b.mood}',\n    stops: {\n${stops}\n    },\n    linear: '${buildBlendLinearGradient(b, 135)}',\n    mesh: '${buildBlendMeshGradient(b)}',\n  },`;
  }).join('\n');

  return `export const gradientBlends = {\n${entries}\n} as const;\n\nexport type GradientBlendName = keyof typeof gradientBlends;`;
}
