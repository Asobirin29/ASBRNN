import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Power,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import {
  isSoundMuted,
  playClick,
  playDiskClick,
  playDiskLoad,
  playPowerOnHum,
  playShutdownChime,
  playStartupChime,
  setSoundMuted,
} from '../../templates/retro/retroShared';
import { prefersReducedMotion } from '../../templates/common/motion';
import './computer-launcher.css';

/* ================================================================== */
/* Authentic 16-bit Pixel-Art Windows 95 Desktop Icons                */
/* ================================================================== */
const Win95FlagIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="5" width="2" height="2" fill="#000000" />
    <rect x="3" y="3" width="2" height="2" fill="#ff0000" />
    <rect x="2" y="9" width="2" height="2" fill="#0055ff" />
    <rect x="6" y="2" width="4" height="5" fill="#ff0000" />
    <rect x="11" y="3" width="4" height="5" fill="#00a800" />
    <rect x="6" y="8" width="4" height="5" fill="#0055ff" />
    <rect x="11" y="9" width="4" height="5" fill="#ffd700" />
  </svg>
);

const Win95PortfolioIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
    {/* Classic Win95 Folder Back Tab */}
    <rect x="3" y="6" width="10" height="3" fill="#000000" />
    <rect x="4" y="7" width="8" height="2" fill="#ffea70" />
    <rect x="3" y="9" width="25" height="17" fill="#000000" />
    <rect x="4" y="10" width="23" height="15" fill="#d4a017" />
    {/* Mini Document / App Sheet Peeking Out */}
    <rect x="12" y="5" width="14" height="11" fill="#000000" />
    <rect x="13" y="6" width="12" height="9" fill="#ffffff" />
    <rect x="13" y="6" width="12" height="3" fill="#000080" />
    <rect x="15" y="10" width="8" height="1" fill="#808080" />
    <rect x="15" y="12" width="6" height="1" fill="#008080" />
    {/* Classic Win95 Folder Front Flap */}
    <rect x="2" y="12" width="27" height="15" fill="#000000" />
    <rect x="3" y="13" width="25" height="1" fill="#ffffa0" />
    <rect x="3" y="14" width="25" height="11" fill="#f2c94c" />
    <rect x="3" y="25" width="25" height="1" fill="#9c720c" />
    <rect x="27" y="13" width="1" height="13" fill="#9c720c" />
    {/* Classic Win95 Shortcut Arrow Badge */}
    <rect x="2" y="20" width="9" height="9" fill="#000000" />
    <rect x="3" y="21" width="7" height="7" fill="#ffffff" />
    <rect x="5" y="22" width="4" height="1" fill="#000000" />
    <rect x="8" y="22" width="1" height="4" fill="#000000" />
    <rect x="6" y="24" width="2" height="1" fill="#000000" />
    <rect x="5" y="25" width="2" height="1" fill="#000000" />
    <rect x="4" y="26" width="2" height="1" fill="#000000" />
  </svg>
);

const Win95NewsIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
    {/* Classic Win95 Notepad Shadow & Cover */}
    <rect x="6" y="4" width="19" height="24" fill="#000000" />
    <rect x="7" y="5" width="17" height="4" fill="#008080" />
    <rect x="8" y="6" width="15" height="1" fill="#66dddd" />
    {/* Spiral Rings */}
    <rect x="9" y="3" width="2" height="3" fill="#c0c0c0" />
    <rect x="14" y="3" width="2" height="3" fill="#c0c0c0" />
    <rect x="19" y="3" width="2" height="3" fill="#c0c0c0" />
    {/* Crisp White Ruled Paper */}
    <rect x="7" y="9" width="17" height="18" fill="#ffffff" />
    <rect x="7" y="26" width="17" height="1" fill="#c0c0c0" />
    <rect x="23" y="9" width="1" height="18" fill="#c0c0c0" />
    {/* Headline & Text Pixel Bars */}
    <rect x="9" y="11" width="12" height="2" fill="#000080" />
    <rect x="9" y="15" width="11" height="1" fill="#404040" />
    <rect x="9" y="17" width="9" height="1" fill="#808080" />
    <rect x="9" y="19" width="10" height="1" fill="#404040" />
    <rect x="9" y="21" width="8" height="1" fill="#808080" />
    {/* Diagonal Classic Yellow Pencil */}
    <rect x="25" y="13" width="3" height="3" fill="#ff8099" />
    <rect x="23" y="15" width="3" height="3" fill="#ffd700" />
    <rect x="21" y="17" width="3" height="3" fill="#ffd700" />
    <rect x="19" y="19" width="3" height="3" fill="#f0b000" />
    <rect x="18" y="21" width="2" height="2" fill="#000000" />
    {/* Classic Win95 Shortcut Arrow Badge */}
    <rect x="3" y="20" width="9" height="9" fill="#000000" />
    <rect x="4" y="21" width="7" height="7" fill="#ffffff" />
    <rect x="6" y="22" width="4" height="1" fill="#000000" />
    <rect x="9" y="22" width="1" height="4" fill="#000000" />
    <rect x="7" y="24" width="2" height="1" fill="#000000" />
    <rect x="6" y="25" width="2" height="1" fill="#000000" />
    <rect x="5" y="26" width="2" height="1" fill="#000000" />
  </svg>
);

const Win95ComputerIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="3" y="2" width="18" height="13" fill="#000000" />
    <rect x="4" y="3" width="16" height="11" fill="#c0c0c0" />
    <rect x="4" y="3" width="16" height="1" fill="#ffffff" />
    <rect x="6" y="5" width="12" height="7" fill="#000080" />
    <rect x="7" y="6" width="10" height="5" fill="#008080" />
    <rect x="8" y="7" width="4" height="1" fill="#80ffff" />
    <rect x="9" y="15" width="6" height="2" fill="#808080" />
    <rect x="2" y="17" width="20" height="5" fill="#000000" />
    <rect x="3" y="18" width="18" height="3" fill="#c0c0c0" />
    <rect x="3" y="18" width="18" height="1" fill="#ffffff" />
    <rect x="14" y="19" width="4" height="1" fill="#404040" />
    <rect x="19" y="19" width="1" height="1" fill="#00c800" />
  </svg>
);

const Win95RecycleIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="5" y="4" width="14" height="2" fill="#000000" />
    <rect x="6" y="5" width="12" height="1" fill="#ffffff" />
    <rect x="6" y="6" width="12" height="15" fill="#000000" />
    <rect x="7" y="7" width="10" height="13" fill="#d8d8d8" />
    <rect x="7" y="7" width="2" height="13" fill="#ffffff" />
    <rect x="15" y="7" width="2" height="13" fill="#808080" />
    {/* Green Pixel Recycle Symbol */}
    <rect x="10" y="10" width="4" height="1" fill="#008000" />
    <rect x="9" y="11" width="2" height="3" fill="#008000" />
    <rect x="13" y="11" width="2" height="3" fill="#008000" />
    <rect x="10" y="14" width="4" height="1" fill="#008000" />
    {/* Crumpled Paper */}
    <rect x="9" y="3" width="4" height="2" fill="#ffffff" />
    <rect x="12" y="2" width="3" height="2" fill="#ffffaa" />
  </svg>
);

export type LauncherProgram = 'portfolio' | 'news';
type PowerState = 'off' | 'booting' | 'ready';

interface ComputerLauncherProps {
  initialPoweredOn?: boolean;
  onSelectProgram: (program: LauncherProgram) => void;
}

interface SculptedKeyDef {
  id: string;
  label: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  isModifier: boolean;
  codes?: string[];
  action?: 'prev' | 'next' | 'enter' | 'portfolio' | 'news';
}

interface KeySpec {
  u: number;
  label: string;
  modifier?: boolean;
  codes?: string[];
  action?: SculptedKeyDef['action'];
}

function buildAmigaKeycaps(): SculptedKeyDef[] {
  const keys: SculptedKeyDef[] = [];

  // Main QWERTY keycap rows (Amiga 500/1200 sculpted layout with full legends)
  const mainRows: KeySpec[][] = [
    [
      { u: 1, label: 'ESC', modifier: true, codes: ['Escape'] },
      { u: 1, label: '1', codes: ['Digit1'], action: 'portfolio' },
      { u: 1, label: '2', codes: ['Digit2'], action: 'news' },
      { u: 1, label: '3', codes: ['Digit3'] },
      { u: 1, label: '4', codes: ['Digit4'] },
      { u: 1, label: '5', codes: ['Digit5'] },
      { u: 1, label: '6', codes: ['Digit6'] },
      { u: 1, label: '7', codes: ['Digit7'] },
      { u: 1, label: '8', codes: ['Digit8'] },
      { u: 1, label: '9', codes: ['Digit9'] },
      { u: 1, label: '0', codes: ['Digit0'] },
      { u: 1, label: '-', codes: ['Minus'] },
      { u: 1, label: '=', codes: ['Equal'] },
      { u: 1.5, label: 'BKSP', modifier: true, codes: ['Backspace'] },
    ],
    [
      { u: 1.4, label: 'TAB', modifier: true, codes: ['Tab'] },
      { u: 1, label: 'Q', codes: ['KeyQ'] },
      { u: 1, label: 'W', codes: ['KeyW'] },
      { u: 1, label: 'E', codes: ['KeyE'] },
      { u: 1, label: 'R', codes: ['KeyR'] },
      { u: 1, label: 'T', codes: ['KeyT'] },
      { u: 1, label: 'Y', codes: ['KeyY'] },
      { u: 1, label: 'U', codes: ['KeyU'] },
      { u: 1, label: 'I', codes: ['KeyI'] },
      { u: 1, label: 'O', codes: ['KeyO'] },
      { u: 1, label: 'P', codes: ['KeyP'] },
      { u: 1, label: '[', codes: ['BracketLeft'] },
      { u: 1, label: ']', codes: ['BracketRight'] },
      { u: 1.1, label: '\\', modifier: true, codes: ['Backslash'] },
    ],
    [
      { u: 1.6, label: 'CAPS', modifier: true, codes: ['CapsLock'] },
      { u: 1, label: 'A', codes: ['KeyA'] },
      { u: 1, label: 'S', codes: ['KeyS'] },
      { u: 1, label: 'D', codes: ['KeyD'] },
      { u: 1, label: 'F', codes: ['KeyF'] },
      { u: 1, label: 'G', codes: ['KeyG'] },
      { u: 1, label: 'H', codes: ['KeyH'] },
      { u: 1, label: 'J', codes: ['KeyJ'] },
      { u: 1, label: 'K', codes: ['KeyK'] },
      { u: 1, label: 'L', codes: ['KeyL'] },
      { u: 1, label: ';', codes: ['Semicolon'] },
      { u: 1, label: "'", codes: ['Quote'] },
      { u: 1.9, label: 'ENTER', modifier: true, codes: ['Enter'], action: 'enter' },
    ],
    [
      { u: 1.9, label: 'SHIFT', modifier: true, codes: ['ShiftLeft'] },
      { u: 1, label: 'Z', codes: ['KeyZ'] },
      { u: 1, label: 'X', codes: ['KeyX'] },
      { u: 1, label: 'C', codes: ['KeyC'] },
      { u: 1, label: 'V', codes: ['KeyV'] },
      { u: 1, label: 'B', codes: ['KeyB'] },
      { u: 1, label: 'N', codes: ['KeyN'] },
      { u: 1, label: 'M', codes: ['KeyM'] },
      { u: 1, label: ',', codes: ['Comma'] },
      { u: 1, label: '.', codes: ['Period'] },
      { u: 1, label: '/', codes: ['Slash'] },
      { u: 2.6, label: 'SHIFT', modifier: true, codes: ['ShiftRight'] },
    ],
    [
      { u: 1.4, label: 'CTRL', modifier: true, codes: ['ControlLeft'] },
      { u: 1.3, label: 'OS', modifier: true, codes: ['MetaLeft'] },
      { u: 1.4, label: 'ALT', modifier: true, codes: ['AltLeft'] },
      { u: 6.2, label: '', modifier: false, codes: ['Space'] },
      { u: 1.4, label: 'ALT', modifier: true, codes: ['AltRight'] },
      { u: 1.3, label: 'FN', modifier: true, codes: ['MetaRight', 'ContextMenu'] },
      { u: 1.5, label: 'CTRL', modifier: true, codes: ['ControlRight'] },
    ],
  ];

  mainRows.forEach((row, rIdx) => {
    const rowY = 67 + rIdx * 21;
    const rowLeftX = 38 - rIdx * 3.2;
    const rowRightX = 620 + rIdx * 3.2;
    const totalWidth = rowRightX - rowLeftX;
    const totalUnits = row.reduce((a, b) => a + b.u, 0);

    let cursorUnits = 0;
    row.forEach((spec, kIdx) => {
      const x0 = rowLeftX + (cursorUnits / totalUnits) * totalWidth + 1.5;
      const x1 = rowLeftX + ((cursorUnits + spec.u) / totalUnits) * totalWidth - 1.5;
      const y0 = rowY;
      const y1 = rowY + 17;

      keys.push({
        id: `m-${rIdx}-${kIdx}`,
        label: spec.label,
        x0,
        y0,
        x1,
        y1,
        isModifier: Boolean(spec.modifier),
        codes: spec.codes,
        action: spec.action,
      });
      cursorUnits += spec.u;
    });
  });

  // Inverted-T arrow keys
  const arrowSpecs: Array<{
    coords: [number, number, number, number];
    label: string;
    codes: string[];
    action?: SculptedKeyDef['action'];
  }> = [
    { coords: [674, 130, 698, 148], label: '▲', codes: ['ArrowUp'], action: 'prev' },
    { coords: [648, 151, 672, 169], label: '◄', codes: ['ArrowLeft'], action: 'prev' },
    { coords: [674, 151, 698, 169], label: '▼', codes: ['ArrowDown'], action: 'next' },
    { coords: [700, 151, 724, 169], label: '►', codes: ['ArrowRight'], action: 'next' },
  ];
  arrowSpecs.forEach(({ coords: [x0, y0, x1, y1], label, codes, action }, idx) => {
    keys.push({ id: `a-${idx}`, label, x0, y0, x1, y1, isModifier: true, codes, action });
  });

  // Numpad cluster
  const numpadRows: KeySpec[][] = [
    [
      { u: 1, label: 'NUM', modifier: true, codes: ['NumLock'] },
      { u: 1, label: '/', modifier: true, codes: ['NumpadDivide'] },
      { u: 1, label: '*', modifier: true, codes: ['NumpadMultiply'] },
      { u: 1, label: '-', modifier: true, codes: ['NumpadSubtract'] },
    ],
    [
      { u: 1, label: '7', codes: ['Numpad7'] },
      { u: 1, label: '8', codes: ['Numpad8'] },
      { u: 1, label: '9', codes: ['Numpad9'] },
      { u: 1, label: '+', modifier: true, codes: ['NumpadAdd'] },
    ],
    [
      { u: 1, label: '4', codes: ['Numpad4'] },
      { u: 1, label: '5', codes: ['Numpad5'] },
      { u: 1, label: '6', codes: ['Numpad6'] },
      { u: 1, label: '=', modifier: true, codes: ['NumpadEqual'] },
    ],
    [
      { u: 1, label: '1', codes: ['Numpad1'], action: 'portfolio' },
      { u: 1, label: '2', codes: ['Numpad2'], action: 'news' },
      { u: 1, label: '3', codes: ['Numpad3'] },
      { u: 1, label: 'DEL', modifier: true, codes: ['Delete'] },
    ],
    [
      { u: 2, label: '0', codes: ['Numpad0'] },
      { u: 1, label: '.', codes: ['NumpadDecimal'] },
      { u: 1, label: 'ENT', modifier: true, codes: ['NumpadEnter'], action: 'enter' },
    ],
  ];
  numpadRows.forEach((row, rIdx) => {
    const rowY = 67 + rIdx * 21;
    const rowLeftX = 740 + rIdx * 2;
    const rowRightX = 876 + rIdx * 4.2;
    const totalWidth = rowRightX - rowLeftX;
    const totalUnits = row.reduce((a, b) => a + b.u, 0);

    let cursorUnits = 0;
    row.forEach((spec, kIdx) => {
      const x0 = rowLeftX + (cursorUnits / totalUnits) * totalWidth + 1.5;
      const x1 = rowLeftX + ((cursorUnits + spec.u) / totalUnits) * totalWidth - 1.5;
      const y0 = rowY;
      const y1 = rowY + 17;
      keys.push({
        id: `n-${rIdx}-${kIdx}`,
        label: spec.label,
        x0,
        y0,
        x1,
        y1,
        isModifier: Boolean(spec.modifier),
        codes: spec.codes,
        action: spec.action,
      });
      cursorUnits += spec.u;
    });
  });

  return keys;
}

const BIOS_STEP_MS = 130;

export const ComputerLauncher: React.FC<ComputerLauncherProps> = ({
  initialPoweredOn = false,
  onSelectProgram,
}) => {
  const { profile } = usePortfolioData();

  const [powerState, setPowerState] = useState<PowerState>(() =>
    initialPoweredOn ? 'ready' : 'off'
  );
  const [bootPhase, setBootPhase] = useState<'bios' | 'splash'>('bios');
  const [bootShownLines, setBootShownLines] = useState<number>(0);
  const [bootMemKb, setBootMemKb] = useState<number>(0);
  const [selected, setSelected] = useState<LauncherProgram>('portfolio');
  const [launching, setLaunching] = useState<LauncherProgram | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [clock, setClock] = useState<string>('');
  const [shiftedBooks, setShiftedBooks] = useState<Record<string, boolean>>({});
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const isCrtOn = powerState !== 'off';

  const bootLines = useMemo(
    () => [
      'RetroBIOS (C) 1995 ASBRNN Systems, Inc.',
      'ASBRNN-486DX2 CPU at 66 MHz',
      '',
      '@MEM',
      '',
      'Detecting IDE Primary Master ...  PORTFOLIO_HDD',
      'Detecting IDE Primary Slave  ...  NEWS_JOURNAL_FS',
      'Detecting IDE Secondary      ...  TECH_STACK.SYS',
      '',
      `Loading user profile: ${profile.name.toUpperCase()}`,
      'Starting Retro 95 ...',
    ],
    [profile.name]
  );

  // Imperative SVG animation refs (0 React re-renders per frame)
  const retroTankMouseRef = useRef<SVGGElement | null>(null);
  const mouseWireRef = useRef<SVGPathElement | null>(null);
  const crtPixelCursorRef = useRef<SVGGElement | null>(null);
  const keyGroupRefs = useRef<Array<SVGGElement | null>>([]);

  const sculptedKeys = useMemo(() => buildAmigaKeycaps(), []);
  const keyCodeIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    sculptedKeys.forEach((k, idx) => {
      k.codes?.forEach((code) => map.set(code, idx));
    });
    return map;
  }, [sculptedKeys]);

  // Track viewport breakpoint for portrait mobile framing vs full-bleed 16:9 desktop
  useEffect(() => {
    const onResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const finishBoot = useCallback(() => {
    setPowerState((prev) => {
      if (prev !== 'booting') return prev;
      playStartupChime();
      return 'ready';
    });
  }, []);

  const powerOnComputer = useCallback(() => {
    if (launching || powerState !== 'off') return;
    playPowerOnHum();
    setStartMenuOpen(false);
    if (prefersReducedMotion()) {
      playStartupChime();
      setPowerState('ready');
      return;
    }
    setBootPhase('bios');
    setBootShownLines(0);
    setBootMemKb(0);
    setPowerState('booting');
  }, [launching, powerState]);

  const powerOffComputer = useCallback(() => {
    if (launching || powerState === 'off') return;
    playShutdownChime();
    setStartMenuOpen(false);
    setPowerState('off');
  }, [launching, powerState]);

  // Classic BIOS POST line-by-line sequence when booting
  useEffect(() => {
    if (powerState !== 'booting' || bootPhase !== 'bios') return;
    if (bootShownLines >= bootLines.length) {
      const t = window.setTimeout(() => setBootPhase('splash'), 340);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setBootShownLines((n) => n + 1), BIOS_STEP_MS);
    return () => window.clearTimeout(t);
  }, [powerState, bootPhase, bootShownLines, bootLines.length]);

  // Memory test counts up to 16384K OK while its line is visible
  const memLineIndex = bootLines.indexOf('@MEM');
  useEffect(() => {
    if (powerState !== 'booting' || bootPhase !== 'bios') return;
    if (bootShownLines <= memLineIndex || bootMemKb >= 16384) return;
    const t = window.setTimeout(() => setBootMemKb((k) => Math.min(16384, k + 2048)), 26);
    return () => window.clearTimeout(t);
  }, [powerState, bootPhase, bootShownLines, memLineIndex, bootMemKb]);

  // Retro 95 Splash phase finishes into ready Windows 95 Desktop
  useEffect(() => {
    if (powerState !== 'booting' || bootPhase !== 'splash') return;
    const t = window.setTimeout(finishBoot, 1550);
    return () => window.clearTimeout(t);
  }, [powerState, bootPhase, finishBoot]);

  // Live WIB clock for Windows 95 System Tray
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Jakarta',
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 10000);
    return () => window.clearInterval(id);
  }, []);

  // Retro Tank Mouse + dynamic cable + Windows 95 pixel cursor inside CRT
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      const mx = 115 + nx * 52;
      const my = 22 + ny * 24;

      if (retroTankMouseRef.current) {
        retroTankMouseRef.current.setAttribute(
          'transform',
          `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`
        );
      }

      if (mouseWireRef.current) {
        const wireStartX = 1268 + mx + 45;
        const wireStartY = 725 + my + 8;
        mouseWireRef.current.setAttribute(
          'd',
          `M ${wireStartX.toFixed(1)},${wireStartY.toFixed(1)} C ${(1375 + nx * 25).toFixed(1)},695 1295,695 1215,725`
        );
      }

      if (crtPixelCursorRef.current) {
        const cx = 800 + nx * 360;
        const cy = 330 + ny * 235;
        const clampedX = Math.max(564, Math.min(1018, cx));
        const clampedY = Math.max(166, Math.min(474, cy));
        crtPixelCursorRef.current.setAttribute(
          'transform',
          `translate(${clampedX.toFixed(1)}, ${clampedY.toFixed(1)})`
        );
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  const launchProgram = useCallback(
    (program: LauncherProgram) => {
      if (launching || powerState !== 'ready') return;
      setStartMenuOpen(false);
      setSelected(program);
      setLaunching(program);
      playDiskLoad();

      const delay = prefersReducedMotion() ? 120 : 660;
      window.setTimeout(() => {
        onSelectProgram(program);
      }, delay);
    },
    [powerState, launching, onSelectProgram]
  );

  const highlightProgram = useCallback(
    (program: LauncherProgram) => {
      if (launching || selected === program) return;
      setSelected(program);
      playDiskClick();
    },
    [launching, selected]
  );

  // Keyboard interactions: depress matching physical keycap + boot skip / launcher navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const totalKeys = keyGroupRefs.current.length;
      if (totalKeys > 0) {
        const mappedIdx = keyCodeIndexMap.get(e.code);
        const fallbackIdx = Math.abs(e.keyCode || e.key.charCodeAt(0) || 1) % totalKeys;
        const keyEl = keyGroupRefs.current[mappedIdx ?? fallbackIdx];
        if (keyEl) {
          keyEl.classList.add('is-depressed');
          window.setTimeout(() => keyEl.classList.remove('is-depressed'), 130);
        }
      }

      if (launching) return;

      if (powerState === 'booting') {
        finishBoot();
        return;
      }

      if (powerState !== 'ready') return;

      if (e.key === 'Escape' && startMenuOpen) {
        setStartMenuOpen(false);
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === '1') {
        setSelected('portfolio');
        playDiskClick();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === '2') {
        setSelected('news');
        playDiskClick();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        launchProgram(selected);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [powerState, launching, selected, startMenuOpen, launchProgram, finishBoot, keyCodeIndexMap]);

  const toggleCrtPower = useCallback(() => {
    if (launching) return;
    if (powerState === 'off') {
      powerOnComputer();
    } else {
      powerOffComputer();
    }
  }, [launching, powerState, powerOnComputer, powerOffComputer]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) {
      playDiskClick();
    }
  };

  const toggleBook = (bookId: string) => {
    setShiftedBooks((prev) => ({ ...prev, [bookId]: !prev[bookId] }));
    playClick();
  };

  const handleKeycapPress = (index: number, keyDef: SculptedKeyDef) => {
    const keyEl = keyGroupRefs.current[index];
    if (keyEl) {
      keyEl.classList.add('is-depressed');
      window.setTimeout(() => keyEl.classList.remove('is-depressed'), 120);
    }
    playClick();

    if (launching) return;
    if (powerState === 'booting') {
      finishBoot();
      return;
    }
    if (powerState !== 'ready') return;

    if (keyDef.action === 'prev' || keyDef.action === 'portfolio') {
      setSelected('portfolio');
    } else if (keyDef.action === 'next' || keyDef.action === 'news') {
      setSelected('news');
    } else if (keyDef.action === 'enter') {
      launchProgram(selected);
    }
  };

  return (
    <div className="cl-stage">
      {/* Tekstur Kertas Komik Vintage & Vignette Malam */}
      <div className="cl-paper-grain" aria-hidden="true" />
      <div className="cl-comic-vignette" aria-hidden="true" />

      {/* Minimal Floating Top Utility Bar */}
      <header className="fixed top-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-6 pt-3.5 flex items-center justify-between text-xs">
        <div className="pointer-events-auto flex items-center gap-2 font-retro-mono text-[#e8dcc8]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#140d09]/80 border border-[#5e442f]/80 backdrop-blur-sm shadow-lg">
            <span
              className={`w-2 h-2 rounded-full ${
                powerState === 'ready'
                  ? 'bg-emerald-400 animate-pulse'
                  : powerState === 'booting'
                  ? 'bg-amber-400 animate-pulse'
                  : 'bg-stone-500'
              }`}
            />
            <span className="font-semibold tracking-wider text-[#f5ead6]">
              {profile.name.toUpperCase()} // STATION
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#140d09]/80 hover:bg-[#24170f] border border-[#5e442f]/80 text-[#f5ead6] font-retro-mono text-[11px] cursor-pointer transition-colors shadow-lg"
          title={muted ? 'Nyalakan efek suara retro' : 'Matikan efek suara retro'}
          aria-pressed={muted}
        >
          {muted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </header>

      {/* Main Comic-Ink Amiga 1084S Interactive Scene */}
      <main
        className={`cl-scene-wrap relative z-10 flex flex-col items-center justify-center ${
          launching ? 'is-launching' : ''
        } ${isMobileViewport ? 'pt-14 pb-10 px-2.5 min-h-[100dvh]' : ''}`}
      >
        <svg
          id="sceneSvg"
          viewBox={isMobileViewport ? '468 48 664 620' : '0 0 1600 900'}
          preserveAspectRatio={isMobileViewport ? 'xMidYMid meet' : 'xMidYMid slice'}
          className={isMobileViewport ? 'w-full max-w-[520px] h-auto block' : 'w-full h-full block'}
          role="img"
          aria-label="Meja kerja retro Amiga 1084S dengan pilihan program Portfolio dan News & Notes"
        >
          <defs>
            {/* Pola Cross-Hatching Tinta Komik untuk Bayangan & Tekstur */}
            <pattern
              id="hatchDark"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="7"
                stroke="#0d0907"
                strokeWidth="1.6"
                strokeOpacity="0.52"
              />
            </pattern>
            <pattern
              id="hatchCross"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#0d0907"
                strokeWidth="1.4"
                strokeOpacity="0.45"
              />
              <line
                x1="0"
                y1="0"
                x2="8"
                y2="0"
                stroke="#0d0907"
                strokeWidth="1.4"
                strokeOpacity="0.35"
              />
            </pattern>
            <pattern
              id="hatchWarm"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-32)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="9"
                stroke="#241409"
                strokeWidth="1.1"
                strokeOpacity="0.26"
              />
            </pattern>

            {/* Pola Scanline Layar CRT */}
            <pattern id="crtScanlines" width="4" height="4" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="4" height="2" fill="#050a12" fillOpacity="0.22" />
            </pattern>

            {/* Gradien Cahaya Lampu Hangat Amber di Belakang Monitor */}
            <radialGradient id="amberBacklight" cx="50%" cy="46%" r="44%">
              <stop offset="0%" stopColor="#f59e42" stopOpacity="0.88" />
              <stop offset="35%" stopColor="#c96d24" stopOpacity="0.52" />
              <stop offset="68%" stopColor="#5c2c12" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0f0b09" stopOpacity="0" />
            </radialGradient>

            {/* Gradien Pantulan Cahaya Layar CRT di Permukaan Meja */}
            <radialGradient id="crtDeskBounce" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#75b8c8" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#e39444" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#1a0f08" stopOpacity="0" />
            </radialGradient>

            {/* Gradien Langit Malam Jendela Kiri (Cool Blue-Grey) */}
            <linearGradient id="coolWindowSky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0d1824" />
              <stop offset="55%" stopColor="#192c40" />
              <stop offset="100%" stopColor="#29435c" />
            </linearGradient>

            {/* Gradien Kayu Kenari Gelap Meja */}
            <linearGradient id="walnutDeskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#24140b" />
              <stop offset="28%" stopColor="#3d2213" />
              <stop offset="100%" stopColor="#170c06" />
            </linearGradient>

            {/* Filter Blur Lembut untuk Jendela Malam Out-of-Focus */}
            <filter id="windowSoftBlur" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="3.2" />
            </filter>

            {/* Clip Path Kaca Monitor CRT 1084S */}
            <clipPath id="crt1084ScreenClip">
              <path d="M 556,158 Q 800,151 1044,158 Q 1052,330 1044,502 Q 800,509 556,502 Q 548,330 556,158 Z" />
            </clipPath>
          </defs>

          {/* ========================================================= */}
          {/* 1. DINDING KAMAR GELAP & WARM AMBER BACKLIGHT             */}
          {/* ========================================================= */}
          <g id="roomWall">
            <rect x="0" y="0" width="1600" height="635" fill="#17120e" />
            <rect x="0" y="0" width="1600" height="635" fill="url(#hatchDark)" />

            <g
              id="warmBacklightLayer"
              className={`cl-warm-backlight ${isCrtOn ? '' : 'is-dimmed'}`}
            >
              <ellipse cx="800" cy="365" rx="680" ry="390" fill="url(#amberBacklight)" />
              <ellipse cx="800" cy="380" rx="440" ry="250" fill="url(#amberBacklight)" />
            </g>

            <rect x="0" y="0" width="1600" height="635" fill="url(#hatchWarm)" />
          </g>

          {/* ========================================================= */}
          {/* 2. JENDELA MALAM BIRU-ABU DI SISI KIRI (COOL CONTRAST)    */}
          {/* ========================================================= */}
          <g id="leftNightWindow" transform="translate(-15, 25)">
            <rect
              x="0"
              y="0"
              width="380"
              height="510"
              fill="#2a4663"
              fillOpacity="0.16"
              filter="url(#windowSoftBlur)"
            />
            <g filter="url(#windowSoftBlur)">
              <rect
                x="0"
                y="0"
                width="315"
                height="445"
                fill="#1b2633"
                stroke="#0d0a08"
                strokeWidth="6"
              />
              <rect
                x="18"
                y="18"
                width="275"
                height="405"
                fill="url(#coolWindowSky)"
                stroke="#0d0a08"
                strokeWidth="4"
              />
              <path
                d="M 35,420 Q 75,310 135,235 Q 175,185 245,145"
                fill="none"
                stroke="#0f1b29"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 110,275 Q 165,265 215,295"
                fill="none"
                stroke="#0f1b29"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <circle cx="228" cy="115" r="22" fill="#8fb3d4" fillOpacity="0.22" />
              <rect x="145" y="18" width="16" height="405" fill="#2c3b4d" />
              <rect x="18" y="235" width="275" height="16" fill="#2c3b4d" />
              <rect
                x="0"
                y="438"
                width="335"
                height="24"
                fill="#3a4a5c"
                stroke="#0d0a08"
                strokeWidth="4"
              />
            </g>
          </g>

          {/* ========================================================= */}
          {/* 3. RAK BUKU KAYU GELAP TERINTEGRASI DI DINDING KANAN      */}
          {/* ========================================================= */}
          <g id="dimBookshelf" transform="translate(1155, 65)">
            <rect
              x="0"
              y="0"
              width="465"
              height="570"
              fill="#24150c"
              stroke="#0d0907"
              strokeWidth="5"
            />
            <rect
              x="18"
              y="18"
              width="430"
              height="545"
              fill="#140b06"
              stroke="#0d0907"
              strokeWidth="4"
            />
            <rect x="18" y="18" width="430" height="545" fill="url(#hatchCross)" />

            <rect
              x="18"
              y="205"
              width="430"
              height="18"
              fill="#382112"
              stroke="#0d0907"
              strokeWidth="4"
            />
            <rect
              x="18"
              y="405"
              width="430"
              height="18"
              fill="#382112"
              stroke="#0d0907"
              strokeWidth="4"
            />

            {/* Buku-Buku Vintage Interaktif Rak Atas */}
            <g id="shelfBooksTop">
              <g
                className={`cl-book-item ${shiftedBooks['t1'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t1')}
              >
                <rect x="34" y="55" width="28" height="150" fill="#5e291e" stroke="#0d0907" strokeWidth="3.5" />
                <line x1="34" y1="78" x2="62" y2="78" stroke="#8c6945" strokeWidth="2.5" />
                <line x1="34" y1="182" x2="62" y2="182" stroke="#8c6945" strokeWidth="2.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t2'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t2')}
              >
                <rect x="62" y="68" width="34" height="137" fill="#785627" stroke="#0d0907" strokeWidth="3.5" />
                <rect x="69" y="88" width="20" height="38" fill="#9e8763" stroke="#0d0907" strokeWidth="2" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t3'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t3')}
              >
                <rect x="96" y="48" width="25" height="157" fill="#233b36" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t4'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t4')}
              >
                <rect x="121" y="72" width="32" height="133" fill="#4a3d2f" stroke="#0d0907" strokeWidth="3.5" />
                <rect x="121" y="72" width="32" height="133" fill="url(#hatchDark)" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t5'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t5')}
              >
                <rect x="153" y="58" width="28" height="147" fill="#1e2d3b" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t6'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t6')}
                transform="rotate(-6 196 205)"
              >
                <rect x="186" y="62" width="26" height="143" fill="#693522" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t7'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t7')}
              >
                <rect x="236" y="179" width="122" height="26" fill="#6e6049" stroke="#0d0907" strokeWidth="3.5" />
                <rect x="244" y="155" width="108" height="24" fill="#2b423b" stroke="#0d0907" strokeWidth="3.5" />
                <rect x="252" y="133" width="94" height="22" fill="#5c281c" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t8'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t8')}
              >
                <rect x="370" y="56" width="30" height="149" fill="#735326" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['t9'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('t9')}
              >
                <rect x="400" y="64" width="34" height="141" fill="#2d3828" stroke="#0d0907" strokeWidth="3.5" />
              </g>
            </g>

            {/* Buku-Buku Vintage Interaktif Rak Bawah */}
            <g id="shelfBooksBottom">
              <g
                className={`cl-book-item ${shiftedBooks['b1'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b1')}
              >
                <rect x="36" y="255" width="32" height="150" fill="#21313b" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b2'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b2')}
              >
                <rect x="68" y="268" width="26" height="137" fill="#633121" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b3'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b3')}
              >
                <rect x="94" y="248" width="36" height="157" fill="#786950" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b4'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b4')}
              >
                <rect x="130" y="272" width="28" height="133" fill="#32422c" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b5'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b5')}
              >
                <rect x="176" y="379" width="124" height="26" fill="#59281c" stroke="#0d0907" strokeWidth="3.5" />
                <rect x="186" y="355" width="110" height="24" fill="#785826" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b6'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b6')}
              >
                <rect x="316" y="260" width="30" height="145" fill="#243d36" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b7'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b7')}
              >
                <rect x="346" y="268" width="34" height="137" fill="#4a3827" stroke="#0d0907" strokeWidth="3.5" />
              </g>
              <g
                className={`cl-book-item ${shiftedBooks['b8'] ? 'is-shifted' : ''}`}
                onClick={() => toggleBook('b8')}
              >
                <rect x="380" y="252" width="28" height="153" fill="#6b3c1f" stroke="#0d0907" strokeWidth="3.5" />
              </g>
            </g>

            {/* Bayangan Gradasi Hangat Menyelimuti Rak Buku */}
            <rect x="0" y="0" width="465" height="570" fill="#0d0805" fillOpacity="0.36" pointerEvents="none" />
          </g>

          {/* ========================================================= */}
          {/* 4. PERMUKAAN MEJA KAYU KENARI GELAP (FOREGROUND)          */}
          {/* ========================================================= */}
          <g id="walnutDesk">
            <polygon
              points="0,625 1600,625 1600,900 0,900"
              fill="url(#walnutDeskGrad)"
              stroke="#0d0907"
              strokeWidth="5"
            />
            <line x1="0" y1="670" x2="1600" y2="670" stroke="#0d0907" strokeWidth="2" strokeOpacity="0.45" />
            <line x1="0" y1="735" x2="1600" y2="735" stroke="#0d0907" strokeWidth="2" strokeOpacity="0.35" />
            <line x1="0" y1="815" x2="1600" y2="815" stroke="#0d0907" strokeWidth="2.5" strokeOpacity="0.4" />
            <rect x="0" y="625" width="1600" height="275" fill="url(#hatchDark)" opacity="0.45" />

            {/* Pantulan Cahaya Monitor di Permukaan Meja */}
            <ellipse
              cx="800"
              cy="665"
              rx="540"
              ry="95"
              fill="url(#crtDeskBounce)"
              opacity={isCrtOn ? 1 : 0.18}
            />

            {/* Bayangan Tinta di Bawah Monitor, Keyboard & Mousepad */}
            <polygon points="480,625 1120,625 1165,675 435,675" fill="#080503" fillOpacity="0.65" />
            <polygon points="345,860 1255,860 1280,888 320,888" fill="#080503" fillOpacity="0.72" />
            <polygon points="1275,838 1585,838 1595,860 1265,860" fill="#080503" fillOpacity="0.65" />
          </g>

          {/* ========================================================= */}
          {/* 5. KABEL MONITOR, KEYBOARD & MOUSE DI BELAKANG            */}
          {/* ========================================================= */}
          <g id="hardwareCables" fill="none" stroke="#0d0907" strokeLinecap="round">
            <path d="M 1070,610 Q 1115,635 1135,665" strokeWidth="6" />
            <path d="M 1185,720 Q 1245,705 1230,655" strokeWidth="5" />
            <path
              ref={mouseWireRef}
              id="mouseWire"
              d="M 1425,755 C 1385,705 1305,695 1215,725"
              strokeWidth="4.5"
            />
          </g>

          {/* ========================================================= */}
          {/* 6. MONITOR TABUNG RETRO (COMMODORE 1084S STYLE - FRONT)   */}
          {/* ========================================================= */}
          <g id="amigaMonitor1084S">
            {/* Kaki / Leher Dudukan Putar Monitor */}
            <polygon
              points="518,592 1082,592 1062,642 538,642"
              fill="#786e5c"
              stroke="#0d0907"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <polygon points="518,592 1082,592 1062,642 538,642" fill="url(#hatchDark)" />
            <rect
              x="538"
              y="636"
              width="524"
              height="12"
              rx="3"
              fill="#5e5546"
              stroke="#0d0907"
              strokeWidth="4"
            />

            {/* Bayangan Atas Bodi Monitor */}
            <polygon
              points="498,64 1102,64 1092,76 508,76"
              fill="#d9ceb8"
              stroke="#0d0907"
              strokeWidth="4"
            />

            {/* Bodi Utama Bezel Depan Monitor (Beige / Warm Grey Retro) */}
            <rect
              x="492"
              y="74"
              width="616"
              height="522"
              rx="8"
              fill="#cfc3ab"
              stroke="#0d0907"
              strokeWidth="5.5"
            />
            <rect x="492" y="74" width="22" height="522" fill="url(#hatchDark)" opacity="0.45" />
            <rect x="492" y="576" width="616" height="20" fill="url(#hatchDark)" opacity="0.4" />

            {/* Bingkai Cekung Dalam Sekitar Tabung Kaca */}
            <rect
              x="528"
              y="114"
              width="544"
              height="414"
              rx="10"
              fill="#8f8470"
              stroke="#0d0907"
              strokeWidth="4.5"
            />
            <rect x="528" y="114" width="544" height="414" rx="10" fill="url(#hatchWarm)" />
            <line x1="528" y1="114" x2="554" y2="156" stroke="#0d0907" strokeWidth="3.5" />
            <line x1="1072" y1="114" x2="1046" y2="156" stroke="#0d0907" strokeWidth="3.5" />
            <line x1="528" y1="528" x2="554" y2="504" stroke="#0d0907" strokeWidth="3.5" />
            <line x1="1072" y1="528" x2="1046" y2="504" stroke="#0d0907" strokeWidth="3.5" />

            {/* ======================================================= */}
            {/* KACA LAYAR CRT & INTERAKTIF DUAL-PROGRAM LAUNCHER       */}
            {/* ======================================================= */}
            <g id="crtDisplayTube">
              {/* Kaca Gelap Dasar saat Monitor Mati */}
              <path
                d="M 556,158 Q 800,151 1044,158 Q 1052,330 1044,502 Q 800,509 556,502 Q 548,330 556,158 Z"
                fill="#0b1017"
                stroke="#0d0907"
                strokeWidth="5"
              />

              {/* Pesan Halus saat Komputer Mati (Klik layar atau tombol power untuk menyalakan) */}
              {powerState === 'off' && (
                <g
                  className="cl-interactive-btn"
                  onClick={powerOnComputer}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      powerOnComputer();
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label="Nyalakan Komputer Retro"
                >
                  {/* Area klik penuh kaca CRT */}
                  <rect x="556" y="158" width="488" height="344" fill="transparent" />
                  <g transform="translate(800, 296)">
                    <circle
                      cx="0"
                      cy="0"
                      r="22"
                      fill="#141c26"
                      stroke="#d99a4a"
                      strokeOpacity="0.65"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M -6.5,-5.5 A 9,9 0 1,0 6.5,-5.5"
                      fill="none"
                      stroke="#f5c678"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <line
                      x1="0"
                      y1="-11"
                      x2="0"
                      y2="-2"
                      stroke="#f5c678"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </g>
                  <text
                    x="800"
                    y="344"
                    textAnchor="middle"
                    fill="#9aa8b8"
                    fontSize="13.5"
                    fontWeight="700"
                    letterSpacing="2.4"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    KOMPUTER MATI
                  </text>
                  <text
                    x="800"
                    y="366"
                    textAnchor="middle"
                    fill="#c8a878"
                    fontSize="10.5"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    Tekan tombol Power di kanan bawah atau klik layar untuk menyalakan
                  </text>
                </g>
              )}

              {/* Konten Layar Aktif (BIOS POST + Retro 95 Splash saat Booting -> Workbench Dual-Program saat Ready) */}
              <g
                id="crtScreenContent"
                clipPath="url(#crt1084ScreenClip)"
                className={`cl-crt-screen-group ${
                  powerState === 'off'
                    ? 'is-off'
                    : powerState === 'booting'
                    ? 'is-booting'
                    : 'is-on'
                }`}
              >
                {powerState === 'booting' ? (
                  <foreignObject x="552" y="154" width="496" height="350">
                    <div
                      onClick={finishBoot}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          finishBoot();
                        }
                      }}
                      className="w-full h-full relative cursor-pointer select-none overflow-hidden bg-black text-[#c0c0c0] font-retro-mono"
                    >
                      {bootPhase === 'bios' ? (
                        <div className="w-full h-full p-4 relative flex flex-col justify-between bg-black">
                          <div className="absolute top-3.5 right-4 border-2 border-[#3a7bd5] text-[#3a7bd5] px-2 py-0.5 text-[9px] font-bold text-center leading-tight">
                            ENERGY
                            <br />
                            STAR
                          </div>

                          <div className="text-[10.5px] leading-[1.58] whitespace-pre-wrap pr-16">
                            {bootLines.slice(0, bootShownLines).map((line, i) =>
                              line === '@MEM' ? (
                                <div key={i}>
                                  Memory Test : {String(bootMemKb).padStart(5, ' ')}K{' '}
                                  {bootMemKb >= 16384 ? 'OK' : ''}
                                </div>
                              ) : (
                                <div key={i}>{line || '\u00A0'}</div>
                              )
                            )}
                            <span className="cl-boot-cursor" />
                          </div>

                          <div className="text-center text-[9px] text-[#7c848c]">
                            Klik layar atau tekan tombol apa saja untuk lewati
                          </div>
                        </div>
                      ) : (
                        <div className="cl-crt-splash">
                          <div className="cl-crt-splash-flag">
                            <span className="bg-[#ff3b30]" />
                            <span className="bg-[#34c759]" />
                            <span className="bg-[#0a84ff]" />
                            <span className="bg-[#ffd60a]" />
                          </div>
                          <div className="font-sans font-black text-[34px] tracking-tight leading-none text-white">
                            Retro <sup className="text-[15px] text-[#ffff00]">95</sup>
                          </div>
                          <div className="text-[10px] tracking-[0.26em] uppercase text-[#9ec5ff]">
                            {profile.name} Edition
                          </div>
                          <div className="text-[9px] text-[#9ec5ff]/75 mt-2">
                            Klik layar atau tekan tombol apa saja untuk lewati
                          </div>
                          <div className="cl-crt-splash-bar" />
                        </div>
                      )}
                    </div>
                  </foreignObject>
                ) : (
                  <>
                    {/* ===================================================== */}
                    {/* CLASSIC WINDOWS 95 / 98 JADUL DESKTOP (ICON-ONLY)     */}
                    {/* ===================================================== */}
                    <foreignObject x="552" y="154" width="496" height="350">
                      <div
                        className="cl-win95-desktop cl-crt-bg-flicker select-none"
                        onClick={() => {
                          if (startMenuOpen) setStartMenuOpen(false);
                        }}
                      >
                        {/* Vintage Windows 95 OEM Wallpaper Watermark (Flying Window Pixels) */}
                        <div
                          className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden pb-6"
                          aria-hidden="true"
                        >
                          <svg
                            width="260"
                            height="160"
                            viewBox="0 0 130 80"
                            shapeRendering="crispEdges"
                            className="opacity-[0.22]"
                          >
                            {/* Pixel trail blocks behind classic Windows 95 flying flag */}
                            <rect x="8" y="34" width="4" height="4" fill="#003d3d" />
                            <rect x="16" y="28" width="5" height="5" fill="#003d3d" />
                            <rect x="14" y="42" width="5" height="5" fill="#003d3d" />
                            <rect x="24" y="22" width="6" height="6" fill="#ff3b30" />
                            <rect x="22" y="34" width="6" height="6" fill="#003d3d" />
                            <rect x="26" y="46" width="6" height="6" fill="#0a84ff" />
                            <rect x="34" y="18" width="8" height="8" fill="#ff3b30" />
                            <rect x="34" y="30" width="7" height="7" fill="#003d3d" />
                            <rect x="34" y="42" width="8" height="8" fill="#0a84ff" />
                            {/* Classic 4-Pane Tilted Pixel Flag */}
                            <rect x="46" y="14" width="22" height="20" fill="#002b2b" />
                            <rect x="48" y="16" width="18" height="16" fill="#ff3b30" />
                            <rect x="70" y="18" width="22" height="20" fill="#002b2b" />
                            <rect x="72" y="20" width="18" height="16" fill="#34c759" />
                            <rect x="46" y="36" width="22" height="20" fill="#002b2b" />
                            <rect x="48" y="38" width="18" height="16" fill="#0a84ff" />
                            <rect x="70" y="40" width="22" height="20" fill="#002b2b" />
                            <rect x="72" y="42" width="18" height="16" fill="#ffd60a" />
                            {/* Subtle Retro 95 Pixel Stamp */}
                            <text
                              x="65"
                              y="74"
                              textAnchor="middle"
                              fill="#002f2f"
                              fontSize="11"
                              fontWeight="900"
                              letterSpacing="2"
                              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                            >
                              RETRO 95
                            </text>
                          </svg>
                        </div>

                        {/* Desktop Icon Field */}
                        <div className="relative flex-1 w-full h-full">
                          {/* Corner Decorative Classic System Icon: My Computer */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playClick();
                            }}
                            className="cl-win95-icon-btn absolute top-3 left-3 opacity-90"
                            title="My Computer"
                          >
                            <span className="cl-win95-icon-graphic">
                              <Win95ComputerIcon size={28} />
                            </span>
                            <span className="cl-win95-icon-label !text-[9.5px]">My Computer</span>
                          </button>

                          {/* Corner Decorative Classic System Icon: Recycle Bin */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playClick();
                            }}
                            className="cl-win95-icon-btn absolute bottom-2 right-3 opacity-90"
                            title="Recycle Bin"
                          >
                            <span className="cl-win95-icon-graphic">
                              <Win95RecycleIcon size={28} />
                            </span>
                            <span className="cl-win95-icon-label !text-[9.5px]">Recycle Bin</span>
                          </button>

                          {/* Main Center Area: Launching Win95 Dialog OR Pure Icon Shortcuts */}
                          {launching ? (
                            <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
                              <div className="cl-win95-window w-[290px]">
                                <div className="bg-[#000080] text-white px-2 py-1 text-[10px] font-bold flex items-center justify-between">
                                  <span>
                                    {launching === 'portfolio' ? 'Portfolio' : 'News & Notes'}
                                  </span>
                                  <span className="w-3.5 h-3.5 cl-win95-btn flex items-center justify-center text-[8px] font-black leading-none">
                                    ✕
                                  </span>
                                </div>
                                <div className="p-3.5 space-y-3">
                                  <div className="flex items-center gap-3">
                                    {launching === 'portfolio' ? (
                                      <Win95PortfolioIcon size={32} />
                                    ) : (
                                      <Win95NewsIcon size={32} />
                                    )}
                                    <span className="text-[11px] font-bold text-black">
                                      Opening {launching === 'portfolio' ? 'Portfolio' : 'News & Notes'}...
                                    </span>
                                  </div>
                                  <div className="cl-win95-inset h-4 p-[2px]">
                                    <div className="cl-win95-progress-fill" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center gap-12 pb-3">
                              {/* ICON 1: PORTFOLIO */}
                              <button
                                type="button"
                                onMouseEnter={() => highlightProgram('portfolio')}
                                onFocus={() => highlightProgram('portfolio')}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  launchProgram('portfolio');
                                }}
                                className={`cl-win95-icon-btn ${
                                  selected === 'portfolio' ? 'is-selected' : ''
                                }`}
                                aria-label="Buka Portfolio"
                              >
                                <span className="cl-win95-icon-graphic">
                                  <Win95PortfolioIcon size={54} />
                                </span>
                                <span className="cl-win95-icon-label">Portfolio</span>
                              </button>

                              {/* ICON 2: NEWS & NOTES */}
                              <button
                                type="button"
                                onMouseEnter={() => highlightProgram('news')}
                                onFocus={() => highlightProgram('news')}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  launchProgram('news');
                                }}
                                className={`cl-win95-icon-btn ${
                                  selected === 'news' ? 'is-selected' : ''
                                }`}
                                aria-label="Buka News & Notes"
                              >
                                <span className="cl-win95-icon-graphic">
                                  <Win95NewsIcon size={54} />
                                </span>
                                <span className="cl-win95-icon-label">News &amp; Notes</span>
                              </button>
                            </div>
                          )}

                          {/* Classic Windows 95 Start Menu Popup */}
                          {startMenuOpen && !launching && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="cl-win95-window absolute bottom-0 left-1 w-[170px] flex z-30"
                            >
                              <div className="w-6 bg-gradient-to-t from-[#000080] to-[#1050b8] flex items-end justify-center pb-2 shrink-0">
                                <span
                                  className="text-white font-black text-[10px] tracking-wider"
                                  style={{
                                    writingMode: 'vertical-rl',
                                    transform: 'rotate(180deg)',
                                  }}
                                >
                                  Retro <span className="text-[#ffff00]">95</span>
                                </span>
                              </div>
                              <div className="flex-1 py-1">
                                <button
                                  type="button"
                                  onClick={() => launchProgram('portfolio')}
                                  className="cl-win95-menu-item"
                                >
                                  <Win95PortfolioIcon size={18} />
                                  <span>Portfolio</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => launchProgram('news')}
                                  className="cl-win95-menu-item"
                                >
                                  <Win95NewsIcon size={18} />
                                  <span>News &amp; Notes</span>
                                </button>
                                <div className="my-1 mx-1.5 border-t border-[#808080] border-b border-b-white" />
                                <button
                                  type="button"
                                  onClick={powerOffComputer}
                                  className="cl-win95-menu-item"
                                >
                                  <Power className="w-3.5 h-3.5 text-[#800000]" />
                                  <span>Shut Down...</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Classic Windows 95 Beveled Bottom Taskbar */}
                        <div className="cl-win95-taskbar" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                playClick();
                                setStartMenuOpen((prev) => !prev);
                              }}
                              className={`cl-win95-btn px-2 h-[22px] flex items-center gap-1.5 text-[11px] font-black ${
                                startMenuOpen ? 'is-pressed' : ''
                              }`}
                            >
                              <Win95FlagIcon size={13} />
                              <span>Start</span>
                            </button>

                            <span className="h-[18px] w-[2px] border-l border-[#808080] border-r border-white" />

                            {launching && (
                              <div className="cl-win95-btn is-pressed px-2 h-[21px] flex items-center gap-1 text-[10px] font-bold">
                                <span>
                                  {launching === 'portfolio' ? 'Portfolio' : 'News & Notes'}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Classic Sunken System Tray */}
                          <div className="cl-win95-tray">
                            <button
                              type="button"
                              onClick={toggleMute}
                              className="cursor-pointer flex items-center"
                              title={muted ? 'Sound Off' : 'Sound On'}
                            >
                              {muted ? (
                                <VolumeX className="w-3 h-3 text-[#800000]" />
                              ) : (
                                <Volume2 className="w-3 h-3 text-[#000080]" />
                              )}
                            </button>
                            <span className="font-retro-mono text-[10px]">{clock || '12:00'}</span>
                          </div>
                        </div>
                      </div>
                    </foreignObject>

                    {/* KURSOR PANAH PIKSEL PUTIH-HITAM KLASIK WINDOWS 95 */}
                    <g
                      ref={crtPixelCursorRef}
                      id="crtPixelCursor"
                      transform="translate(920, 290)"
                      pointerEvents="none"
                    >
                      <polygon
                        points="0,0 0,20 5,15 9,23 12,21 8,13 15,13"
                        fill="#ffffff"
                        stroke="#000000"
                        strokeWidth="1.6"
                        strokeLinejoin="miter"
                      />
                    </g>
                  </>
                )}

                {/* Efek Scanline CRT */}
                <rect
                  x="545"
                  y="146"
                  width="510"
                  height="368"
                  fill="url(#crtScanlines)"
                  className="cl-crt-scan-anim"
                  pointerEvents="none"
                />
              </g>

              {/* Kilau Lengkung Kaca Tabung CRT */}
              <path
                d="M 566,170 Q 680,164 785,170 Q 675,204 570,295 Z"
                fill="#ffffff"
                fillOpacity="0.065"
                pointerEvents="none"
              />
            </g>

            {/* ======================================================= */}
            {/* PANEL BAWAH MONITOR 1084S: LENCANA PELANGI, PINTU FLIP, */}
            {/* LAMPU LED HIJAU & TOMBOL POWER FISIK INTERAKTIF          */}
            {/* ======================================================= */}
            <g transform="translate(534, 548)">
              <rect
                x="0"
                y="0"
                width="26"
                height="24"
                rx="2"
                fill="#8f8470"
                stroke="#0d0907"
                strokeWidth="2.5"
              />
              <rect x="4" y="4" width="4.5" height="16" fill="#d93829" />
              <rect x="8.5" y="4" width="4.5" height="16" fill="#e69d24" />
              <rect x="13" y="4" width="4.5" height="16" fill="#46a35e" />
              <rect x="17.5" y="4" width="4.5" height="16" fill="#326ca8" />
              <text
                x="35"
                y="11"
                fill="#352e25"
                fontSize="11"
                fontWeight="900"
                letterSpacing="0.4"
                style={{ fontFamily: 'Host Grotesk, Plus Jakarta Sans, sans-serif' }}
              >
                ASBRNN 1084S
              </text>
              <text
                x="35"
                y="21"
                fill="#5e5445"
                fontSize="7.5"
                fontWeight="700"
                letterSpacing="1"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                DUAL-PROGRAM DESK
              </text>
            </g>

            {/* Pintu Flip-Down Control Panel di Kanan Bawah */}
            <rect
              x="742"
              y="542"
              width="328"
              height="44"
              rx="3"
              fill="#c2b59b"
              stroke="#0d0907"
              strokeWidth="3.5"
            />
            <line x1="742" y1="542" x2="1070" y2="542" stroke="#0d0907" strokeWidth="4" />

            {/* Indikator Lampu LED Hijau / Amber Busy */}
            <rect
              id="crtPowerLed"
              x="1026"
              y="548"
              width="18"
              height="6"
              rx="1"
              fill={
                powerState === 'off'
                  ? '#3b342b'
                  : powerState === 'booting' || launching
                  ? '#f59e0b'
                  : '#8ef56e'
              }
              stroke="#0d0907"
              strokeWidth="2"
              className={powerState === 'booting' || launching ? 'cl-led-busy' : ''}
            />

            {/* TOMBOL POWER FISIK MONITOR (KLIK UNTUK ON/OFF CRT) */}
            <g
              id="crtPowerBtn"
              role="button"
              tabIndex={0}
              aria-label={isCrtOn ? 'Matikan komputer' : 'Nyalakan komputer'}
              className={`cl-interactive-btn ${powerState === 'off' ? 'cl-power-btn-cue' : ''}`}
              onClick={toggleCrtPower}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCrtPower();
                }
              }}
              transform="translate(1018, 560)"
            >
              <title>{isCrtOn ? 'Matikan komputer' : 'Nyalakan komputer'}</title>
              <rect
                x="0"
                y="0"
                width="34"
                height="22"
                rx="2"
                fill={powerState === 'off' ? '#c8b898' : '#b5a88e'}
                stroke={powerState === 'off' ? '#d99a4a' : '#0d0907'}
                strokeWidth="3"
              />
              <circle
                cx="17"
                cy="11"
                r="5"
                fill="none"
                stroke={powerState === 'off' ? '#8c3b14' : '#3b342b'}
                strokeWidth="2"
              />
              <line
                x1="17"
                y1="5"
                x2="17"
                y2="10"
                stroke={powerState === 'off' ? '#8c3b14' : '#3b342b'}
                strokeWidth="2"
              />
            </g>
          </g>

          {/* ========================================================= */}
          {/* 7. UNIT KOMPUTER / KEYBOARD WEDGE AMIGA 500/1200 (FRONT)  */}
          {/* ========================================================= */}
          <g id="amigaKeyboardUnit" transform="translate(340, 646)">
            <polygon
              points="48,0 872,0 916,188 4,188"
              fill="#d6cab2"
              stroke="#0d0907"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <polygon
              points="4,188 916,188 912,216 8,216"
              fill="#9e927b"
              stroke="#0d0907"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <polygon points="4,188 916,188 912,216 8,216" fill="url(#hatchDark)" />

            {/* Kisi-Kisi Ventilasi Atas khas Amiga 500/1200 */}
            <g stroke="#29231c" strokeWidth="2.2">
              <line x1="66" y1="12" x2="854" y2="12" />
              <line x1="64" y1="18" x2="856" y2="18" />
              <line x1="62" y1="24" x2="858" y2="24" />
              <line x1="60" y1="30" x2="860" y2="30" />
              <line x1="58" y1="36" x2="862" y2="36" />
            </g>

            {/* Garis Aksentuasi Timbul & LED Power / Drive */}
            <line
              x1="735"
              y1="46"
              x2="855"
              y2="46"
              stroke="#7d725e"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <rect
              x="782"
              y="54"
              width="16"
              height="4.5"
              fill={isCrtOn ? '#7ce868' : '#3b342b'}
              stroke="#0d0907"
              strokeWidth="1.5"
            />
            <rect
              x="806"
              y="54"
              width="16"
              height="4.5"
              fill={
                powerState === 'off'
                  ? '#3b342b'
                  : powerState === 'booting' || launching
                  ? '#fbbf24'
                  : '#e69d24'
              }
              stroke="#0d0907"
              strokeWidth="1.5"
              className={powerState === 'booting' || launching ? 'cl-led-busy' : ''}
            />

            {/* Cekungan Area Keycaps Utama, Panah & Numpad */}
            <polygon
              points="36,64 622,64 636,174 22,174"
              fill="#3b342b"
              stroke="#0d0907"
              strokeWidth="3.5"
            />
            <polygon
              points="642,126 726,126 732,174 646,174"
              fill="#3b342b"
              stroke="#0d0907"
              strokeWidth="3.5"
            />
            <polygon
              points="738,64 878,64 896,174 748,174"
              fill="#3b342b"
              stroke="#0d0907"
              strokeWidth="3.5"
            />

            {/* Tombol Mekanikal Sculpted Interaktif dengan Huruf, Angka & Simbol */}
            <g id="sculptedKeycapsLayer">
              {sculptedKeys.map((k, idx) => {
                const centerX = (k.x0 + k.x1) / 2;
                const centerY = k.y0 + 7.6;
                const isArrow = k.id.startsWith('a-');
                const fontSize = isArrow
                  ? 7.8
                  : k.label.length >= 4
                  ? 6.6
                  : k.label.length > 1
                  ? 7.1
                  : 9.2;

                return (
                  <g
                    key={k.id}
                    ref={(el) => {
                      keyGroupRefs.current[idx] = el;
                    }}
                    className="cl-kb-key"
                    onMouseDown={() => handleKeycapPress(idx, k)}
                  >
                    <polygon
                      points={`${k.x0},${k.y0 + 3} ${k.x1},${k.y0 + 3} ${k.x1 + 1.5},${k.y1 + 2} ${k.x0 - 1.5},${k.y1 + 2}`}
                      fill="#7d725e"
                      stroke="#0d0907"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${k.x0 + 1.5},${k.y0} ${k.x1 - 1.5},${k.y0} ${k.x1},${k.y1 - 2} ${k.x0},${k.y1 - 2}`}
                      fill={k.isModifier ? '#b5a88e' : '#e3d8c1'}
                      stroke="#0d0907"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    {k.label && (
                      <text
                        x={centerX}
                        y={centerY}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={k.isModifier ? '#241d15' : '#1a140e'}
                        fontSize={fontSize}
                        fontWeight="800"
                        letterSpacing={k.label.length > 1 ? '0.25' : '0'}
                        pointerEvents="none"
                        style={{ fontFamily: 'IBM Plex Mono, JetBrains Mono, monospace' }}
                      >
                        {k.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </g>

          {/* ========================================================= */}
          {/* 8. MOUSE RETRO DUA TOMBOL & MOUSEPAD GELAP DI KANAN       */}
          {/* ========================================================= */}
          <g id="rightMouseArea" transform="translate(1268, 725)">
            <polygon
              points="22,0 322,0 345,118 0,118"
              fill="#1c1917"
              stroke="#0d0907"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <polygon
              points="0,118 345,118 345,127 0,127"
              fill="#0d0b0a"
              stroke="#0d0907"
              strokeWidth="4"
            />
            <polygon points="22,0 322,0 345,118 0,118" fill="url(#hatchDark)" opacity="0.6" />

            <g ref={retroTankMouseRef} id="retroTankMouse" transform="translate(115, 22)">
              <polygon points="6,66 134,66 144,82 -4,82" fill="#080605" fillOpacity="0.7" />
              <polygon
                points="0,48 140,48 144,74 -4,74"
                fill="#9c9079"
                stroke="#0d0907"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <polygon points="0,48 140,48 144,74 -4,74" fill="url(#hatchDark)" />
              <polygon
                points="16,4 124,4 140,48 0,48"
                fill="#d9ceb8"
                stroke="#0d0907"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <polygon
                points="8,24 68,24 68,48 0,48"
                fill="#cfc3ab"
                stroke="#0d0907"
                strokeWidth="3.5"
              />
              <polygon
                points="72,24 132,24 140,48 72,48"
                fill="#cfc3ab"
                stroke="#0d0907"
                strokeWidth="3.5"
              />
            </g>
          </g>

          {/* ========================================================= */}
          {/* 9. PARTIKEL DEBU HALUS MELAYANG DI CAHAYA AMBER           */}
          {/* ========================================================= */}
          <g fill="#f7c588" pointerEvents="none">
            <circle className="cl-dust-mote" cx="440" cy="180" r="1.8" style={{ animationDelay: '0s' }} />
            <circle className="cl-dust-mote" cx="1125" cy="165" r="2.1" style={{ animationDelay: '1.8s' }} />
            <circle className="cl-dust-mote" cx="370" cy="430" r="1.6" style={{ animationDelay: '3.1s' }} />
            <circle className="cl-dust-mote" cx="1190" cy="410" r="1.9" style={{ animationDelay: '2.2s' }} />
          </g>
        </svg>
      </main>

      {/* Subtle Bottom Footer Hint */}
      <footer className="fixed bottom-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-6 pb-2.5 pt-1 flex items-center justify-between text-[10px] sm:text-[11px] font-retro-mono text-[#d4bfa3]/75 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="hidden sm:inline">Shortcut Admin: Ctrl + Shift + A</span>
        <span>Dual-App Retro OS</span>
      </footer>
    </div>
  );
};

export default ComputerLauncher;
