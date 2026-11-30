import { hexToRgbTuple } from '../data/palette';

export type ColorVisionMode =
  | 'normal'
  | 'deuteranopia'
  | 'protanopia'
  | 'tritanopia'
  | 'achromatopsia';

export interface ColorVisionOption {
  id: ColorVisionMode;
  label: string;
  shortLabel: string;
  category: string;
  description: string;
  prevalence: string;
  /**
   * 3x3 linear-RGB transformation matrix (Machado et al., 2009, severity 1.0;
   * Rec. 709 linear luminance for achromatopsia).
   */
  matrix: readonly [
    number, number, number,
    number, number, number,
    number, number, number,
  ];
}

export const COLOR_VISION_MODES: ColorVisionOption[] = [
  {
    id: 'normal',
    label: 'Normal Vision',
    shortLabel: 'Normal',
    category: 'Trichromacy',
    description: 'Standard full-spectrum sRGB reference',
    prevalence: 'Default',
    matrix: [
      1, 0, 0,
      0, 1, 0,
      0, 0, 1,
    ],
  },
  {
    id: 'deuteranopia',
    label: 'Deuteranopia',
    shortLabel: 'Deuteranopia',
    category: 'Red–Green · M-cone absent',
    description: 'Green-blind dichromacy; reds, oranges, and greens converge toward ochre',
    prevalence: '~1% of males',
    matrix: [
      0.367322, 0.860646, -0.227968,
      0.280085, 0.672501, 0.047413,
      -0.011820, 0.042940, 0.968881,
    ],
  },
  {
    id: 'protanopia',
    label: 'Protanopia',
    shortLabel: 'Protanopia',
    category: 'Red–Green · L-cone absent',
    description: 'Red-blind dichromacy; crimson and coral darken noticeably and shift toward olive',
    prevalence: '~1% of males',
    matrix: [
      0.152286, 1.052583, -0.204868,
      0.114503, 0.786281, 0.099216,
      -0.003882, -0.048116, 1.051998,
    ],
  },
  {
    id: 'tritanopia',
    label: 'Tritanopia',
    shortLabel: 'Tritanopia',
    category: 'Blue–Yellow · S-cone absent',
    description: 'Blue-blind dichromacy; indigo and sky shift toward teal while amber turns rose',
    prevalence: '<0.01%',
    matrix: [
      1.255528, -0.076749, -0.178779,
      -0.078411, 0.930809, 0.147602,
      0.004733, 0.691367, 0.303900,
    ],
  },
  {
    id: 'achromatopsia',
    label: 'Achromatopsia',
    shortLabel: 'Achromatopsia',
    category: 'Monochromacy · Luminance only',
    description: 'Total color absence; evaluates pure lightness hierarchy and WCAG luminance contrast',
    prevalence: '<0.003%',
    matrix: [
      0.2126, 0.7152, 0.0722,
      0.2126, 0.7152, 0.0722,
      0.2126, 0.7152, 0.0722,
    ],
  },
];

export function getColorVisionOption(mode: ColorVisionMode): ColorVisionOption {
  return COLOR_VISION_MODES.find((m) => m.id === mode) ?? COLOR_VISION_MODES[0];
}

export function getSvgColorMatrixValues(mode: ColorVisionMode): string {
  const m = getColorVisionOption(mode).matrix;
  return [
    `${m[0]} ${m[1]} ${m[2]} 0 0`,
    `${m[3]} ${m[4]} ${m[5]} 0 0`,
    `${m[6]} ${m[7]} ${m[8]} 0 0`,
    '0 0 0 1 0',
  ].join(' ');
}

function srgbToLinear(c8: number): number {
  const v = c8 / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(v: number): number {
  const clamped = Math.max(0, Math.min(1, v));
  const s =
    clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(Math.max(0, Math.min(255, s * 255)));
}

function toHexByte(n: number): string {
  return n.toString(16).padStart(2, '0').toUpperCase();
}

/**
 * Simulates an sRGB HEX color under the specified color vision deficiency
 * using linear-RGB matrix transformation matching our SVG feColorMatrix filters.
 */
export function simulateHex(hex: string, mode: ColorVisionMode): string {
  if (mode === 'normal') return hex;

  const [r8, g8, b8] = hexToRgbTuple(hex);
  const r = srgbToLinear(r8);
  const g = srgbToLinear(g8);
  const b = srgbToLinear(b8);

  const m = getColorVisionOption(mode).matrix;
  const rOut = m[0] * r + m[1] * g + m[2] * b;
  const gOut = m[3] * r + m[4] * g + m[5] * b;
  const bOut = m[6] * r + m[7] * g + m[8] * b;

  return `#${toHexByte(linearToSrgb(rOut))}${toHexByte(linearToSrgb(gOut))}${toHexByte(linearToSrgb(bOut))}`;
}
