import {
  CopyFormat,
  ExportFormat,
  formatOklchFromHex,
  formatRgbFromHex,
  getContrastRatio,
} from './palette';

export type SkyStopPosition = 0 | 33 | 67 | 100;

export type SkyPhase = 'dawn' | 'day' | 'dusk-night';

export type SkyAngle = 180 | 135 | 90;

export interface SkyStop {
  position: SkyStopPosition;
  label: 'Zenith' | 'Upper' | 'Lower' | 'Horizon';
  hex: string;
}

export interface SkyGradient {
  id: string;
  slug: string;
  index: string;
  name: string;
  time: string;
  phase: SkyPhase;
  phaseLabel: string;
  token: string;
  stops: readonly [SkyStop, SkyStop, SkyStop, SkyStop];
}

export const SKY_GRADIENTS: SkyGradient[] = [
  {
    id: 'sky-astronomical-dawn',
    slug: 'astronomical-dawn',
    index: '01',
    name: 'Astronomical Dawn',
    time: '04:58',
    phase: 'dawn',
    phaseLabel: 'Dawn',
    token: '--sky-astronomical-dawn',
    stops: [
      { position: 0, label: 'Zenith', hex: '#0B1026' },
      { position: 33, label: 'Upper', hex: '#1B2350' },
      { position: 67, label: 'Lower', hex: '#3A3F7A' },
      { position: 100, label: 'Horizon', hex: '#6E5A93' },
    ],
  },
  {
    id: 'sky-blue-hour',
    slug: 'blue-hour',
    index: '02',
    name: 'Blue Hour',
    time: '06:12',
    phase: 'dawn',
    phaseLabel: 'Dawn',
    token: '--sky-blue-hour',
    stops: [
      { position: 0, label: 'Zenith', hex: '#1E2A5A' },
      { position: 33, label: 'Upper', hex: '#3E5A9A' },
      { position: 67, label: 'Lower', hex: '#8FA6CF' },
      { position: 100, label: 'Horizon', hex: '#D7C3D3' },
    ],
  },
  {
    id: 'sky-first-light',
    slug: 'first-light',
    index: '03',
    name: 'First Light',
    time: '06:47',
    phase: 'dawn',
    phaseLabel: 'Dawn',
    token: '--sky-first-light',
    stops: [
      { position: 0, label: 'Zenith', hex: '#4B5E9C' },
      { position: 33, label: 'Upper', hex: '#A58CB8' },
      { position: 67, label: 'Lower', hex: '#F2A7A0' },
      { position: 100, label: 'Horizon', hex: '#FFD3A5' },
    ],
  },
  {
    id: 'sky-morning-haze',
    slug: 'morning-haze',
    index: '04',
    name: 'Morning Haze',
    time: '08:30',
    phase: 'day',
    phaseLabel: 'Daylight',
    token: '--sky-morning-haze',
    stops: [
      { position: 0, label: 'Zenith', hex: '#8FB8E0' },
      { position: 33, label: 'Upper', hex: '#BFD6EC' },
      { position: 67, label: 'Lower', hex: '#E8EEF3' },
      { position: 100, label: 'Horizon', hex: '#F7EFE2' },
    ],
  },
  {
    id: 'sky-high-noon',
    slug: 'high-noon',
    index: '05',
    name: 'High Noon',
    time: '12:04',
    phase: 'day',
    phaseLabel: 'Daylight',
    token: '--sky-high-noon',
    stops: [
      { position: 0, label: 'Zenith', hex: '#2D7FD3' },
      { position: 33, label: 'Upper', hex: '#5FA4E8' },
      { position: 67, label: 'Lower', hex: '#A9CFF3' },
      { position: 100, label: 'Horizon', hex: '#E9F4FD' },
    ],
  },
  {
    id: 'sky-afternoon-gold',
    slug: 'afternoon-gold',
    index: '06',
    name: 'Afternoon Gold',
    time: '15:40',
    phase: 'day',
    phaseLabel: 'Daylight',
    token: '--sky-afternoon-gold',
    stops: [
      { position: 0, label: 'Zenith', hex: '#6FA3D8' },
      { position: 33, label: 'Upper', hex: '#B9C9D9' },
      { position: 67, label: 'Lower', hex: '#EBD7B1' },
      { position: 100, label: 'Horizon', hex: '#F6C58A' },
    ],
  },
  {
    id: 'sky-golden-hour',
    slug: 'golden-hour',
    index: '07',
    name: 'Golden Hour',
    time: '17:55',
    phase: 'dusk-night',
    phaseLabel: 'Dusk & Night',
    token: '--sky-golden-hour',
    stops: [
      { position: 0, label: 'Zenith', hex: '#F2C14E' },
      { position: 33, label: 'Upper', hex: '#F29A4A' },
      { position: 67, label: 'Lower', hex: '#E8644C' },
      { position: 100, label: 'Horizon', hex: '#A63D55' },
    ],
  },
  {
    id: 'sky-sunset-fire',
    slug: 'sunset-fire',
    index: '08',
    name: 'Sunset Fire',
    time: '18:22',
    phase: 'dusk-night',
    phaseLabel: 'Dusk & Night',
    token: '--sky-sunset-fire',
    stops: [
      { position: 0, label: 'Zenith', hex: '#2B1B4A' },
      { position: 33, label: 'Upper', hex: '#8A2F5E' },
      { position: 67, label: 'Lower', hex: '#E8554A' },
      { position: 100, label: 'Horizon', hex: '#FFB45E' },
    ],
  },
  {
    id: 'sky-dusk-violet',
    slug: 'dusk-violet',
    index: '09',
    name: 'Dusk Violet',
    time: '18:48',
    phase: 'dusk-night',
    phaseLabel: 'Dusk & Night',
    token: '--sky-dusk-violet',
    stops: [
      { position: 0, label: 'Zenith', hex: '#141B3D' },
      { position: 33, label: 'Upper', hex: '#3D2C6B' },
      { position: 67, label: 'Lower', hex: '#8C4F8E' },
      { position: 100, label: 'Horizon', hex: '#E58A86' },
    ],
  },
  {
    id: 'sky-midnight',
    slug: 'midnight',
    index: '10',
    name: 'Midnight',
    time: '23:30',
    phase: 'dusk-night',
    phaseLabel: 'Dusk & Night',
    token: '--sky-midnight',
    stops: [
      { position: 0, label: 'Zenith', hex: '#04060F' },
      { position: 33, label: 'Upper', hex: '#0A1024' },
      { position: 67, label: 'Lower', hex: '#14213F' },
      { position: 100, label: 'Horizon', hex: '#22355E' },
    ],
  },
];

export function buildSkyGradient(sky: SkyGradient, angle: SkyAngle = 180): string {
  const stopList = sky.stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
  return `linear-gradient(${angle}deg, ${stopList})`;
}

export function getSkyStopValues(sky: SkyGradient, stop: SkyStop) {
  const rgb = formatRgbFromHex(stop.hex);
  const oklch = formatOklchFromHex(stop.hex);
  const token = `${sky.token}-${stop.position}`;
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

export function formatSkyStopCopy(
  sky: SkyGradient,
  stop: SkyStop,
  format: CopyFormat
): string {
  const vals = getSkyStopValues(sky, stop);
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

export function generateSkiesExportCode(format: ExportFormat): string {
  if (format === 'css') {
    const lines: string[] = [
      ':root {',
      '  /* 10 Atmospheric Sky Gradients (04:58 → 23:30) */',
    ];
    for (const s of SKY_GRADIENTS) {
      lines.push('', `  /* ${s.index}/10 · ${s.name} (${s.time}) */`);
      for (const stop of s.stops) {
        lines.push(`  ${s.token}-${stop.position}: ${stop.hex};`);
      }
      lines.push(`  ${s.token}-gradient: ${buildSkyGradient(s, 180)};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Atmospheric Sky Color Stops */'];
    for (const s of SKY_GRADIENTS) {
      lines.push('', `  /* ${s.index}/10 · ${s.name} (${s.time}) */`);
      for (const stop of s.stops) {
        lines.push(`  --color-sky-${s.slug}-${stop.position}: ${stop.hex};`);
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'figma') {
    const skiesObj = Object.fromEntries(
      SKY_GRADIENTS.map((s) => [
        s.slug,
        {
          gradient: {
            $value: buildSkyGradient(s, 180),
            $type: 'gradient',
            $description: `${s.index}/10 ${s.name} (${s.time})`,
          },
          ...Object.fromEntries(
            s.stops.map((stop) => [
              String(stop.position),
              {
                $value: stop.hex,
                $type: 'color',
                $description: `${s.name} ${stop.label} (${stop.position}%)`,
              },
            ])
          ),
        },
      ])
    );

    return JSON.stringify(
      {
        $metadata: {
          name: 'Chroma Folio Sky Gradients (10 × 24h Solar Palettes)',
          tokenSetOrder: ['skies'],
        },
        skies: skiesObj,
      },
      null,
      2
    );
  }

  if (format === 'json') {
    const colors = Object.fromEntries(
      SKY_GRADIENTS.map((s) => [
        `sky-${s.slug}`,
        Object.fromEntries(s.stops.map((stop) => [String(stop.position), stop.hex])),
      ])
    );

    const backgroundImage = Object.fromEntries(
      SKY_GRADIENTS.map((s) => [`sky-${s.slug}`, buildSkyGradient(s, 180)])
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
  const entries = SKY_GRADIENTS.map((s) => {
    const key = s.slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    const stops = s.stops.map((stop) => `      ${stop.position}: '${stop.hex}',`).join('\n');
    return `  ${key}: {\n    time: '${s.time}',\n    stops: {\n${stops}\n    },\n    gradient: '${buildSkyGradient(s, 180)}',\n  },`;
  }).join('\n');

  return `export const skyGradients = {\n${entries}\n} as const;\n\nexport type SkyGradientName = keyof typeof skyGradients;`;
}
