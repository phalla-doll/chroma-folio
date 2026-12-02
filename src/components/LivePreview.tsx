import React, { useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { PALETTE, getContrastRatio } from '../data/palette';
import { SegmentedControl, SegmentedOption } from './DesignSystemUI';
import { NumberPopIn, TextSwap } from './TransitionPrimitives';

type SurfaceTheme = 'paper' | 'stone' | 'graphite';

const SURFACE_OPTIONS: readonly SegmentedOption<SurfaceTheme>[] = [
  { id: 'paper', label: 'Paper Light' },
  { id: 'stone', label: 'Stone Warm' },
  { id: 'graphite', label: 'Graphite Dark' },
];

export const LivePreview: React.FC = () => {
  const [surface, setSurface] = useState<SurfaceTheme>('paper');
  const [selectedAction, setSelectedAction] = useState<'primary' | 'accent' | 'danger'>('primary');

  const theme = {
    paper: {
      canvas: '#F3F1EC',
      card: '#FAF9F6',
      border: '#DAD6CD',
      ink: '#1F1E1C',
      muted: '#686F76',
      label: 'Paper Light (--paper-50)',
    },
    stone: {
      canvas: '#EFEBE2',
      card: '#FBF6ED',
      border: '#C1BDB5',
      ink: '#27241D',
      muted: '#565248',
      label: 'Stone Warm (--stone-100)',
    },
    graphite: {
      canvas: '#1F1E1C',
      card: '#252420',
      border: '#3C3A36',
      ink: '#F3F1EC',
      muted: '#A3A19F',
      label: 'Graphite Dark (--graphite-900)',
    },
  }[surface];

  const isDark = surface === 'graphite';

  const notices = [
    {
      role: 'Info · Sky',
      title: 'Documentation synced',
      detail: 'All ten semantic scales are mapped to CSS custom properties.',
      icon: Info,
      bg: isDark ? '#01263F' : '#F0F8FE',
      border: isDark ? '#1A3E60' : '#B5D0FF',
      fg: isDark ? '#DBEEFE' : '#1A3E60',
      accent: isDark ? '#6AABD9' : '#3D71A1',
    },
    {
      role: 'Success · Sage',
      title: 'Contrast audit passed',
      detail: 'Primary ink and surface combinations exceed WCAG AA thresholds.',
      icon: CheckCircle2,
      bg: isDark ? '#1A2818' : '#EBFDEB',
      border: isDark ? '#2E482C' : '#CADFC6',
      fg: isDark ? '#DEF2DB' : '#2E482C',
      accent: isDark ? '#AEC5AB' : '#445941',
    },
    {
      role: 'Warning · Amber',
      title: 'Mid-tone amber legibility',
      detail: 'Pair Amber 400 with Graphite 900 ink rather than white text.',
      icon: AlertTriangle,
      bg: isDark ? '#332001' : '#FFF5EB',
      border: isDark ? '#503400' : '#FCD099',
      fg: isDark ? '#FFE7C7' : '#503400',
      accent: isDark ? '#E0A23A' : '#9D6102',
    },
    {
      role: 'Danger · Crimson',
      title: 'Destructive action confirmation',
      detail: 'Reserve Crimson 600 strictly for irreversible errors or deletion.',
      icon: ShieldAlert,
      bg: isDark ? '#4A0107' : '#FEF4F3',
      border: isDark ? '#6D1216' : '#FFCBC3',
      fg: isDark ? '#FFE4E1' : '#6D1216',
      accent: isDark ? '#F17771' : '#C23B38',
    },
  ];

  const primaryHex = isDark ? '#5878FA' : '#3A4FD1';
  const successHex = isDark ? '#AEC5AB' : '#445941';

  const metrics = [
    {
      label: 'Canvas Contrast',
      value: `${getContrastRatio(theme.canvas, theme.ink).toFixed(1)}:1`,
      role: isDark
        ? 'Paper 50 on Graphite'
        : surface === 'stone'
          ? 'Graphite 800 on Stone'
          : 'Graphite 900 on Paper',
      swatch: theme.ink,
    },
    {
      label: 'Primary Action',
      value: `${getContrastRatio(theme.canvas, primaryHex).toFixed(1)}:1`,
      role: isDark ? 'Indigo 500 on Canvas' : 'Indigo 600 on Canvas',
      swatch: primaryHex,
    },
    {
      label: 'Accent Highlight',
      value: `${getContrastRatio('#E26648', '#1F1E1C').toFixed(1)}:1`,
      role: 'Graphite on Coral 500',
      swatch: '#E26648',
    },
    {
      label: 'Success Signal',
      value: `${getContrastRatio(theme.canvas, successHex).toFixed(1)}:1`,
      role: isDark ? 'Sage 300 on Canvas' : 'Sage 700 on Canvas',
      swatch: successHex,
    },
  ];

  return (
    <section id="preview" className="scroll-mt-24 py-16 sm:py-24 border-t border-[#1F1E1C]/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium text-[#686F76]">08 · In Context</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1F1E1C] [text-wrap:balance]">
              Live Interface Specimen
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#54524E] max-w-xl leading-relaxed">
              See all ten semantic roles working together across typography, interactive controls,
              and status feedback on Paper, Stone, and Graphite surfaces.
            </p>
          </div>

          <SegmentedControl
            options={SURFACE_OPTIONS}
            value={surface}
            onChange={setSurface}
            ariaLabel="Preview surface theme"
            className="self-start md:self-auto"
          />
        </div>

        {/* Simulated Application Canvas */}
        <div
          style={{
            backgroundColor: theme.canvas,
            borderColor: theme.border,
            color: theme.ink,
          }}
          className={`rounded-xl border p-6 sm:p-10 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
            isDark ? 'tracking-[0.01em]' : ''
          }`}
        >
          {/* Top editorial split inside preview */}
          <div
            className="pb-8 sm:pb-10 border-b grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            style={{ borderColor: theme.border }}
          >
            <div className="lg:col-span-7">
              <div className="text-xs font-mono tabular-nums" style={{ color: theme.muted }}>
                {theme.label} · 60-30-10 Token Allocation
              </div>
              <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl font-normal tracking-tight leading-tight">
                Editorial clarity meets measured functional color.
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed max-w-xl" style={{ color: theme.muted }}>
                Neutrals carry 90% of the visual weight so Indigo primary actions, Coral editorial
                accents, and semantic status notices read immediately without visual fatigue.
              </p>

              {/* Interactive Action Trio */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  aria-pressed={selectedAction === 'primary'}
                  onClick={() => setSelectedAction('primary')}
                  style={{
                    backgroundColor: isDark ? '#5878FA' : '#3A4FD1',
                    color: '#F4F7FF',
                    outlineColor: isDark ? '#7E9AFF' : '#3A4FD1',
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-opacity duration-150 hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-[1.5px] focus-visible:outline-offset-[3px] ${
                    selectedAction === 'primary'
                      ? 'outline-[1.5px] outline-offset-[3px]'
                      : 'outline-none'
                  }`}
                >
                  {selectedAction === 'primary' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>Primary Action (Indigo)</span>
                </button>
                <button
                  type="button"
                  aria-pressed={selectedAction === 'accent'}
                  onClick={() => setSelectedAction('accent')}
                  style={{
                    backgroundColor: '#E26648',
                    color: '#1F1E1C',
                    outlineColor: '#E26648',
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity duration-150 hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-[1.5px] focus-visible:outline-offset-[3px] ${
                    selectedAction === 'accent'
                      ? 'outline-[1.5px] outline-offset-[3px]'
                      : 'outline-none'
                  }`}
                >
                  {selectedAction === 'accent' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>Highlight (Coral)</span>
                </button>
                <button
                  type="button"
                  aria-pressed={selectedAction === 'danger'}
                  onClick={() => setSelectedAction('danger')}
                  style={{
                    backgroundColor: 'transparent',
                    borderColor: isDark ? '#F17771' : '#C23B38',
                    color: isDark ? '#F17771' : '#C23B38',
                    outlineColor: isDark ? '#F17771' : '#C23B38',
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border transition-opacity duration-150 hover:opacity-80 whitespace-nowrap cursor-pointer focus-visible:outline-[1.5px] focus-visible:outline-offset-[3px] ${
                    selectedAction === 'danger'
                      ? 'outline-[1.5px] outline-offset-[3px]'
                      : 'outline-none'
                  }`}
                >
                  {selectedAction === 'danger' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>Destructive (Crimson)</span>
                </button>
              </div>
              <p className="mt-4 text-xs font-mono" style={{ color: theme.muted }}>
                Active focus:{' '}
                <TextSwap
                  text={
                    selectedAction === 'primary'
                      ? `${isDark ? '--indigo-500 (#5878FA)' : '--indigo-600 (#3A4FD1)'} for primary submit & navigation emphasis`
                      : selectedAction === 'accent'
                        ? '--coral-500 (#E26648) paired with dark Graphite ink for high legibility'
                        : `${isDark ? '--crimson-400 (#F17771)' : '--crimson-600 (#C23B38)'} for destructive confirmation controls`
                  }
                />
              </p>
            </div>

            {/* Right 2x2 Hairline-Divided Key Token Metrics */}
            <div
              className="lg:col-span-5 grid grid-cols-2 border-t lg:border-t-0 lg:border-l pt-6 lg:pt-0 lg:pl-8"
              style={{ borderColor: theme.border }}
            >
              {metrics.map((m, idx) => (
                <div
                  key={m.label}
                  style={{ borderColor: theme.border }}
                  className={`py-4 ${
                    idx % 2 === 0 ? 'pr-5 border-r' : 'pl-5'
                  } ${idx < 2 ? 'border-b pt-1' : 'pb-1'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs truncate" style={{ color: theme.muted }}>
                      {m.label}
                    </span>
                    <span
                      className="w-3 h-3 rounded-full border shrink-0"
                      style={{
                        backgroundColor: m.swatch,
                        borderColor: isDark ? 'rgba(243,241,236,0.22)' : 'rgba(31,30,28,0.16)',
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2 font-mono text-2xl font-medium tabular-nums">
                    <NumberPopIn value={m.value.replace(':1', '')} />:1
                  </div>
                  <div className="mt-1 text-[11px] truncate" style={{ color: theme.muted }}>
                    {m.role}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Semantic Feedback Specimens (Sky, Sage, Amber, Crimson) */}
          <div className="pt-8 sm:pt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {notices.map((notice) => {
              const Icon = notice.icon;
              return (
                <div
                  key={notice.role}
                  style={{
                    backgroundColor: notice.bg,
                    borderColor: notice.border,
                    color: notice.fg,
                  }}
                  className="p-5 rounded-lg border flex items-start gap-3.5"
                >
                  <Icon
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: notice.accent }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium">
                      <span>{notice.title}</span>
                      <span aria-hidden="true" className="opacity-50">
                        ·
                      </span>
                      <span className="opacity-75 font-mono">{notice.role}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-85">{notice.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Complete 10-Role Reference Strip */}
          <div
            className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-x-4 gap-y-3.5"
            style={{ borderColor: theme.border }}
          >
            {PALETTE.map((c) => (
              <div key={c.id} className="flex items-center gap-2 min-w-0">
                <span
                  className="w-3.5 h-3.5 rounded-full border shrink-0"
                  style={{
                    backgroundColor: c.mainHex,
                    borderColor: isDark ? 'rgba(243,241,236,0.22)' : 'rgba(31,30,28,0.16)',
                  }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium leading-tight truncate">{c.role}</div>
                  <div className="font-mono text-[10px] truncate" style={{ color: theme.muted }}>
                    {c.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
