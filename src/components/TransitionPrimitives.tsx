import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { Check, Copy } from 'lucide-react';

function readCssMs(prop: string, fallback: number, el: Element = document.documentElement): number {
  if (typeof window === 'undefined') return fallback;
  const raw = getComputedStyle(el).getPropertyValue(prop).trim();
  const parsed = parseFloat(raw);
  if (!Number.isFinite(parsed)) return fallback;
  return raw.endsWith('s') && !raw.endsWith('ms') ? parsed * 1000 : parsed;
}

function readCssNum(prop: string, fallback: number, el: Element = document.documentElement): number {
  if (typeof window === 'undefined') return fallback;
  const parsed = parseFloat(getComputedStyle(el).getPropertyValue(prop));
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readCssString(prop: string, fallback: string, el: Element = document.documentElement): string {
  if (typeof window === 'undefined') return fallback;
  return getComputedStyle(el).getPropertyValue(prop).trim() || fallback;
}

/**
 * Orchestrates `.t-dropdown` `.is-open` / `.is-closing` class lifecycle
 * with `--dropdown-close-dur` timeout cleanup so subsequent opens never jump.
 */
export function useDropdownTransition<T extends HTMLElement = HTMLDivElement>(isOpen: boolean) {
  const ref = useRef<T | null>(null);
  const wasOpenRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (isOpen) {
      wasOpenRef.current = true;
      el.classList.remove('is-closing');
      el.classList.add('is-open');
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const closeMs = readCssMs('--dropdown-close-dur', 150, el);
      el.classList.remove('is-open');
      el.classList.add('is-closing');
      timerRef.current = window.setTimeout(() => {
        el.classList.remove('is-closing');
        timerRef.current = null;
      }, closeMs);
    }

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isOpen]);

  return ref;
}

interface TextSwapProps {
  text: string;
  className?: string;
}

/**
 * Three-phase blurred up/down text swap using `.t-text-swap`.
 * Manages DOM textContent directly so the outgoing text completes its exit before swapping.
 */
export const TextSwap: React.FC<TextSwapProps> = ({ text, className = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const currentTextRef = useRef<string>(text);
  const timerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (ref.current && ref.current.textContent !== currentTextRef.current) {
      ref.current.textContent = currentTextRef.current;
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (text === currentTextRef.current) return;

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const dur = readCssMs('--text-swap-dur', 150, el);
    el.classList.remove('is-enter-start');
    el.classList.add('is-exit');

    timerRef.current = window.setTimeout(() => {
      el.textContent = text;
      currentTextRef.current = text;
      el.classList.remove('is-exit');
      el.classList.add('is-enter-start');
      void el.offsetWidth;
      el.classList.remove('is-enter-start');
      timerRef.current = null;
    }, dur);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [text]);

  return <span ref={ref} className={`t-text-swap ${className}`} />;
};

interface IconSwapProps {
  state: 'a' | 'b';
  iconA: React.ReactNode;
  iconB: React.ReactNode;
  className?: string;
}

/**
 * Pure-CSS cross-fade + blur + scale swap between two icons in the same grid slot.
 */
export const IconSwap: React.FC<IconSwapProps> = ({
  state,
  iconA,
  iconB,
  className = '',
}) => {
  return (
    <span className={`t-icon-swap ${className}`} data-state={state} aria-hidden="true">
      <span className="t-icon flex items-center justify-center" data-icon="a">
        {iconA}
      </span>
      <span className="t-icon flex items-center justify-center" data-icon="b">
        {iconB}
      </span>
    </span>
  );
};

interface CopyButtonContentProps {
  copied: boolean;
  idleLabel: string;
  copiedLabel?: string;
  iconClassName?: string;
  checkClassName?: string;
  labelClassName?: string;
  idleIcon?: React.ReactNode;
}

/**
 * Shared IconSwap + TextSwap pair for copy buttons across cards, hero, and export studio.
 */
export const CopyButtonContent: React.FC<CopyButtonContentProps> = ({
  copied,
  idleLabel,
  copiedLabel = 'Copied',
  iconClassName = 'w-3.5 h-3.5',
  checkClassName = 'text-current',
  labelClassName = '',
  idleIcon,
}) => {
  return (
    <>
      <IconSwap
        state={copied ? 'b' : 'a'}
        iconA={idleIcon ?? <Copy className={iconClassName} />}
        iconB={<Check className={`${iconClassName} ${checkClassName}`} />}
      />
      <TextSwap text={copied ? copiedLabel : idleLabel} className={labelClassName} />
    </>
  );
};

interface SuccessCheckProps {
  active: boolean;
  replayKey?: string | number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Composed fade + rotate + blur + Y-bob + SVG stroke-draw checkmark.
 * Dynamically calibrates stroke-dasharray via path.getTotalLength() on mount.
 */
export const SuccessCheck: React.FC<SuccessCheckProps> = ({
  active,
  replayKey,
  className = '',
  style,
  children,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const paths = el.querySelectorAll<SVGGeometryElement>('svg path, svg polyline, svg line');
    paths.forEach((p) => {
      if (typeof p.getTotalLength === 'function') {
        const len = Math.ceil(p.getTotalLength()) + 1;
        p.style.strokeDasharray = String(len);
        p.style.strokeDashoffset = String(len);
      }
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!active) {
      el.setAttribute('data-state', 'out');
      return;
    }
    el.setAttribute('data-state', 'out');
    void el.offsetWidth;
    el.setAttribute('data-state', 'in');
  }, [active, replayKey]);

  return (
    <span
      ref={ref}
      className={`t-success-check ${className}`}
      data-state="out"
      style={style}
      aria-hidden="true"
    >
      {children ?? <Check className="w-3.5 h-3.5" />}
    </span>
  );
};

interface NumberPopInProps {
  value: string;
  className?: string;
}

/**
 * Per-character blurred slide-in for updating numeric metrics.
 * Marks the trailing two characters with data-stagger="1" / "2".
 */
export const NumberPopIn: React.FC<NumberPopInProps> = ({ value, className = '' }) => {
  const groupRef = useRef<HTMLSpanElement | null>(null);
  const lastValueRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const isInitial = lastValueRef.current === null;
    if (lastValueRef.current === value) return;
    lastValueRef.current = value;

    group.classList.remove('is-animating');
    group.replaceChildren();

    const chars = value.split('');
    chars.forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 't-digit';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      if (i === chars.length - 2) span.dataset.stagger = '1';
      else if (i === chars.length - 1) span.dataset.stagger = '2';
      group.appendChild(span);
    });

    if (!isInitial) {
      void group.offsetHeight;
      group.classList.add('is-animating');
    }
  }, [value]);

  return <span ref={groupRef} className={`t-digit-group ${className}`} />;
};

/**
 * Distance-falloff comb hover for horizontal groups of `.t-avatar` items.
 * Sets transition-timing-function inline before writing --shift / --scale-active
 * so ease-in applies on enter and the bouncy spring applies on mouseleave.
 */
export function useAvatarGroupHover<T extends HTMLElement = HTMLDivElement>() {
  const groupRef = useRef<T | null>(null);

  const setShifts = useCallback((activeIdx: number | null, phase: 'in' | 'out') => {
    const root = groupRef.current;
    if (!root) return;

    const lift = readCssNum('--avatar-lift', -4, root);
    const falloff = readCssNum('--avatar-falloff', 0.45, root);
    const scale = readCssNum('--avatar-scale', 1.05, root);
    const dur =
      phase === 'out'
        ? readCssString('--avatar-dur-out', '350ms', root)
        : readCssString('--avatar-dur', '250ms', root);
    const tf =
      phase === 'out'
        ? readCssString('--avatar-ease-out', 'cubic-bezier(0.34, 3.85, 0.64, 1)', root)
        : readCssString('--avatar-ease-in', 'cubic-bezier(0.22, 1, 0.36, 1)', root);

    root.querySelectorAll<HTMLElement>('.t-avatar').forEach((el, i) => {
      el.style.transitionDuration = dur;
      el.style.transitionTimingFunction = tf;
      if (activeIdx === null) {
        el.style.setProperty('--shift', '0px');
        el.style.setProperty('--scale-active', '1');
        return;
      }
      const d = Math.abs(i - activeIdx);
      el.style.setProperty('--shift', `${(lift * Math.pow(falloff, d)).toFixed(3)}px`);
      el.style.setProperty('--scale-active', i === activeIdx ? String(scale) : '1');
    });
  }, []);

  const onItemEnter = useCallback((index: number) => setShifts(index, 'in'), [setShifts]);
  const onGroupLeave = useCallback(() => setShifts(null, 'out'), [setShifts]);

  return { groupRef, onItemEnter, onGroupLeave };
}
