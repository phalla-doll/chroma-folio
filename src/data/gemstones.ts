import {
  CopyFormat,
  ExportFormat,
  formatOklchFromHex,
  formatRgbFromHex,
  getContrastRatio,
} from './palette';

export type GemstoneStopPosition = 0 | 25 | 50 | 75 | 100;

export type GemstoneGroup = 'jewel' | 'iridescent' | 'earth';

export type GemstoneAngle = 135 | 90 | 180;

export type GemstoneRampMode = 'full' | 'tailwind';

export interface GemstoneStop {
  position: GemstoneStopPosition;
  hex: string;
}

export interface GemstoneGradient {
  id: string;
  slug: string;
  index: string;
  name: string;
  group: GemstoneGroup;
  groupLabel: string;
  token: string;
  stops: readonly [GemstoneStop, GemstoneStop, GemstoneStop, GemstoneStop, GemstoneStop];
  shorthand: {
    from: string;
    via: string;
    to: string;
  };
}

export const GEMSTONE_GRADIENTS: GemstoneGradient[] = [
  {
    id: 'gem-opal',
    slug: 'opal',
    index: '01',
    name: 'Opal',
    group: 'iridescent',
    groupLabel: 'Iridescent & Bi-Color',
    token: '--gem-opal',
    stops: [
      { position: 0, hex: '#F4F7FB' },
      { position: 25, hex: '#D8E7F6' },
      { position: 50, hex: '#F2D7E8' },
      { position: 75, hex: '#BFE6DD' },
      { position: 100, hex: '#8FB7D9' },
    ],
    shorthand: {
      from: '#F4F7FB',
      via: '#F2D7E8',
      to: '#8FB7D9',
    },
  },
  {
    id: 'gem-amethyst',
    slug: 'amethyst',
    index: '02',
    name: 'Amethyst',
    group: 'jewel',
    groupLabel: 'Precious & Jewel',
    token: '--gem-amethyst',
    stops: [
      { position: 0, hex: '#F1E9FB' },
      { position: 25, hex: '#CDB3EF' },
      { position: 50, hex: '#9A6FD6' },
      { position: 75, hex: '#6A3FAE' },
      { position: 100, hex: '#2E1856' },
    ],
    shorthand: {
      from: '#F1E9FB',
      via: '#9A6FD6',
      to: '#2E1856',
    },
  },
  {
    id: 'gem-obsidian',
    slug: 'obsidian',
    index: '03',
    name: 'Obsidian',
    group: 'earth',
    groupLabel: 'Dark & Earth',
    token: '--gem-obsidian',
    stops: [
      { position: 0, hex: '#D8DBE0' },
      { position: 25, hex: '#8A8F98' },
      { position: 50, hex: '#3B3F46' },
      { position: 75, hex: '#17191D' },
      { position: 100, hex: '#050506' },
    ],
    shorthand: {
      from: '#D8DBE0',
      via: '#3B3F46',
      to: '#050506',
    },
  },
  {
    id: 'gem-tourmaline',
    slug: 'tourmaline',
    index: '04',
    name: 'Tourmaline',
    group: 'iridescent',
    groupLabel: 'Iridescent & Bi-Color',
    token: '--gem-tourmaline',
    stops: [
      { position: 0, hex: '#F6A8C4' },
      { position: 25, hex: '#CC3673' },
      { position: 50, hex: '#F3ECE3' },
      { position: 75, hex: '#2F9478' },
      { position: 100, hex: '#0B3A32' },
    ],
    shorthand: {
      from: '#F6A8C4',
      via: '#F3ECE3',
      to: '#0B3A32',
    },
  },
  {
    id: 'gem-lapis',
    slug: 'lapis',
    index: '05',
    name: 'Lapis',
    group: 'jewel',
    groupLabel: 'Precious & Jewel',
    token: '--gem-lapis',
    stops: [
      { position: 0, hex: '#E6ECFB' },
      { position: 25, hex: '#8EABEC' },
      { position: 50, hex: '#3A5FCF' },
      { position: 75, hex: '#1D3590' },
      { position: 100, hex: '#0B1540' },
    ],
    shorthand: {
      from: '#E6ECFB',
      via: '#3A5FCF',
      to: '#0B1540',
    },
  },
  {
    id: 'gem-citrine',
    slug: 'citrine',
    index: '06',
    name: 'Citrine',
    group: 'jewel',
    groupLabel: 'Precious & Jewel',
    token: '--gem-citrine',
    stops: [
      { position: 0, hex: '#FFF6DC' },
      { position: 25, hex: '#FFE08A' },
      { position: 50, hex: '#F6B93B' },
      { position: 75, hex: '#D98A17' },
      { position: 100, hex: '#7A4609' },
    ],
    shorthand: {
      from: '#FFF6DC',
      via: '#F6B93B',
      to: '#7A4609',
    },
  },
  {
    id: 'gem-aquamarine',
    slug: 'aquamarine',
    index: '07',
    name: 'Aquamarine',
    group: 'jewel',
    groupLabel: 'Precious & Jewel',
    token: '--gem-aquamarine',
    stops: [
      { position: 0, hex: '#EAFAF9' },
      { position: 25, hex: '#A9E7E6' },
      { position: 50, hex: '#4FC3C9' },
      { position: 75, hex: '#1D8A99' },
      { position: 100, hex: '#0A3C48' },
    ],
    shorthand: {
      from: '#EAFAF9',
      via: '#4FC3C9',
      to: '#0A3C48',
    },
  },
  {
    id: 'gem-garnet',
    slug: 'garnet',
    index: '08',
    name: 'Garnet',
    group: 'jewel',
    groupLabel: 'Precious & Jewel',
    token: '--gem-garnet',
    stops: [
      { position: 0, hex: '#FBE6E8' },
      { position: 25, hex: '#E8939C' },
      { position: 50, hex: '#B8283F' },
      { position: 75, hex: '#7A1027' },
      { position: 100, hex: '#330511' },
    ],
    shorthand: {
      from: '#FBE6E8',
      via: '#B8283F',
      to: '#330511',
    },
  },
  {
    id: 'gem-moonstone',
    slug: 'moonstone',
    index: '09',
    name: 'Moonstone',
    group: 'iridescent',
    groupLabel: 'Iridescent & Bi-Color',
    token: '--gem-moonstone',
    stops: [
      { position: 0, hex: '#F3F5F9' },
      { position: 25, hex: '#D8DFF0' },
      { position: 50, hex: '#A7B6D6' },
      { position: 75, hex: '#6F7FA6' },
      { position: 100, hex: '#2B3350' },
    ],
    shorthand: {
      from: '#F3F5F9',
      via: '#A7B6D6',
      to: '#2B3350',
    },
  },
  {
    id: 'gem-smoky-quartz',
    slug: 'smoky-quartz',
    index: '10',
    name: 'Smoky Quartz',
    group: 'earth',
    groupLabel: 'Dark & Earth',
    token: '--gem-smoky-quartz',
    stops: [
      { position: 0, hex: '#F3EFEA' },
      { position: 25, hex: '#B9AA98' },
      { position: 50, hex: '#847262' },
      { position: 75, hex: '#5E5146' },
      { position: 100, hex: '#231D19' },
    ],
    shorthand: {
      from: '#F3EFEA',
      via: '#847262',
      to: '#231D19',
    },
  },
];

export function buildGemstoneGradient(
  gem: GemstoneGradient,
  angle: GemstoneAngle = 135,
  mode: GemstoneRampMode = 'full'
): string {
  if (mode === 'tailwind') {
    const { from, via, to } = gem.shorthand;
    return `linear-gradient(${angle}deg, ${from} 0%, ${via} 50%, ${to} 100%)`;
  }
  const stopList = gem.stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
  return `linear-gradient(${angle}deg, ${stopList})`;
}

export function buildGemstoneTailwindClass(
  gem: GemstoneGradient,
  angle: GemstoneAngle = 135
): string {
  const dir = angle === 90 ? 'bg-gradient-to-r' : angle === 180 ? 'bg-gradient-to-b' : 'bg-gradient-to-br';
  const { from, via, to } = gem.shorthand;
  return `${dir} from-[${from}] via-[${via}] to-[${to}]`;
}

export function getGemstoneStopValues(gem: GemstoneGradient, stop: GemstoneStop) {
  const rgb = formatRgbFromHex(stop.hex);
  const oklch = formatOklchFromHex(stop.hex);
  const token = `${gem.token}-${stop.position}`;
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

export function formatGemstoneStopCopy(
  gem: GemstoneGradient,
  stop: GemstoneStop,
  format: CopyFormat
): string {
  const vals = getGemstoneStopValues(gem, stop);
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

export function generateGemstonesExportCode(format: ExportFormat): string {
  const total = GEMSTONE_GRADIENTS.length;

  if (format === 'css') {
    const lines: string[] = [
      ':root {',
      `  /* ${total} Gemstone Gradients (5 stops: 0% → 25% → 50% → 75% → 100% + from/via/to) */`,
    ];
    for (const g of GEMSTONE_GRADIENTS) {
      lines.push('', `  /* ${g.index}/${total} · ${g.name} (${g.groupLabel}) */`);
      for (const s of g.stops) {
        lines.push(`  ${g.token}-${s.position}: ${s.hex};`);
      }
      lines.push(`  ${g.token}-gradient: ${buildGemstoneGradient(g, 135, 'full')};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Gemstone Gradient Color Stops */'];
    for (const g of GEMSTONE_GRADIENTS) {
      lines.push('', `  /* ${g.index}/${total} · ${g.name} (from ${g.shorthand.from} · via ${g.shorthand.via} · to ${g.shorthand.to}) */`);
      for (const s of g.stops) {
        lines.push(`  --color-gem-${g.slug}-${s.position}: ${s.hex};`);
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'figma') {
    const gemstonesObj = Object.fromEntries(
      GEMSTONE_GRADIENTS.map((g) => [
        g.slug,
        {
          gradient: {
            $value: buildGemstoneGradient(g, 135, 'full'),
            $type: 'gradient',
            $description: `${g.index}/${total} ${g.name} — from ${g.shorthand.from} · via ${g.shorthand.via} · to ${g.shorthand.to}`,
          },
          ...Object.fromEntries(
            g.stops.map((s) => [
              String(s.position),
              {
                $value: s.hex,
                $type: 'color',
                $description: `${g.name} ${s.position}%`,
              },
            ])
          ),
        },
      ])
    );

    return JSON.stringify(
      {
        $metadata: {
          name: `Chroma Folio Gemstone Gradients (${total} × 5-Stop Mineral Palettes)`,
          tokenSetOrder: ['gemstones'],
        },
        gemstones: gemstonesObj,
      },
      null,
      2
    );
  }

  if (format === 'json') {
    const colors = Object.fromEntries(
      GEMSTONE_GRADIENTS.map((g) => [
        `gem-${g.slug}`,
        Object.fromEntries(g.stops.map((s) => [String(s.position), s.hex])),
      ])
    );

    const backgroundImage = Object.fromEntries(
      GEMSTONE_GRADIENTS.map((g) => [`gem-${g.slug}`, buildGemstoneGradient(g, 135, 'full')])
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
  const entries = GEMSTONE_GRADIENTS.map((g) => {
    const key = g.slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    const stops = g.stops.map((s) => `      ${s.position}: '${s.hex}',`).join('\n');
    return `  ${key}: {\n    stops: {\n${stops}\n    },\n    shorthand: { from: '${g.shorthand.from}', via: '${g.shorthand.via}', to: '${g.shorthand.to}' },\n    tailwind: '${buildGemstoneTailwindClass(g, 135)}',\n    gradient: '${buildGemstoneGradient(g, 135, 'full')}',\n  },`;
  }).join('\n');

  return `export const gemstoneGradients = {\n${entries}\n} as const;\n\nexport type GemstoneName = keyof typeof gemstoneGradients;`;
}
