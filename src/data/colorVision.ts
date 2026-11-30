import { hexToRgbTuple } from './palette';

export type VisionMode =
  | 'normal'
  | 'deuteranopia'
  | 'protanopia'
  | 'tritanopia'
  | 'achromatopsia';

export type Matrix3x3 = [
  [number, number, number],
  [number, number, number],
  [number, number, number],
];

export interface VisionModeInfo {
  id: VisionMode;
  label: string;
  shortLabel: string;
  category: string;
  prevalence: string;
  description: string;
  filterId: string | null;
  matrix: Matrix3x3 | null;
}

/**
 * Linear-RGB cone-deficiency simulation matrices (Machado et al. 2009 / Viénot 1999,
 * severity = 1.0) plus Rec. 709 relative luminance for Achromatopsia.
 */
export const VISION_MODES: VisionModeInfo[] = [
  {
    id: 'normal',
    label: 'Normal Vision',
    shortLabel: 'Normal',
    category: 'Trichromacy · Baseline',
    prevalence: 'Default',
    description: 'Full trichromatic palette rendering with no optical simulation applied.',
    filterId: null,
    matrix: null,
  },
  {
    id: 'deuteranopia',
    label: 'Deuteranopia',
    shortLabel: 'Deuteranopia',
    category: 'Red–Green · M-cone absent',
    prevalence: '~1.1% of males',
    description:
      'Green-blind simulation. Red, ochre, and sage hues compress toward warm yellow-brown.',
    filterId: 'cvd-deuteranopia',
    matrix: [
      [0.367322, 0.860646, -0.227968],
      [0.280085, 0.672501, 0.047413],
      [-0.01182, 0.04294, 0.968881],
    ],
  },
  {
    id: 'protanopia',
    label: 'Protanopia',
    shortLabel: 'Protanopia',
    category: 'Red–Green · L-cone absent',
    prevalence: '~1.0% of males',
    description:
      'Red-blind simulation. Crimson and coral darken noticeably while greens shift warmer.',
    filterId: 'cvd-protanopia',
    matrix: [
      [0.152286, 1.052583, -0.204868],
      [0.114503, 0.786281, 0.099216],
      [-0.003882, -0.048116, 1.051998],
    ],
  },
  {
    id: 'tritanopia',
    label: 'Tritanopia',
    shortLabel: 'Tritanopia',
    category: 'Blue–Yellow · S-cone absent',
    prevalence: '~0.01% of people',
    description:
      'Blue-blind simulation. Sky and indigo shift toward teal while amber drifts toward rose.',
    filterId: 'cvd-tritanopia',
    matrix: [
      [1.255528, -0.076749, -0.178779],
      [-0.078411, 0.930809, 0.147602],
      [0.004733, 0.691367, 0.3039],
    ],
  },
  {
    id: 'achromatopsia',
    label: 'Achromatopsia',
    shortLabel: 'Achromatopsia',
    category: 'Monochromacy · Luminance only',
    prevalence: '~0.003% of people',
    description:
      'Complete grayscale luminance view to verify hierarchy and contrast without hue cues.',
    filterId: 'cvd-achromatopsia',
    matrix: [
      [0.2126, 0.7152, 0.0722],
      [0.2126, 0.7152, 0.0722],
      [0.2126, 0.7152, 0.0722],
    ],
  },
];

export function getVisionModeInfo(mode: VisionMode): VisionModeInfo {
  return VISION_MODES.find((m) => m.id === mode) ?? VISION_MODES[0];
}

export function toSvgColorMatrix(matrix: Matrix3x3): string {
  const [r, g, b] = matrix;
  return [
    `${r[0]} ${r[1]} ${r[2]} 0 0`,
    `${g[0]} ${g[1]} ${g[2]} 0 0`,
    `${b[0]} ${b[1]} ${b[2]} 0 0`,
    '0 0 0 1 0',
  ].join(' ');
}

function srgbToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgbByte(v: number): number {
  const clamped = Math.max(0, Math.min(1, v));
  const encoded =
    clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(Math.max(0, Math.min(1, encoded)) * 255);
}

/**
 * Simulates a hex color under a given color-vision deficiency in linear sRGB space.
 */
export function simulateHex(hex: string, mode: VisionMode): string {
  const info = getVisionModeInfo(mode);
  if (!info.matrix) return hex;

  const [r8, g8, b8] = hexToRgbTuple(hex);
  const r = srgbToLinear(r8);
  const g = srgbToLinear(g8);
  const b = srgbToLinear(b8);

  const [mr, mg, mb] = info.matrix;
  const nr = mr[0] * r + mr[1] * g + mr[2] * b;
  const ng = mg[0] * r + mg[1] * g + mg[2] * b;
  const nb = mb[0] * r + mb[1] * g + mb[2] * b;

  const outR = linearToSrgbByte(nr).toString(16).padStart(2, '0');
  const outG = linearToSrgbByte(ng).toString(16).padStart(2, '0');
  const outB = linearToSrgbByte(nb).toString(16).padStart(2, '0');

  return `#${outR}${outG}${outB}`.toUpperCase();
}
