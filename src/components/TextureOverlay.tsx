import React, { useId } from 'react';
import { TextureEffectId } from '../data/texturedGradients';

interface TextureOverlayProps {
  effect: TextureEffectId;
  compact?: boolean;
}

/**
 * Renders an authentic, resolution-independent procedural texture overlay
 * tailored to each of the 20 textured gradient effects.
 */
export const TextureOverlay: React.FC<TextureOverlayProps> = ({ effect, compact = false }) => {
  const rawId = useId();
  const uid = `tex-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  switch (effect) {
    case 'hatching': {
      const size = compact ? 8 : 10;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={size} height={size} patternUnits="userSpaceOnUse">
              <path
                d={`M-2,2 l4,-4 M0,${size} l${size},-${size} M${size - 2},${size + 2} l4,-4`}
                stroke="#FFFFFF"
                strokeWidth="0.85"
              />
              <path
                d={`M-2,${size - 2} l4,4 M0,0 l${size},${size} M${size - 2},-2 l4,4`}
                stroke="#000000"
                strokeWidth="0.6"
                strokeOpacity="0.55"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'flow-lines': {
      const w = compact ? 36 : 48;
      const h = compact ? 18 : 24;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.28] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={w} height={h} patternUnits="userSpaceOnUse">
              <path
                d={`M0,${h * 0.25} C${w * 0.28},${h * 0.04} ${w * 0.52},${h * 0.48} ${w},${h * 0.25}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.9"
              />
              <path
                d={`M0,${h * 0.62} C${w * 0.3},${h * 0.42} ${w * 0.62},${h * 0.88} ${w},${h * 0.62}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.7"
                strokeOpacity="0.75"
              />
              <path
                d={`M0,${h * 0.92} C${w * 0.25},${h * 0.72} ${w * 0.65},${h * 1.08} ${w},${h * 0.92}`}
                fill="none"
                stroke="#000000"
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'film-grain': {
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.34] mix-blend-overlay"
        >
          <defs>
            <filter id={uid} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency={compact ? '0.95' : '0.78'}
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${uid})`} />
        </svg>
      );
    }

    case 'digits': {
      const w = compact ? 42 : 56;
      const h = compact ? 28 : 36;
      const fs = compact ? 7.5 : 9.5;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={w} height={h} patternUnits="userSpaceOnUse">
              <text
                x="2"
                y={h * 0.34}
                fill="#FFFFFF"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize={fs}
                letterSpacing="3"
              >
                0479
              </text>
              <text
                x="6"
                y={h * 0.82}
                fill="#FFFFFF"
                fillOpacity="0.82"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize={fs}
                letterSpacing="3"
              >
                8152
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'ring-halftone': {
      const size = compact ? 14 : 18;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={size} height={size} patternUnits="userSpaceOnUse">
              <circle
                cx={size * 0.25}
                cy={size * 0.25}
                r={size * 0.17}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.1"
              />
              <circle
                cx={size * 0.75}
                cy={size * 0.75}
                r={size * 0.21}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'engraving': {
      const h = compact ? 5 : 6;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width="24" height={h} patternUnits="userSpaceOnUse">
              <path
                d={`M0,${h * 0.25} Q6,${h * 0.1} 12,${h * 0.25} T24,${h * 0.25}`}
                fill="none"
                stroke="#000000"
                strokeWidth="0.95"
              />
              <path
                d={`M0,${h * 0.75} Q6,${h * 0.6} 12,${h * 0.75} T24,${h * 0.75}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.65"
                strokeOpacity="0.8"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'triangle-dots': {
      const s = compact ? 12 : 16;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.24] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <polygon
                points={`${s * 0.25},${s * 0.12} ${s * 0.44},${s * 0.44} ${s * 0.06},${s * 0.44}`}
                fill="#000000"
              />
              <polygon
                points={`${s * 0.75},${s * 0.88} ${s * 0.56},${s * 0.56} ${s * 0.94},${s * 0.56}`}
                fill="#FFFFFF"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'led-matrix': {
      const s = compact ? 7 : 9;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.36]"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <rect width={s} height={s} fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="1.2" />
              <circle cx={s / 2} cy={s / 2} r={s * 0.28} fill="rgba(255,255,255,0.22)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'hex-dots': {
      const w = compact ? 14 : 18;
      const h = compact ? 12 : 16;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.24] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={w} height={h} patternUnits="userSpaceOnUse">
              <polygon
                points={`${w * 0.25},${h * 0.08} ${w * 0.42},${h * 0.2} ${w * 0.42},${h * 0.42} ${w * 0.25},${h * 0.54} ${w * 0.08},${h * 0.42} ${w * 0.08},${h * 0.2}`}
                fill="#FFFFFF"
              />
              <polygon
                points={`${w * 0.75},${h * 0.56} ${w * 0.92},${h * 0.68} ${w * 0.92},${h * 0.9} ${w * 0.75},${h * 1.02} ${w * 0.58},${h * 0.9} ${w * 0.58},${h * 0.68}`}
                fill="#FFFFFF"
                fillOpacity="0.72"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'fluted-glass': {
      const rib = compact ? 7 : 10;
      return (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.34] mix-blend-overlay"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0px, rgba(255,255,255,0.12) ${Math.round(rib * 0.25)}px, rgba(0,0,0,0.28) ${Math.round(rib * 0.65)}px, rgba(255,255,255,0.3) ${rib}px)`,
          }}
        />
      );
    }

    case 'wave-lines': {
      const w = compact ? 28 : 36;
      const h = compact ? 10 : 12;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={w} height={h} patternUnits="userSpaceOnUse">
              <path
                d={`M0,${h * 0.5} Q${w * 0.25},${h * 0.1} ${w * 0.5},${h * 0.5} T${w},${h * 0.5}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
              <path
                d={`M0,${h * 0.95} Q${w * 0.25},${h * 0.55} ${w * 0.5},${h * 0.95} T${w},${h * 0.95}`}
                fill="none"
                stroke="#000000"
                strokeWidth="0.65"
                strokeOpacity="0.45"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'contour-bands': {
      const s = compact ? 52 : 76;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.28] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <ellipse
                cx={s * 0.5}
                cy={s * 0.5}
                rx={s * 0.44}
                ry={s * 0.3}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
              <ellipse
                cx={s * 0.5}
                cy={s * 0.5}
                rx={s * 0.3}
                ry={s * 0.19}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.9"
              />
              <ellipse
                cx={s * 0.5}
                cy={s * 0.5}
                rx={s * 0.16}
                ry={s * 0.1}
                fill="none"
                stroke="#000000"
                strokeWidth="0.85"
                strokeOpacity="0.55"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'ascii': {
      const w = compact ? 44 : 58;
      const h = compact ? 26 : 34;
      const fs = compact ? 7.5 : 9.5;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={w} height={h} patternUnits="userSpaceOnUse">
              <text
                x="2"
                y={h * 0.34}
                fill="#FFFFFF"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize={fs}
                letterSpacing="2.5"
              >
                .:=+*
              </text>
              <text
                x="5"
                y={h * 0.82}
                fill="#000000"
                fillOpacity="0.72"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize={fs}
                letterSpacing="2.5"
              >
                -+#:.
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'braille': {
      const w = compact ? 14 : 18;
      const h = compact ? 16 : 20;
      const r = compact ? 0.95 : 1.15;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.3] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={w} height={h} patternUnits="userSpaceOnUse">
              {/* Cell 1 */}
              <circle cx={w * 0.18} cy={h * 0.2} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.36} cy={h * 0.2} r={r} fill="#FFFFFF" fillOpacity="0.35" />
              <circle cx={w * 0.18} cy={h * 0.45} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.36} cy={h * 0.45} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.18} cy={h * 0.7} r={r} fill="#FFFFFF" fillOpacity="0.4" />
              <circle cx={w * 0.36} cy={h * 0.7} r={r} fill="#FFFFFF" />
              {/* Cell 2 */}
              <circle cx={w * 0.66} cy={h * 0.2} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.84} cy={h * 0.2} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.66} cy={h * 0.45} r={r} fill="#FFFFFF" fillOpacity="0.35" />
              <circle cx={w * 0.84} cy={h * 0.45} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.66} cy={h * 0.7} r={r} fill="#FFFFFF" />
              <circle cx={w * 0.84} cy={h * 0.7} r={r} fill="#FFFFFF" fillOpacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'mezzotint': {
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.32] mix-blend-overlay"
        >
          <defs>
            <filter id={uid} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="turbulence"
                baseFrequency={compact ? '1.35' : '1.15'}
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix
                type="matrix"
                values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
              />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${uid})`} />
        </svg>
      );
    }

    case 'diamond-dots': {
      const s = compact ? 10 : 14;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <polygon
                points={`${s * 0.25},${s * 0.08} ${s * 0.42},${s * 0.25} ${s * 0.25},${s * 0.42} ${s * 0.08},${s * 0.25}`}
                fill="#FFFFFF"
              />
              <polygon
                points={`${s * 0.75},${s * 0.58} ${s * 0.92},${s * 0.75} ${s * 0.75},${s * 0.92} ${s * 0.58},${s * 0.75}`}
                fill="#000000"
                fillOpacity="0.65"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'bayer-dither': {
      const p = compact ? 2 : 3;
      const s = p * 4;
      return (
        <svg
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <rect x={0} y={0} width={p} height={p} fill="#FFFFFF" />
              <rect x={p * 2} y={0} width={p} height={p} fill="#000000" fillOpacity="0.65" />
              <rect x={p} y={p} width={p} height={p} fill="#000000" fillOpacity="0.5" />
              <rect x={p * 3} y={p} width={p} height={p} fill="#FFFFFF" fillOpacity="0.7" />
              <rect x={0} y={p * 2} width={p} height={p} fill="#000000" fillOpacity="0.55" />
              <rect x={p * 2} y={p * 2} width={p} height={p} fill="#FFFFFF" />
              <rect x={p} y={p * 3} width={p} height={p} fill="#FFFFFF" fillOpacity="0.65" />
              <rect x={p * 3} y={p * 3} width={p} height={p} fill="#000000" fillOpacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'pixel-dither': {
      const p = compact ? 3 : 4;
      const s = p * 2;
      return (
        <svg
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.24] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <rect x={0} y={0} width={p} height={p} fill="#FFFFFF" />
              <rect x={p} y={p} width={p} height={p} fill="#000000" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }

    case 'crt-scanlines': {
      const step = compact ? 3 : 4;
      return (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.34]"
          style={{
            backgroundImage: `repeating-linear-gradient(180deg, rgba(0,0,0,0.42) 0px, rgba(0,0,0,0.42) 1px, rgba(255,255,255,0.08) 1px, transparent ${step}px)`,
          }}
        />
      );
    }

    case 'halftone': {
      const s = compact ? 8 : 10;
      return (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.26] mix-blend-overlay"
        >
          <defs>
            <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
              <circle cx={s * 0.25} cy={s * 0.25} r={s * 0.16} fill="#FFFFFF" />
              <circle cx={s * 0.75} cy={s * 0.75} r={s * 0.19} fill="#000000" fillOpacity="0.65" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${uid})`} />
        </svg>
      );
    }
  }
};
