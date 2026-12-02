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

export type MetallicLibrary = 1 | 2;

export interface MetallicFinish {
  id: string;
  slug: string;
  index: string;
  name: string;
  library: MetallicLibrary;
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
    library: 1,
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
  {
    id: 'metal-stainless',
    slug: 'stainless',
    index: '11',
    name: 'Stainless',
    library: 2,
    group: 'industrial',
    finishType: 'Brushed 316L Steel',
    description: 'Clean neutral stainless steel progression with bright silver-mist highlights and cool slate depth.',
    token: '--metal-stainless',
    stops: [
      { position: 0, label: 'Highlight', hex: '#EEF0F1' },
      { position: 33, label: 'Sheen', hex: '#D6DADC' },
      { position: 67, label: 'Midtone', hex: '#AAB0B3' },
      { position: 100, label: 'Shadow', hex: '#3A4043' },
    ],
  },
  {
    id: 'metal-zirconium',
    slug: 'zirconium',
    index: '12',
    name: 'Zirconium',
    library: 2,
    group: 'warm',
    finishType: 'Warm Ceramic Alloy',
    description: 'Soft parchment-cream metallic glaze fading gently into muted warm-umber shadow.',
    token: '--metal-zirconium',
    stops: [
      { position: 0, label: 'Highlight', hex: '#F5F1EA' },
      { position: 33, label: 'Sheen', hex: '#EAE4DA' },
      { position: 67, label: 'Midtone', hex: '#D0C8BB' },
      { position: 100, label: 'Shadow', hex: '#5E574D' },
    ],
  },
  {
    id: 'metal-bismuth',
    slug: 'bismuth',
    index: '13',
    name: 'Bismuth',
    library: 2,
    group: 'warm',
    finishType: 'Crystalline Mauve Alloy',
    description: 'Subtle dusty rose-pewter reflectance deepening into rich plum-charcoal shadows.',
    token: '--metal-bismuth',
    stops: [
      { position: 0, label: 'Highlight', hex: '#E9E1E3' },
      { position: 33, label: 'Sheen', hex: '#C1B3B8' },
      { position: 67, label: 'Midtone', hex: '#86757B' },
      { position: 100, label: 'Shadow', hex: '#42353A' },
    ],
  },
  {
    id: 'metal-antimony',
    slug: 'antimony',
    index: '14',
    name: 'Antimony',
    library: 2,
    group: 'industrial',
    finishType: 'Glacial Slate Alloy',
    description: 'High-clarity blue-white specular glare dropping sharply into deep cool iron.',
    token: '--metal-antimony',
    stops: [
      { position: 0, label: 'Highlight', hex: '#EEF3F8' },
      { position: 33, label: 'Sheen', hex: '#D5DFE9' },
      { position: 67, label: 'Midtone', hex: '#68737F' },
      { position: 100, label: 'Shadow', hex: '#323A44' },
    ],
  },
  {
    id: 'metal-mercury',
    slug: 'mercury',
    index: '15',
    name: 'Mercury',
    library: 2,
    group: 'industrial',
    finishType: 'Liquid Mirror Chrome',
    description: 'Extreme-contrast liquid chrome break from pure white specular edge to obsidian black.',
    token: '--metal-mercury',
    stops: [
      { position: 0, label: 'Highlight', hex: '#FFFFFF' },
      { position: 33, label: 'Sheen', hex: '#E4E6E8' },
      { position: 67, label: 'Midtone', hex: '#3B3E42' },
      { position: 100, label: 'Shadow', hex: '#0D0E10' },
    ],
  },
  {
    id: 'metal-rhodium',
    slug: 'rhodium',
    index: '16',
    name: 'Rhodium',
    library: 2,
    group: 'industrial',
    finishType: 'Electroplated White Metal',
    description: 'Mirror-bright cool rhodium finish engineered for crisp jewelry and instrument trim.',
    token: '--metal-rhodium',
    stops: [
      { position: 0, label: 'Highlight', hex: '#FBFCFD' },
      { position: 33, label: 'Sheen', hex: '#DDE1E5' },
      { position: 67, label: 'Midtone', hex: '#8E959C' },
      { position: 100, label: 'Shadow', hex: '#2E3338' },
    ],
  },
  {
    id: 'metal-cobalt',
    slug: 'cobalt',
    index: '17',
    name: 'Cobalt',
    library: 2,
    group: 'industrial',
    finishType: 'Tempered Blue Alloy',
    description: 'Cool steel-blue anodized reflectance shifting into deep nocturnal navy shadow.',
    token: '--metal-cobalt',
    stops: [
      { position: 0, label: 'Highlight', hex: '#DDE2EB' },
      { position: 33, label: 'Sheen', hex: '#A3AEC2' },
      { position: 67, label: 'Midtone', hex: '#5D6981' },
      { position: 100, label: 'Shadow', hex: '#20283A' },
    ],
  },
  {
    id: 'metal-vanadium',
    slug: 'vanadium',
    index: '18',
    name: 'Vanadium',
    library: 2,
    group: 'industrial',
    finishType: 'Mineral Sage Alloy',
    description: 'Understated celadon-pewter sheen tapering cleanly into dark mineral slate.',
    token: '--metal-vanadium',
    stops: [
      { position: 0, label: 'Highlight', hex: '#D6DFDC' },
      { position: 33, label: 'Sheen', hex: '#99A7A2' },
      { position: 67, label: 'Midtone', hex: '#55625D' },
      { position: 100, label: 'Shadow', hex: '#1D2523' },
    ],
  },
  {
    id: 'metal-cupronickel',
    slug: 'cupronickel',
    index: '19',
    name: 'Cupronickel',
    library: 2,
    group: 'warm',
    finishType: 'Satin Rose-Nickel',
    description: 'Muted blush-silver coinage alloy settling into soft warm bronze-taupe depth.',
    token: '--metal-cupronickel',
    stops: [
      { position: 0, label: 'Highlight', hex: '#F1E7E2' },
      { position: 33, label: 'Sheen', hex: '#D2BFB5' },
      { position: 67, label: 'Midtone', hex: '#9D867A' },
      { position: 100, label: 'Shadow', hex: '#54423A' },
    ],
  },
  {
    id: 'metal-corten-steel',
    slug: 'corten-steel',
    index: '20',
    name: 'Corten Steel',
    library: 2,
    group: 'warm',
    finishType: 'Weathered Oxide Patina',
    description: 'Architectural weathering steel moving from sunlit sandstone rust to deep burnt umber.',
    token: '--metal-corten-steel',
    stops: [
      { position: 0, label: 'Highlight', hex: '#D8BBA4' },
      { position: 33, label: 'Sheen', hex: '#A6735A' },
      { position: 67, label: 'Midtone', hex: '#6A402B' },
      { position: 100, label: 'Shadow', hex: '#2A170E' },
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
  const total = METALLICS.length;

  if (format === 'css') {
    const lines: string[] = [
      ':root {',
      `  /* ${total} Metallic Finishes — Library I & II (0% · 33% · 67% · 100%) */`,
    ];
    for (const m of METALLICS) {
      lines.push('', `  /* ${m.index}/${total} · ${m.name} (${m.finishType}) */`);
      for (const s of m.stops) {
        lines.push(`  ${m.token}-${s.position}: ${s.hex};`);
      }
      lines.push(`  ${m.token}-gradient: ${buildMetallicGradient(m, 135)};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  if (format === 'tailwind') {
    const lines: string[] = ['@theme {', '  /* Metallic Finish Color Stops (Library I & II) */'];
    for (const m of METALLICS) {
      lines.push('', `  /* ${m.index}/${total} · ${m.name} */`);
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
            $description: `${m.index}/${total} ${m.name} — ${m.finishType}`,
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
          name: `Chroma Folio Metallic Finishes (${total} × 4-Stop Gradients)`,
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
    const key = m.slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    const stops = m.stops.map((s) => `      ${s.position}: '${s.hex}',`).join('\n');
    return `  ${key}: {\n    library: ${m.library},\n    stops: {\n${stops}\n    },\n    gradient: '${buildMetallicGradient(m, 135)}',\n  },`;
  }).join('\n');

  return `export const metallics = {\n${entries}\n} as const;\n\nexport type MetallicName = keyof typeof metallics;`;
}
