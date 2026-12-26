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

// Interpolate warm-left (lamp) -> neutral-mid -> cool-right (window) 3D plastic shading
type RgbTuple = [number, number, number];
function sampleRoomRgb(left: RgbTuple, mid: RgbTuple, right: RgbTuple, t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const [a, b, localT] = c < 0.5 ? [left, mid, c * 2] : [mid, right, (c - 0.5) * 2];
  const r = Math.round(a[0] + (b[0] - a[0]) * localT);
  const g = Math.round(a[1] + (b[1] - a[1]) * localT);
  const bl = Math.round(a[2] + (b[2] - a[2]) * localT);
  return `rgb(${r},${g},${bl})`;
}

function getKeycap3DColors(centerX: number, isModifier: boolean) {
  const t = Math.max(0, Math.min(1, (centerX - 24) / 868));
  const top = isModifier
    ? sampleRoomRgb([186, 152, 122], [142, 136, 133], [108, 129, 154], t)
    : sampleRoomRgb([214, 182, 148], [174, 168, 162], [138, 162, 189], t);
  const skirt = isModifier
    ? sampleRoomRgb([112, 86, 65], [78, 74, 74], [54, 68, 86], t)
    : sampleRoomRgb([134, 105, 80], [96, 92, 90], [68, 84, 104], t);
  const highlight = sampleRoomRgb([255, 224, 184], [228, 224, 218], [186, 218, 255], t);
  const legend = sampleRoomRgb([48, 36, 28], [38, 36, 38], [26, 36, 48], t);
  return { top, skirt, highlight, legend };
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
    <div className={`cl-stage ${isCrtOn ? 'is-crt-on' : ''}`}>
      {/* Tekstur Halus & Vignette Malam */}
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

      {/* Main 3D-Lit Retro Amiga 1084S Interactive Scene */}
      <main
        className={`cl-scene-wrap relative z-10 flex flex-col items-center justify-center ${
          launching ? 'is-launching' : ''
        } ${isMobileViewport ? 'flex-1 w-full pt-16 pb-6 px-3 gap-4' : ''}`}
      >
        <svg
          id="sceneSvg"
          viewBox={isMobileViewport ? '474 56 652 612' : '0 0 1600 900'}
          preserveAspectRatio={isMobileViewport ? 'xMidYMid meet' : 'xMidYMid slice'}
          className={
            isMobileViewport
              ? 'w-full max-w-[460px] h-auto block drop-shadow-[0_24px_40px_rgba(0,0,0,0.75)]'
              : 'w-full h-full block'
          }
          role="img"
          aria-label="Meja kerja retro Amiga 1084S dengan pilihan program Portfolio dan News & Notes"
        >
          <defs>
            {/* Pola Scanline Layar CRT */}
            <pattern id="crtScanlines" width="4" height="4" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="4" height="2" fill="#050a12" fillOpacity="0.22" />
            </pattern>

            {/* Gradien Cahaya Lampu Hangat Amber di Belakang Monitor (Screen Blend) */}
            <radialGradient id="amberBacklight" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#ffae52" stopOpacity="0.52" />
              <stop offset="38%" stopColor="#d97228" stopOpacity="0.28" />
              <stop offset="72%" stopColor="#6b2f10" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            {/* Gradien Pantulan Cahaya Layar CRT di Permukaan Meja Kayu */}
            <radialGradient id="crtDeskBounce" cx="50%" cy="45%" r="52%">
              <stop offset="0%" stopColor="#7ed8e8" stopOpacity="0.34" />
              <stop offset="48%" stopColor="#f2a24b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            {/* ======================================================= */}
            {/* 3D BI-COLOR ROOM LIGHTING SHADERS (WARM LEFT / COOL RIGHT) */}
            {/* ======================================================= */}
            <linearGradient id="bezelTop3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d8ae84" />
              <stop offset="35%" stopColor="#aba096" />
              <stop offset="70%" stopColor="#89929e" />
              <stop offset="100%" stopColor="#7a93ae" />
            </linearGradient>

            <linearGradient id="bezelBody3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c99e77" />
              <stop offset="28%" stopColor="#a7988b" />
              <stop offset="62%" stopColor="#8c8c90" />
              <stop offset="100%" stopColor="#6f859d" />
            </linearGradient>

            <linearGradient id="bezelVerticalShade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fff3e2" stopOpacity="0.16" />
              <stop offset="14%" stopColor="#ffffff" stopOpacity="0.03" />
              <stop offset="78%" stopColor="#0a080c" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#09070c" stopOpacity="0.32" />
            </linearGradient>

            <linearGradient id="leftWarmRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffbe78" stopOpacity="0.42" />
              <stop offset="45%" stopColor="#e89d56" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#e89d56" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="rightCoolRim" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#94c4ff" stopOpacity="0.34" />
              <stop offset="45%" stopColor="#6ea1db" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#6ea1db" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="bevelTopSlope" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c3e36" />
              <stop offset="50%" stopColor="#323134" />
              <stop offset="100%" stopColor="#263140" />
            </linearGradient>

            <linearGradient id="bevelBottomSlope" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ab8668" />
              <stop offset="50%" stopColor="#858180" />
              <stop offset="100%" stopColor="#667b92" />
            </linearGradient>

            <linearGradient id="bevelLeftSlope" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#463a35" />
              <stop offset="100%" stopColor="#725c4c" />
            </linearGradient>

            <linearGradient id="bevelRightSlope" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6e635b" />
              <stop offset="100%" stopColor="#58687c" />
            </linearGradient>

            <linearGradient id="standNeck3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8f6c50" />
              <stop offset="45%" stopColor="#676260" />
              <stop offset="100%" stopColor="#48596d" />
            </linearGradient>

            <linearGradient id="standShadowTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#08060a" stopOpacity="0.62" />
              <stop offset="45%" stopColor="#08060a" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#08060a" stopOpacity="0.28" />
            </linearGradient>

            <linearGradient id="kbDeck3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d4a679" />
              <stop offset="28%" stopColor="#b19a86" />
              <stop offset="58%" stopColor="#939192" />
              <stop offset="100%" stopColor="#728ca8" />
            </linearGradient>

            <linearGradient id="kbFront3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6e5038" />
              <stop offset="48%" stopColor="#4e4b4d" />
              <stop offset="100%" stopColor="#324357" />
            </linearGradient>

            <linearGradient id="keywell3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#261c18" />
              <stop offset="50%" stopColor="#1c1b1e" />
              <stop offset="100%" stopColor="#141d28" />
            </linearGradient>

            <linearGradient id="mouseTop3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8ca2ba" />
              <stop offset="45%" stopColor="#758da7" />
              <stop offset="100%" stopColor="#566c85" />
            </linearGradient>

            <linearGradient id="mouseSide3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3c4c60" />
              <stop offset="100%" stopColor="#283647" />
            </linearGradient>

            <linearGradient id="crtBezelGlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffcb88" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#76d7ea" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#ffbe78" stopOpacity="0.32" />
            </linearGradient>

            <linearGradient id="crtGlassSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.11" />
              <stop offset="35%" stopColor="#cce8ff" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="mobileDeskWood" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#472d1c" />
              <stop offset="45%" stopColor="#2e2017" />
              <stop offset="100%" stopColor="#1c222d" />
            </linearGradient>

            {/* Filter Bayangan Kontak Halus di Atas Meja Kayu */}
            <filter id="softContactShadow" x="-15%" y="-35%" width="130%" height="170%">
              <feGaussianBlur stdDeviation="8" />
            </filter>

            {/* Filter Pendaran Halus untuk LED & Bevel Layar CRT */}
            <filter id="ledGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="bezelScreenGlow" x="-12%" y="-12%" width="124%" height="124%">
              <feGaussianBlur stdDeviation="9" />
            </filter>

            {/* Clip Path Kaca Monitor CRT 1084S */}
            <clipPath id="crt1084ScreenClip">
              <path d="M 556,158 Q 800,151 1044,158 Q 1052,330 1044,502 Q 800,509 556,502 Q 548,330 556,158 Z" />
            </clipPath>
          </defs>

          {/* ========================================================= */}
          {/* 1. BACKGROUND KAMAR RETRO 80s/90s & ATMOSPHERIC LIGHTING  */}
          {/* ========================================================= */}
          {!isMobileViewport && (
            <g id="retroRoomBackdrop">
              <rect x="0" y="0" width="1600" height="900" fill="#0c0908" />

              <image
                href="/images/retro-room-bg.webp"
                x="-88"
                y="-102"
                width="1776"
                height="1004"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Dimming Malam Dinamis: Redup saat PC Mati, Terang Hangat saat PC Menyala */}
              <rect
                x="0"
                y="0"
                width="1600"
                height="900"
                fill="#09070c"
                className={`cl-room-dimmer ${isCrtOn ? '' : 'is-dimmed'}`}
              />

              {/* Backlight Hangat Amber di Belakang Siluet Monitor */}
              <g
                id="warmBacklightLayer"
                className={`cl-warm-backlight ${isCrtOn ? '' : 'is-dimmed'}`}
                pointerEvents="none"
              >
                <ellipse cx="800" cy="400" rx="560" ry="330" fill="url(#amberBacklight)" />
                <ellipse cx="800" cy="410" rx="340" ry="215" fill="url(#amberBacklight)" />
              </g>
            </g>
          )}

          {/* ========================================================= */}
          {/* 2. HARDWARE RIG (BALANCED ALIGNMENT DI ATAS MEJA KAYU)    */}
          {/* ========================================================= */}
          <g
            id="hardwareRig"
            transform={
              isMobileViewport ? undefined : 'translate(800, 492) scale(0.92) translate(-800, -450)'
            }
          >
            {/* Permukaan Meja & Bayangan Dudukan Khusus Mobile agar Monitor Tidak Melayang */}
            {isMobileViewport && (
              <g id="mobileDeskPlinth" pointerEvents="none">
                <rect x="474" y="638" width="652" height="30" rx="4" fill="url(#mobileDeskWood)" opacity="0.92" />
                <line
                  x1="474"
                  y1="638.5"
                  x2="1126"
                  y2="638.5"
                  stroke="#d9b084"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="800"
                  cy="648"
                  rx="275"
                  ry="16"
                  fill="#050302"
                  fillOpacity="0.72"
                  filter="url(#softContactShadow)"
                />
                <ellipse
                  cx="800"
                  cy="646"
                  rx="260"
                  ry="22"
                  fill="url(#crtDeskBounce)"
                  className="cl-desk-bounce"
                  opacity={isCrtOn ? 0.62 : 0.06}
                />
              </g>
            )}

            {/* Bayangan Kontak Realistis & Pantulan Cahaya CRT di Permukaan Meja (Desktop) */}
            {!isMobileViewport && (
              <g id="deskShadowsAndGlow" pointerEvents="none">
                {/* Pantulan Cahaya Layar CRT pada Permukaan Meja Kayu */}
                <ellipse
                  cx="800"
                  cy="672"
                  rx="560"
                  ry="105"
                  fill="url(#crtDeskBounce)"
                  className="cl-desk-bounce"
                  opacity={isCrtOn ? 0.78 : 0.08}
                />

                {/* Bayangan Kontak Lembut di Bawah Monitor & Keyboard */}
                <g filter="url(#softContactShadow)">
                  <ellipse cx="800" cy="656" rx="325" ry="30" fill="#060302" fillOpacity="0.72" />
                  <polygon
                    points="350,852 1250,852 1286,888 314,888"
                    fill="#050302"
                    fillOpacity="0.78"
                  />
                </g>

                {/* Ambient Occlusion Tegas Tepat di Garis Sentuh Hardware ke Meja */}
                <polygon
                  points="512,638 1088,638 1118,660 482,660"
                  fill="#060403"
                  fillOpacity="0.58"
                />
                <polygon
                  points="348,856 1252,856 1268,872 332,872"
                  fill="#060403"
                  fillOpacity="0.65"
                />
              </g>
            )}

          {/* ========================================================= */}
          {/* 5. KABEL MONITOR, KEYBOARD & MOUSE DI BELAKANG (DESKTOP)  */}
          {/* ========================================================= */}
          {!isMobileViewport && (
            <g id="hardwareCables" fill="none" strokeLinecap="round">
              <path d="M 1070,610 Q 1115,635 1135,665" stroke="#141821" strokeWidth="6" />
              <path d="M 1185,720 Q 1245,705 1230,655" stroke="#141821" strokeWidth="5" />
              <path
                ref={mouseWireRef}
                id="mouseWire"
                d="M 1425,755 C 1385,705 1305,695 1215,725"
                stroke="#18202c"
                strokeWidth="4.5"
              />
            </g>
          )}

          {/* ========================================================= */}
          {/* 6. MONITOR TABUNG RETRO 3D-LIT (AMIGA 1084S STYLE)        */}
          {/* ========================================================= */}
          <g id="amigaMonitor1084S">
            {/* Kaki / Leher Dudukan Monitor 3D */}
            <polygon
              points="518,592 1082,592 1064,644 536,644"
              fill="url(#standNeck3D)"
              stroke="rgba(12,10,14,0.55)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon points="518,592 1082,592 1064,644 536,644" fill="url(#standShadowTop)" />
            {/* Garis Kaki Bawah Dudukan */}
            <rect
              x="534"
              y="636"
              width="532"
              height="10"
              rx="2.5"
              fill="url(#kbFront3D)"
              stroke="rgba(12,10,14,0.55)"
              strokeWidth="1.2"
            />
            <line
              x1="538"
              y1="637"
              x2="1062"
              y2="637"
              stroke="#ffffff"
              strokeOpacity="0.16"
              strokeWidth="1"
            />

            {/* Atap Bevel Atas Bodi Monitor (3D Perspective Top Plane) */}
            <polygon
              points="500,64 1100,64 1106,76 494,76"
              fill="url(#bezelTop3D)"
              stroke="rgba(14,12,16,0.5)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            {/* Bodi Utama Bezel Depan Monitor (Plastik 3D Bi-Color Warm-Left / Cool-Right) */}
            <rect
              x="492"
              y="74"
              width="616"
              height="522"
              rx="9"
              fill="url(#bezelBody3D)"
              stroke="rgba(14,12,16,0.62)"
              strokeWidth="1.6"
            />
            {/* Bayangan Vertikal Halus untuk Kedalaman Bentuk 3D */}
            <rect
              x="492"
              y="74"
              width="616"
              height="522"
              rx="9"
              fill="url(#bezelVerticalShade)"
              pointerEvents="none"
            />
            {/* Pantulan Cahaya Lampu Oranye di Sisi Kiri & Jendela Biru di Sisi Kanan */}
            <rect x="492" y="76" width="20" height="518" rx="6" fill="url(#leftWarmRim)" pointerEvents="none" />
            <rect x="1088" y="76" width="20" height="518" rx="6" fill="url(#rightCoolRim)" pointerEvents="none" />
            {/* Catchlight Tipis Sepanjang Tepi Atas & Bawah Bezel */}
            <line
              x1="502"
              y1="75.5"
              x2="1098"
              y2="75.5"
              stroke="#fff4e4"
              strokeOpacity="0.34"
              strokeWidth="1.4"
            />
            <line
              x1="502"
              y1="594.5"
              x2="1098"
              y2="594.5"
              stroke="#0a080c"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Bingkai Cekung 3D Sekitar Tabung Kaca (4 Sisi Bevel Realistis) */}
            <g id="crtRecessedBevel">
              {/* Sisi Atas Cekungan (Bayangan Overhang) */}
              <polygon points="526,110 1074,110 1044,158 556,158" fill="url(#bevelTopSlope)" />
              {/* Sisi Bawah Cekungan (Menerima Cahaya Atas & Pantulan Layar) */}
              <polygon points="556,502 1044,502 1074,524 526,524" fill="url(#bevelBottomSlope)" />
              {/* Sisi Kiri Cekungan */}
              <polygon points="526,110 556,158 556,502 526,524" fill="url(#bevelLeftSlope)" />
              {/* Sisi Kanan Cekungan */}
              <polygon points="1074,110 1074,524 1044,502 1044,158" fill="url(#bevelRightSlope)" />

              {/* Pendaran Cahaya Layar CRT ke Dinding Bevel Dalam saat Komputer Menyala */}
              <path
                d="M 534,118 L 1066,118 L 1066,518 L 534,518 Z M 558,158 L 558,500 L 1042,500 L 1042,158 Z"
                fill="url(#crtBezelGlowGrad)"
                fillRule="evenodd"
                filter="url(#bezelScreenGlow)"
                className="cl-desk-bounce"
                opacity={isCrtOn ? 0.72 : 0}
                pointerEvents="none"
              />

              {/* Garis Lipatan Sudut Bevel Tipis Realistis */}
              <g stroke="rgba(14,12,16,0.34)" strokeWidth="1.2">
                <line x1="526" y1="110" x2="556" y2="158" />
                <line x1="1074" y1="110" x2="1044" y2="158" />
                <line x1="526" y1="524" x2="556" y2="502" />
                <line x1="1074" y1="524" x2="1044" y2="502" />
              </g>
              <rect
                x="526"
                y="110"
                width="548"
                height="414"
                rx="6"
                fill="none"
                stroke="rgba(16,13,18,0.48)"
                strokeWidth="1.5"
              />
              {/* Specular Edge di Bibir Bawah Bevel */}
              <line
                x1="532"
                y1="524.5"
                x2="1068"
                y2="524.5"
                stroke="#fff2de"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
            </g>

            {/* ======================================================= */}
            {/* KACA LAYAR CRT & INTERAKTIF DUAL-PROGRAM LAUNCHER       */}
            {/* ======================================================= */}
            <g id="crtDisplayTube">
              {/* Kaca Gelap Dasar saat Monitor Mati */}
              <path
                d="M 556,158 Q 800,151 1044,158 Q 1052,330 1044,502 Q 800,509 556,502 Q 548,330 556,158 Z"
                fill="#0a0e16"
                stroke="#07090e"
                strokeWidth="3.2"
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
                d="M 560,164 Q 800,156 1040,164 Q 1044,230 1038,290 Q 820,230 562,320 Z"
                fill="url(#crtGlassSheen)"
                pointerEvents="none"
              />
            </g>

            {/* ======================================================= */}
            {/* PANEL BAWAH MONITOR 1084S (3D FLOPPY, LOUVER VENTS, LED */}
            {/* & TOMBOL POWER FISIK INTERAKTIF)                        */}
            {/* ======================================================= */}
            {/* Alur Pemisah Halus Panel Bawah */}
            <line x1="500" y1="534" x2="1100" y2="534" stroke="rgba(16,12,16,0.38)" strokeWidth="1.2" />
            <line x1="500" y1="535.4" x2="1100" y2="535.4" stroke="#fff2de" strokeOpacity="0.16" strokeWidth="1" />

            {/* Lencana Brand & Slot Floppy 3.5" Bergaya 80an/90an */}
            <g transform="translate(530, 546)">
              <rect
                x="0"
                y="2"
                width="22"
                height="20"
                rx="2"
                fill="#2c2624"
                stroke="rgba(255,240,220,0.22)"
                strokeWidth="0.9"
              />
              <rect x="3" y="5" width="4" height="14" fill="#d94234" />
              <rect x="7" y="5" width="4" height="14" fill="#eb9f2e" />
              <rect x="11" y="5" width="4" height="14" fill="#4aa862" />
              <rect x="15" y="5" width="4" height="14" fill="#3a78b8" />
              <text
                x="30"
                y="12"
                fill="#2e2520"
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.5"
                style={{ fontFamily: 'Host Grotesk, Plus Jakarta Sans, sans-serif' }}
              >
                ASBRNN 1084S
              </text>
              <text
                x="30"
                y="21.5"
                fill="#4d4139"
                fontSize="7.2"
                fontWeight="700"
                letterSpacing="0.9"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                DUAL-PROGRAM DESK
              </text>

              {/* Slot Floppy Disk Halus di Bawah Lencana */}
              <rect x="0" y="30" width="168" height="5.5" rx="2" fill="#231c19" fillOpacity="0.82" />
              <line x1="2" y1="36.2" x2="166" y2="36.2" stroke="#ffe5c4" strokeOpacity="0.22" strokeWidth="0.9" />
              <rect x="144" y="29" width="16" height="7.5" rx="1.5" fill="#7c6858" stroke="rgba(16,12,16,0.45)" strokeWidth="0.8" />
            </g>

            {/* Kisi Ventilasi Horizontal 3D di Kanan Bawah (Terinspirasi Referensi 80s/90s) */}
            <g transform="translate(736, 545)">
              <rect
                x="0"
                y="0"
                width="266"
                height="37"
                rx="3"
                fill="rgba(16,14,18,0.12)"
                stroke="rgba(16,14,18,0.22)"
                strokeWidth="1"
              />
              {[6, 12.5, 19, 25.5, 32].map((ly) => (
                <g key={ly}>
                  <line x1="8" y1={ly} x2="258" y2={ly} stroke="#1a1d24" strokeOpacity="0.78" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="8" y1={ly + 1.6} x2="258" y2={ly + 1.6} stroke="#b9cde2" strokeOpacity="0.2" strokeWidth="0.8" />
                </g>
              ))}
            </g>

            {/* Indikator Lampu LED Hijau / Amber Busy dengan Bloom Halus */}
            <rect
              id="crtPowerLed"
              x="1026"
              y="547"
              width="18"
              height="5.5"
              rx="1.5"
              fill={
                powerState === 'off'
                  ? '#2b323d'
                  : powerState === 'booting' || launching
                  ? '#fbbf24'
                  : '#7bf763'
              }
              stroke="rgba(10,12,16,0.6)"
              strokeWidth="1"
              filter={powerState !== 'off' ? 'url(#ledGlow)' : undefined}
              className={powerState === 'booting' || launching ? 'cl-led-busy' : ''}
            />

            {/* TOMBOL POWER FISIK MONITOR 3D (KLIK UNTUK ON/OFF CRT) */}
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
              transform="translate(1018, 559)"
            >
              <title>{isCrtOn ? 'Matikan komputer' : 'Nyalakan komputer'}</title>
              <rect
                x="-2"
                y="-2"
                width="38"
                height="26"
                rx="4"
                fill="rgba(12,15,22,0.52)"
              />
              <rect
                x="0"
                y="0"
                width="34"
                height="22"
                rx="2.5"
                fill={powerState === 'off' ? '#92a1b2' : '#738599'}
                stroke={powerState === 'off' ? '#f0a650' : 'rgba(12,15,22,0.65)'}
                strokeWidth={powerState === 'off' ? '1.8' : '1.2'}
              />
              <line x1="2" y1="1.2" x2="32" y2="1.2" stroke="#dcebff" strokeOpacity="0.35" strokeWidth="1" />
              <circle
                cx="17"
                cy="11"
                r="5"
                fill="none"
                stroke={powerState === 'off' ? '#4a210c' : '#1b2430'}
                strokeWidth="1.9"
              />
              <line
                x1="17"
                y1="5"
                x2="17"
                y2="10"
                stroke={powerState === 'off' ? '#4a210c' : '#1b2430'}
                strokeWidth="1.9"
              />
            </g>
          </g>

          {/* ========================================================= */}
          {/* 7. UNIT KEYBOARD 3D-LIT AMIGA 500/1200 (DESKTOP ONLY)     */}
          {/* ========================================================= */}
          {!isMobileViewport && (
            <g id="amigaKeyboardUnit" transform="translate(340, 646)">
              {/* Dek Utama Keyboard (Warm-Left Lamp -> Cool-Right Window) */}
              <polygon
                points="48,0 872,0 916,188 4,188"
                fill="url(#kbDeck3D)"
                stroke="rgba(14,12,16,0.58)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Pantulan Rim Lampu Kiri & Jendela Kanan di Sisi Keyboard */}
              <polygon
                points="48,0 130,0 96,188 4,188"
                fill="url(#leftWarmRim)"
                opacity="0.7"
                pointerEvents="none"
              />
              <polygon
                points="790,0 872,0 916,188 824,188"
                fill="url(#rightCoolRim)"
                opacity="0.7"
                pointerEvents="none"
              />
              {/* Specular Edge Lipatan Depan Dek Keyboard */}
              <line
                x1="8"
                y1="187.5"
                x2="912"
                y2="187.5"
                stroke="#fff4e6"
                strokeOpacity="0.32"
                strokeWidth="1.4"
              />
              {/* Sisi Depan Tebal Bodi Keyboard */}
              <polygon
                points="4,188 916,188 912,216 8,216"
                fill="url(#kbFront3D)"
                stroke="rgba(12,10,14,0.65)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Kisi-Kisi Ventilasi Atas 3D khas Amiga 500/1200 */}
              <g>
                {[12, 18, 24, 30, 36].map((vy, idx) => {
                  const xLeft = 66 - idx * 2;
                  const xRight = 854 + idx * 2;
                  return (
                    <g key={vy}>
                      <line
                        x1={xLeft}
                        y1={vy}
                        x2={xRight}
                        y2={vy}
                        stroke="#1d181a"
                        strokeOpacity="0.72"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      <line
                        x1={xLeft}
                        y1={vy + 1.5}
                        x2={xRight}
                        y2={vy + 1.5}
                        stroke="#f4e6d8"
                        strokeOpacity="0.16"
                        strokeWidth="0.8"
                      />
                    </g>
                  );
                })}
              </g>

              {/* Aksen Alur & LED Status Menyala di Atas Numpad */}
              <line
                x1="735"
                y1="46"
                x2="855"
                y2="46"
                stroke="rgba(18,22,30,0.45)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect
                x="782"
                y="53"
                width="16"
                height="4.5"
                rx="1.5"
                fill={isCrtOn ? '#78f564' : '#2a333f'}
                filter={isCrtOn ? 'url(#ledGlow)' : undefined}
              />
              <rect
                x="806"
                y="53"
                width="16"
                height="4.5"
                rx="1.5"
                fill={
                  powerState === 'off'
                    ? '#2a333f'
                    : powerState === 'booting' || launching
                    ? '#ffd152'
                    : '#f59e30'
                }
                filter={powerState !== 'off' ? 'url(#ledGlow)' : undefined}
                className={powerState === 'booting' || launching ? 'cl-led-busy' : ''}
              />

              {/* Cekungan Gelap Keywell (Utama, Panah & Numpad) */}
              <polygon
                points="36,64 622,64 636,174 22,174"
                fill="url(#keywell3D)"
                stroke="rgba(10,10,14,0.68)"
                strokeWidth="1.4"
              />
              <polygon
                points="642,126 726,126 732,174 646,174"
                fill="url(#keywell3D)"
                stroke="rgba(10,10,14,0.68)"
                strokeWidth="1.4"
              />
              <polygon
                points="738,64 878,64 896,174 748,174"
                fill="url(#keywell3D)"
                stroke="rgba(10,10,14,0.68)"
                strokeWidth="1.4"
              />

              {/* Tombol Mekanikal Sculpted 3D Interaktif dengan Pencahayaan Kamar */}
              <g id="sculptedKeycapsLayer">
                {sculptedKeys.map((k, idx) => {
                  const centerX = (k.x0 + k.x1) / 2;
                  const centerY = k.y0 + 7.6;
                  const isArrow = k.id.startsWith('a-');
                  const fontSize = isArrow
                    ? 7.8
                    : k.label.length >= 4
                    ? 6.4
                    : k.label.length > 1
                    ? 7.0
                    : 9.0;
                  const colors = getKeycap3DColors(centerX, k.isModifier);

                  return (
                    <g
                      key={k.id}
                      ref={(el) => {
                        keyGroupRefs.current[idx] = el;
                      }}
                      className="cl-kb-key"
                      onMouseDown={() => handleKeycapPress(idx, k)}
                    >
                      {/* Badan / Skirt 3D Keycap */}
                      <polygon
                        points={`${k.x0},${k.y0 + 3} ${k.x1},${k.y0 + 3} ${k.x1 + 1.5},${k.y1 + 2} ${k.x0 - 1.5},${k.y1 + 2}`}
                        fill={colors.skirt}
                        stroke="rgba(12,10,14,0.55)"
                        strokeWidth="0.7"
                      />
                      {/* Permukaan Atas Keycap Terkena Cahaya Warm-Left -> Cool-Right */}
                      <polygon
                        points={`${k.x0 + 1.4},${k.y0} ${k.x1 - 1.4},${k.y0} ${k.x1},${k.y1 - 2} ${k.x0},${k.y1 - 2}`}
                        fill={colors.top}
                        stroke="rgba(16,14,18,0.32)"
                        strokeWidth="0.65"
                        strokeLinejoin="round"
                      />
                      {/* Kilau Tipis Bibir Atas Keycap */}
                      <line
                        x1={k.x0 + 2}
                        y1={k.y0 + 0.7}
                        x2={k.x1 - 2}
                        y2={k.y0 + 0.7}
                        stroke={colors.highlight}
                        strokeOpacity="0.45"
                        strokeWidth="0.8"
                        pointerEvents="none"
                      />
                      {k.label && (
                        <text
                          x={centerX}
                          y={centerY}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill={colors.legend}
                          fontSize={fontSize}
                          fontWeight="700"
                          letterSpacing={k.label.length > 1 ? '0.2' : '0'}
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
          )}

          {/* ========================================================= */}
          {/* 8. MOUSE RETRO 3D DUA TOMBOL LANGSUNG DI MEJA (DESKTOP)   */}
          {/* ========================================================= */}
          {!isMobileViewport && (
            <g id="rightMouseArea" transform="translate(1268, 725)">
              <g ref={retroTankMouseRef} id="retroTankMouse" transform="translate(115, 22)">
                {/* Bayangan Kontak Lembut Mouse di Permukaan Meja Kayu */}
                <ellipse
                  cx="72"
                  cy="76"
                  rx="82"
                  ry="16"
                  fill="#05070a"
                  fillOpacity="0.74"
                  filter="url(#softContactShadow)"
                />
                {/* Sisi Samping/Depan Bodi Mouse (Cool Moonlight Shadow) */}
                <polygon
                  points="0,48 140,48 144,74 -4,74"
                  fill="url(#mouseSide3D)"
                  stroke="rgba(10,14,22,0.65)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Permukaan Atas Mouse (Cool Window Rim Lighting) */}
                <polygon
                  points="16,4 124,4 140,48 0,48"
                  fill="url(#mouseTop3D)"
                  stroke="rgba(12,16,24,0.55)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Tombol Klik Kiri & Kanan 3D */}
                <polygon
                  points="9,24 68,24 68,47 1,47"
                  fill="url(#mouseTop3D)"
                  stroke="rgba(14,20,30,0.48)"
                  strokeWidth="1.2"
                />
                <polygon
                  points="72,24 131,24 139,47 72,47"
                  fill="url(#mouseTop3D)"
                  stroke="rgba(14,20,30,0.48)"
                  strokeWidth="1.2"
                />
                {/* Celah Pemisah Tengah Tombol Mouse */}
                <line x1="70" y1="24" x2="70" y2="48" stroke="#182230" strokeWidth="2.2" />
                {/* Specular Highlight Cahaya Biru Jendela di Punggung Mouse */}
                <line x1="18" y1="5.5" x2="122" y2="5.5" stroke="#c4e0ff" strokeOpacity="0.42" strokeWidth="1.4" />
                <line x1="4" y1="47.5" x2="136" y2="47.5" stroke="#b5d6ff" strokeOpacity="0.28" strokeWidth="1.2" />
              </g>
            </g>
          )}

          </g>

          {/* ========================================================= */}
          {/* 9. PARTIKEL DEBU HALUS MELAYANG DI CAHAYA AMBER           */}
          {/* ========================================================= */}
          <g
            fill="#f7c588"
            pointerEvents="none"
            className={`cl-dust-layer ${isCrtOn ? '' : 'is-dimmed'}`}
          >
            <circle className="cl-dust-mote" cx="440" cy="210" r="1.8" style={{ animationDelay: '0s' }} />
            <circle className="cl-dust-mote" cx="1125" cy="195" r="2.1" style={{ animationDelay: '1.8s' }} />
            <circle className="cl-dust-mote" cx="370" cy="450" r="1.6" style={{ animationDelay: '3.1s' }} />
            <circle className="cl-dust-mote" cx="1190" cy="430" r="1.9" style={{ animationDelay: '2.2s' }} />
          </g>
        </svg>

        {/* Petunjuk Singkat Mobile di Bawah Monitor agar Proporsi Layar Ponsel Seimbang */}
        {isMobileViewport && (
          <div className="w-full max-w-[440px] flex flex-col items-center gap-2 text-center px-2">
            <button
              type="button"
              onClick={powerState === 'off' ? powerOnComputer : undefined}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140e0b]/75 border border-[#7c5c3e]/60 backdrop-blur-md text-[11px] font-retro-mono text-[#f0dec4] shadow-lg ${
                powerState === 'off' ? 'cursor-pointer active:scale-95 transition-transform' : 'cursor-default'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  powerState === 'ready'
                    ? 'bg-emerald-400'
                    : powerState === 'booting'
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-amber-300/90 animate-pulse'
                }`}
              />
              <span>
                {powerState === 'off'
                  ? 'Tap layar atau tombol Power untuk menyalakan'
                  : powerState === 'booting'
                  ? 'Sedang booting Retro 95... (tap untuk lewati)'
                  : 'Tap ikon Portfolio atau News & Notes di layar'}
              </span>
            </button>
          </div>
        )}
      </main>

      {/* Subtle Bottom Footer Hint */}
      <footer
        className={`${
          isMobileViewport
            ? 'relative z-30 w-full mt-auto px-4 pb-4 pt-2 bg-gradient-to-t from-black/75 via-black/35 to-transparent'
            : 'fixed bottom-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-6 pb-2.5 pt-1'
        } flex items-center justify-between text-[10px] sm:text-[11px] font-retro-mono text-[#e2ceb2]/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]`}
      >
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
