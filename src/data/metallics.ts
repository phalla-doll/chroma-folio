import {
  CopyFormat,
  ExportFormat,
  formatOklchFromHex,
  formatRgbFromHex,
  getContrastRatio,
} from './palette';

export type MetallicStopPosition = 0 | 33 | 67 | 100;

export type MetallicGroup = 'industrial' | 'warm';

export type GradientAngle = 135 | 90 | 180;

export interface MetallicStop {
  position: MetallicStopPosition;
  label: 'Highlight' | 'Sheen' | 'Midtone' | 'Shadow';
  hex: string;
}

export interface MetallicFinish {
  id: string;
  slug: string;
  index: string;
  name: string;
  group: MetallicGroup;
  finishType: string;
  description: string;
  token: string;
  stops: readonly [MetallicStop, MetallicStop, MetallicStop, MetallicStop];
}

export const METALLICS: MetallicFinish[] = [
  {
    id: 'metal-graphite',
    slug: 'graphite',
    index: '01',
    name: 'Graphite',
    group: 'industrial',
    finishType: 'Anodized Dark Alloy',
    description: 'Deep obsidian-slate specular ramp from cool silver highlight to near-black shadow.',
    token: '--metal-graphite',
    stops: [
      { position: 0, label: 'Highlight', hex: '#D3D5D8' },
      { position: 33, label: 'Sheen', hex: '#8A8E93' },
      { position: 67, label: 'Midtone', hex: '#3A3E43' },
      { position: 100, label: 'Shadow', hex: '#040507' },
    ],
  },
  {
    id: 'metal-titanium',
    slug: 'titanium',
    index: '02',
    name: 'Titanium',
    group: 'industrial',
    finishType: 'Brushed Natural Metal',
    description: 'Architectural warm-gray titanium sheen with understated low-chroma depth.',
    token: '--metal-titanium',
    stops: [
      { position: 0, label: 'Highlight', hex: '#E3E1DD' },
      { position: 33, label: 'Sheen', hex: '#ABA7A1' },
      { position: 67, label: 'Midtone', hex: '#6B6863' },
      { position: 100, label: 'Shadow', hex: '#2B2926' },
    ],
  },
  {
    id: 'metal-aluminum',
    slug: 'aluminum',
    index: '03',
    name: 'Aluminum',
    group: 'industrial',
    finishType: 'Bead-Blasted Satin',
    description: 'Crisp blue-tinted brushed aluminum gradient built for hardware surfaces and bezels.',
    token: '--metal-aluminum',
    stops: [
      { position: 0, label: 'Highlight', hex: '#E6EDF4' },
      { position: 33, label: 'Sheen', hex: '#AFBDCB' },
      { position: 67, label: 'Midtone', hex: '#6E7E8F' },
      { position: 100, label: 'Shadow', hex: '#2A3441' },
    ],
  },
  {
    id: 'metal-steel',
    slug: 'steel',
    index: '04',
    name: 'Steel',
    group: 'industrial',
    finishType: 'Cold-Rolled Alloy',
    description: 'Higher-contrast slate-steel metallic progression with crisp maritime undertones.',
    token: '--metal-steel',
    stops: [
      { position: 0, label: 'Highlight', hex: '#D6DEE6' },
      { position: 33, label: 'Sheen', hex: '#8E9CAB' },
      { position: 67, label: 'Midtone', hex: '#4D5A68' },
      { position: 100, label: 'Shadow', hex: '#18202A' },
    ],
  },
  {
    id: 'metal-silver',
    slug: 'silver',
    index: '05',
    name: 'Silver',
    group: 'industrial',
    finishType: 'Polished Sterling',
    description: 'Pure neutral chrome-silver reflectance spanning luminous white to dense pewter.',
    token: '--metal-silver',
    stops: [
      { position: 0, label: 'Highlight', hex: '#FAFAFA' },
      { position: 33, label: 'Sheen', hex: '#CDCDCE' },
      { position: 67, label: 'Midtone', hex: '#8B8B8E' },
      { position: 100, label: 'Shadow', hex: '#2F2F32' },
    ],
  },
  {
    id: 'metal-platinum',
    slug: 'platinum',
    index: '06',
    name: 'Platinum',
    group: 'warm',
    finishType: 'Champagne Satin',
    description: 'Soft ivory-taupe metallic glow bridging archival stone warmth and precious metal.',
    token: '--metal-platinum',
    stops: [
      { position: 0, label: 'Highlight', hex: '#F5F1E9' },
      { position: 33, label: 'Sheen', hex: '#D8CDBD' },
      { position: 67, label: 'Midtone', hex: '#A69884' },
      { position: 100, label: 'Shadow', hex: '#5C5040' },
    ],
  },
  {
    id: 'metal-gold',
    slug: 'gold',
    index: '07',
    name: 'Gold',
    group: 'warm',
    finishType: 'Burnished 18k Gold',
    description: 'Luminous pale-champagne highlight transitioning into rich burnished ochre shadow.',
    token: '--metal-gold',
    stops: [
      { position: 0, label: 'Highlight', hex: '#F6E7B8' },
      { position: 33, label: 'Sheen', hex: '#DDB866' },
      { position: 67, label: 'Midtone', hex: '#A87B2C' },
      { position: 100, label: 'Shadow', hex: '#4A3210' },
    ],
  },
  {
    id: 'metal-brass',
    slug: 'brass',
    index: '08',
    name: 'Brass',
    group: 'warm',
    finishType: 'Aged Architectural Brass',
    description: 'Muted olive-gold antique brass patina for refined hardware details and borders.',
    token: '--metal-brass',
    stops: [
      { position: 0, label: 'Highlight', hex: '#ECE2B6' },
      { position: 33, label: 'Sheen', hex: '#C9B26A' },
      { position: 67, label: 'Midtone', hex: '#8C7535' },
      { position: 100, label: 'Shadow', hex: '#3B3014' },
    ],
  },
  {
    id: 'metal-bronze',
    slug: 'bronze',
    index: '09',
    name: 'Bronze',
    group: 'warm',
    finishType: 'Cast Patina Bronze',
    description: 'Warm amber-umber bronze cast that settles into deep espresso-sienna shadow.',
    token: '--metal-bronze',
    stops: [
      { position: 0, label: 'Highlight', hex: '#EBCFA8' },
      { position: 33, label: 'Sheen', hex: '#BD8A55' },
      { position: 67, label: 'Midtone', hex: '#7A4F2A' },
      { position: 100, label: 'Shadow', hex: '#2C190B' },
    ],
  },
  {
    id: 'metal-copper',
    slug: 'copper',
    index: '10',
    name: 'Copper',
    group: 'warm',
    finishType: 'Spun Rose Copper',
    description: 'Sunlit peach-copper sheen deepening into roasted terracotta and dark mahogany.',
    token: '--metal-copper',
    stops: [
      { position: 0, label: 'Highlight', hex: '#F4CDB6' },
      { position: 33, label: 'Sheen', hex: '#D98B62' },
      { position: 67, label: 'Midtone', hex: '#9C4F2E' },
      { position: 100, label: 'Shadow', hex: '#3E1A0D' },
    ],
  },
];

export function buildMetallicGradient(
  finish: MetallicFinish,
  angle: GradientAngle = 135
): string {
  const stopList = finish.stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
  return `linear-gradient(${angle}deg, ${stopList})`;
}

export function getMetallicStopValues(finish: MetallicFinish, stop: MetallicStop) {
  const rgb = formatRgbFromHex(stop.hex);
  const oklch = formatOklchFromHex(stop.hex);
  const token = `${finish.token}-${stop.position}`;
  const ratioOnPaper = getContrastRatio(stop.hex, '#F3F1EC');
  const ratioOnGraphite = getContrastRatio(stop.hex, '#1F1E1C');

  return {
    hex: stop.hex,
    rgb,
    oklch,
    token,
    ratioOnPaper,
    meetsAAOnPaper: ratioOnPaper >= 4.5,
    ratioOnGraphite,
  };
}

export function formatMetallicStopCopy(
  finish: MetallicFinish,
  stop: MetallicStop,
  format: CopyFormat
): string {
  const vals = getMetallicStopValues(finish, stop);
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

export function generateMetallicsExportCode(format: ExportFormat): string {
  if (format === 'css') {
    const lines: string[] = [':root {', '  /* 10 Metallic Finishes (0% · 33% · 67% · 100%) */'];
    for (const m of METALLICS) {
      lines.push('', `  /* ${m.index}/10 · ${m.name} (${m.finishType}) */`);
      for (const s of m.stops) {
        lines.push(`  ${m.token}-${s.position}: ${s.hex};`);
      }
      lines.push(`  ${m.token}-gradient: ${buildMetallicGradient(m, 135)};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Metallic Finish Color Stops */'];
    for (const m of METALLICS) {
      lines.push('', `  /* ${m.index}/10 · ${m.name} */`);
      for (const s of m.stops) {
        lines.push(`  --color-metal-${m.slug}-${s.position}: ${s.hex};`);
      }
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'figma') {
    const metallicsObj = Object.fromEntries(
      METALLICS.map((m) => [
        m.slug,
        {
          gradient: {
            $value: buildMetallicGradient(m, 135),
            $type: 'gradient',
            $description: `${m.index}/10 ${m.name} — ${m.finishType}`,
          },
          ...Object.fromEntries(
            m.stops.map((s) => [
              String(s.position),
              {
                $value: s.hex,
                $type: 'color',
                $description: `${m.name} ${s.position}% (${s.label})`,
              },
            ])
          ),
        },
      ])
    );

    return JSON.stringify(
      {
        $metadata: {
          name: 'Chroma Folio Metallic Finishes (10 × 4-Stop Gradients)',
          tokenSetOrder: ['metallics'],
        },
        metallics: metallicsObj,
      },
      null,
      2
    );
  }

  if (format === 'json') {
    const colors = Object.fromEntries(
      METALLICS.map((m) => [
        `metal-${m.slug}`,
        Object.fromEntries(m.stops.map((s) => [String(s.position), s.hex])),
      ])
    );

    const backgroundImage = Object.fromEntries(
      METALLICS.map((m) => [`metal-${m.slug}`, buildMetallicGradient(m, 135)])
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
  const entries = METALLICS.map((m) => {
    const stops = m.stops.map((s) => `      ${s.position}: '${s.hex}',`).join('\n');
    return `  ${m.slug}: {\n    stops: {\n${stops}\n    },\n    gradient: '${buildMetallicGradient(m, 135)}',\n  },`;
  }).join('\n');

  return `export const metallics = {\n${entries}\n} as const;\n\nexport type MetallicName = keyof typeof metallics;`;
}
