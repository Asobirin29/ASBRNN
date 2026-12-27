import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  LampDesk,
  Power,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import { useMusic } from '../../context/MusicContext';
import {
  isSoundMuted,
  playClick,
  playDiskClick,
  playDiskLoad,
  playMechanicalKeyClick,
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
    <rect x="3" y="6" width="10" height="3" fill="#000000" />
    <rect x="4" y="7" width="8" height="2" fill="#ffea70" />
    <rect x="3" y="9" width="25" height="17" fill="#000000" />
    <rect x="4" y="10" width="23" height="15" fill="#d4a017" />
    <rect x="12" y="5" width="14" height="11" fill="#000000" />
    <rect x="13" y="6" width="12" height="9" fill="#ffffff" />
    <rect x="13" y="6" width="12" height="3" fill="#000080" />
    <rect x="15" y="10" width="8" height="1" fill="#808080" />
    <rect x="15" y="12" width="6" height="1" fill="#008080" />
    <rect x="2" y="12" width="27" height="15" fill="#000000" />
    <rect x="3" y="13" width="25" height="1" fill="#ffffa0" />
    <rect x="3" y="14" width="25" height="11" fill="#f2c94c" />
    <rect x="3" y="25" width="25" height="1" fill="#9c720c" />
    <rect x="27" y="13" width="1" height="13" fill="#9c720c" />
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
    <rect x="6" y="4" width="19" height="24" fill="#000000" />
    <rect x="7" y="5" width="17" height="4" fill="#008080" />
    <rect x="8" y="6" width="15" height="1" fill="#66dddd" />
    <rect x="9" y="3" width="2" height="3" fill="#c0c0c0" />
    <rect x="14" y="3" width="2" height="3" fill="#c0c0c0" />
    <rect x="19" y="3" width="2" height="3" fill="#c0c0c0" />
    <rect x="7" y="9" width="17" height="18" fill="#ffffff" />
    <rect x="7" y="26" width="17" height="1" fill="#c0c0c0" />
    <rect x="23" y="9" width="1" height="18" fill="#c0c0c0" />
    <rect x="9" y="11" width="12" height="2" fill="#000080" />
    <rect x="9" y="15" width="11" height="1" fill="#404040" />
    <rect x="9" y="17" width="9" height="1" fill="#808080" />
    <rect x="9" y="19" width="10" height="1" fill="#404040" />
    <rect x="9" y="21" width="8" height="1" fill="#808080" />
    <rect x="25" y="13" width="3" height="3" fill="#ff8099" />
    <rect x="23" y="15" width="3" height="3" fill="#ffd700" />
    <rect x="21" y="17" width="3" height="3" fill="#ffd700" />
    <rect x="19" y="19" width="3" height="3" fill="#f0b000" />
    <rect x="18" y="21" width="2" height="2" fill="#000000" />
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
    <rect x="10" y="10" width="4" height="1" fill="#008000" />
    <rect x="9" y="11" width="2" height="3" fill="#008000" />
    <rect x="13" y="11" width="2" height="3" fill="#008000" />
    <rect x="10" y="14" width="4" height="1" fill="#008000" />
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

const BIOS_STEP_MS = 130;

// Exact 4:3 curved CRT tube clipPath calibrated to /images/retro-desk-3d.jpg (1344x756)
const CRT_GLASS_PATH =
  'M 510,203 Q 672,199 834,203 Q 842,205 841,214 Q 843,328 836,444 Q 834,452 826,453 Q 672,459 518,453 Q 510,452 508,444 Q 501,328 503,214 Q 502,205 510,203 Z';

export const ComputerLauncher: React.FC<ComputerLauncherProps> = ({
  initialPoweredOn = false,
  onSelectProgram,
}) => {
  const { profile } = usePortfolioData();
  const {
    track: musicTrack,
    isPlaying: isMusicPlaying,
    currentTime: musicCurrentTime,
    play: playMusic,
    togglePlay: toggleMusic,
  } = useMusic();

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
  const [roomLampOn, setRoomLampOn] = useState<boolean>(true);
  const [kbdPressed, setKbdPressed] = useState<boolean>(false);
  const [kbdPresses, setKbdPresses] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const kbdPressIdRef = useRef<number>(0);
  const kbdReleaseTimerRef = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [clockParts, setClockParts] = useState<{
    hh: string;
    mm: string;
    ss: string;
    hoursNum: number;
    minutesNum: number;
    secondsNum: number;
  }>({
    hh: '00',
    mm: '00',
    ss: '00',
    hoursNum: 0,
    minutesNum: 0,
    secondsNum: 0,
  });
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const isCrtOn = powerState !== 'off';
  const clock = `${clockParts.hh}:${clockParts.mm}`;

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

  // Imperative refs for zero-rerender parallax & in-CRT pixel cursor
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const crtPixelCursorRef = useRef<SVGGElement | null>(null);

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

  // Memory test counts up to 16384K OK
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

  // Live WIB clock for Vintage Red Alarm Clock & Windows 95 System Tray
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta',
      });
      const [hh = '00', mm = '00', ss = '00'] = formatted.split(':');
      setClockParts({
        hh,
        mm,
        ss,
        hoursNum: Number(hh) || 0,
        minutesNum: Number(mm) || 0,
        secondsNum: Number(ss) || 0,
      });
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const clockHourAngle = (clockParts.hoursNum % 12) * 30 + clockParts.minutesNum * 0.5;
  const clockMinuteAngle = clockParts.minutesNum * 6 + clockParts.secondsNum * 0.1;
  const clockSecondAngle = clockParts.secondsNum * 6;

  // Subtle 3D mouse parallax + Windows 95 pixel cursor inside CRT
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (parallaxRef.current && window.innerWidth >= 768) {
        const tx = (-nx * 14).toFixed(2);
        const ty = (-ny * 9).toFixed(2);
        parallaxRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.03)`;
      }

      if (crtPixelCursorRef.current) {
        const cx = 672 + nx * 260;
        const cy = 328 + ny * 190;
        const clampedX = Math.max(514, Math.min(822, cx));
        const clampedY = Math.max(210, Math.min(438, cy));
        crtPixelCursorRef.current.setAttribute(
          'transform',
          `translate(${clampedX.toFixed(1)}, ${clampedY.toFixed(1)}) scale(0.72)`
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
      // Start background MP3 when entering Portfolio or News & Notes (Story)
      playMusic();

      const delay = prefersReducedMotion() ? 120 : 660;
      window.setTimeout(() => {
        onSelectProgram(program);
      }, delay);
    },
    [powerState, launching, onSelectProgram, playMusic]
  );

  const handleToggleVcrMusic = useCallback(() => {
    playClick();
    toggleMusic();
  }, [toggleMusic]);

  const highlightProgram = useCallback(
    (program: LauncherProgram) => {
      if (launching || selected === program) return;
      setSelected(program);
      playDiskClick();
    },
    [launching, selected]
  );

  // Keyboard interactions: boot skip / launcher navigation + retro click feedback
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (launching) return;

      if (powerState === 'booting') {
        playClick();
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
  }, [powerState, launching, selected, startMenuOpen, launchProgram, finishBoot]);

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

  const toggleRoomLamp = () => {
    playClick();
    setRoomLampOn((prev) => !prev);
  };

  const handleDeskKeyboardDown = (e: React.PointerEvent<SVGGElement>) => {
    playMechanicalKeyClick();

    setKbdPressed(true);
    if (kbdReleaseTimerRef.current !== null) {
      window.clearTimeout(kbdReleaseTimerRef.current);
    }
    kbdReleaseTimerRef.current = window.setTimeout(() => {
      setKbdPressed(false);
    }, 115);

    const svgEl = svgRef.current;
    if (svgEl) {
      const ctm = svgEl.getScreenCTM();
      if (ctm) {
        const pt = svgEl.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const svgPt = pt.matrixTransform(ctm.inverse());
        const id = ++kbdPressIdRef.current;
        setKbdPresses((prev) => [...prev.slice(-5), { id, x: svgPt.x, y: svgPt.y }]);
        window.setTimeout(() => {
          setKbdPresses((prev) => prev.filter((item) => item.id !== id));
        }, 240);
      }
    }
  };

  const handleDeskKeyboardUp = () => {
    if (kbdReleaseTimerRef.current !== null) {
      window.clearTimeout(kbdReleaseTimerRef.current);
      kbdReleaseTimerRef.current = null;
    }
    setKbdPressed(false);
  };

  useEffect(() => {
    return () => {
      if (kbdReleaseTimerRef.current !== null) {
        window.clearTimeout(kbdReleaseTimerRef.current);
      }
    };
  }, []);

  return (
    <div className={`cl-stage ${isCrtOn ? 'is-crt-on' : ''} ${roomLampOn ? '' : 'is-lamp-off'}`}>
      {/* Film Grain & Night Vignette */}
      <div className="cl-paper-grain" aria-hidden="true" />
      <div className="cl-comic-vignette" aria-hidden="true" />

      {/* Minimal Floating Top Utility Bar */}
      <header className="fixed top-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-6 pt-3.5 flex items-center justify-between text-xs">
        <div className="pointer-events-auto flex items-center gap-2 font-retro-mono text-[#e8dcc8]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#120d0a]/80 border border-[#5e442f]/75 backdrop-blur-sm shadow-lg">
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

        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleRoomLamp}
            className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded bg-[#120d0a]/80 hover:bg-[#24170f] border border-[#5e442f]/75 text-[#f5ead6] font-retro-mono text-[11px] cursor-pointer transition-colors shadow-lg"
            title={roomLampOn ? 'Redupkan lampu kamar' : 'Nyalakan lampu kamar'}
            aria-label={roomLampOn ? 'Redupkan lampu kamar' : 'Nyalakan lampu kamar'}
            aria-pressed={roomLampOn}
          >
            <LampDesk
              className={`w-3.5 h-3.5 ${roomLampOn ? 'text-amber-400' : 'text-stone-400'}`}
            />
            <span className="hidden sm:inline">{roomLampOn ? 'Lamp On' : 'Lamp Dim'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded bg-[#120d0a]/80 hover:bg-[#24170f] border border-[#5e442f]/75 text-[#f5ead6] font-retro-mono text-[11px] cursor-pointer transition-colors shadow-lg"
            title={muted ? 'Nyalakan efek suara retro' : 'Matikan efek suara retro'}
            aria-label={muted ? 'Nyalakan efek suara retro' : 'Matikan efek suara retro'}
            aria-pressed={muted}
          >
            {muted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden sm:inline">Sound Off</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Sound On</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Photorealistic 3D Retro Desk + Interactive CRT Screen */}
      <main
        className={`cl-scene-wrap relative z-10 flex items-center justify-center ${
          launching ? 'is-launching' : ''
        }`}
      >
        <div
          ref={parallaxRef}
          className="cl-parallax-layer"
          style={!isMobileViewport && !prefersReducedMotion() ? { transform: 'scale(1.03)' } : undefined}
        >
          <svg
            ref={svgRef}
            id="sceneSvg"
            viewBox={isMobileViewport ? '432 -90 480 936' : '0 0 1344 756'}
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block"
            role="img"
            aria-label="Meja komputer retro 3D dengan layar CRT interaktif untuk memilih Portfolio atau News & Notes"
          >
            <defs>
              {/* Pola Scanline Layar CRT */}
              <pattern id="crtScanlines" width="3" height="3" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="3" height="1.4" fill="#04080f" fillOpacity="0.22" />
              </pattern>

              {/* Clip Path Lengkung Kaca CRT Kalibrasi 1:1 dengan Render 3D */}
              <clipPath id="crt3dScreenClip">
                <path d={CRT_GLASS_PATH} />
              </clipPath>

              {/* Clip Path Area Keyboard Mekanikal 3D untuk animasi tekan halus */}
              <clipPath id="deskKeyboardClip">
                <polygon points="365,612 978,612 1012,742 332,742" />
              </clipPath>

              {/* Vignette Tepi Kaca Tabung CRT agar Terlihat Masuk ke Dalam Bezel */}
              <radialGradient id="crtInnerVignette" cx="50%" cy="48%" r="58%">
                <stop offset="68%" stopColor="#000000" stopOpacity="0" />
                <stop offset="92%" stopColor="#02050a" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.68" />
              </radialGradient>

              {/* Kilau Lengkung Kaca CRT */}
              <linearGradient id="crtGlassSheen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.11" />
                <stop offset="32%" stopColor="#cbe8ff" stopOpacity="0.03" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </linearGradient>

              {/* Pendaran Cahaya Layar CRT ke Bezel & Meja Kayu saat Menyala */}
              <radialGradient id="crtSpillGlow" cx="50%" cy="48%" r="50%">
                <stop offset="0%" stopColor="#58d8e6" stopOpacity="0.32" />
                <stop offset="45%" stopColor="#2ca6b8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>

              {/* Pendaran Hangat Lava Lamp & Lampu Meja di Kiri */}
              <radialGradient id="warmLampSpill" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff9d3b" stopOpacity="0.45" />
                <stop offset="45%" stopColor="#e86a1c" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>

              {/* Seamless vertical wall & desk extension for tall mobile screens (no blur) */}
              <linearGradient id="mobileTopFade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#121014" stopOpacity="1" />
                <stop offset="55%" stopColor="#262120" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#262120" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="mobileBottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#26160d" stopOpacity="0" />
                <stop offset="42%" stopColor="#26160d" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#100805" stopOpacity="1" />
              </linearGradient>

              {/* Glow Halus untuk LED & VFD VCR */}
              <filter id="ledGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Gradasi Wajah Jam Weker Vintage Merah */}
              <radialGradient id="vintageClockDial" cx="48%" cy="46%" r="54%">
                <stop offset="0%" stopColor="#dcd1be" />
                <stop offset="72%" stopColor="#c7baa2" />
                <stop offset="93%" stopColor="#9d8e7a" />
                <stop offset="100%" stopColor="#6b5c4d" />
              </radialGradient>

              <radialGradient id="vintageClockShadow" cx="50%" cy="62%" r="54%">
                <stop offset="68%" stopColor="#000000" stopOpacity="0" />
                <stop offset="100%" stopColor="#1b120e" stopOpacity="0.52" />
              </radialGradient>
            </defs>

            {/* ======================================================= */}
            {/* 1. PHOTOREALISTIC 3D RETRO BEDROOM DESK BACKDROP        */}
            {/* ======================================================= */}
            {isMobileViewport && (
              <>
                <rect x="0" y="-220" width="1344" height="230" fill="#121014" />
                <rect x="0" y="746" width="1344" height="260" fill="#100805" />
              </>
            )}

            <image
              href="/images/retro-desk-3d.jpg"
              x="0"
              y="0"
              width="1344"
              height="756"
              preserveAspectRatio="none"
            />

            {/* Layer animasi tekan halus keyboard asli (menyatu dengan pencahayaan kamar) */}
            <g
              clipPath="url(#deskKeyboardClip)"
              className={`cl-kbd-chassis ${kbdPressed ? 'is-pressed' : ''}`}
              pointerEvents="none"
            >
              <image
                href="/images/retro-desk-3d.jpg"
                x="0"
                y="0"
                width="1344"
                height="756"
                preserveAspectRatio="none"
              />
              <polygon
                points="365,612 978,612 1012,742 332,742"
                fill="#0a0705"
                fillOpacity={kbdPressed ? 0.14 : 0}
                style={{ transition: 'fill-opacity 0.08s ease' }}
              />
            </g>

            {isMobileViewport && (
              <>
                <rect x="0" y="-95" width="1344" height="145" fill="url(#mobileTopFade)" pointerEvents="none" />
                <rect x="0" y="706" width="1344" height="145" fill="url(#mobileBottomFade)" pointerEvents="none" />
              </>
            )}

            {/* Dimming Dinamis Suasana Malam (Meredup saat PC Mati atau Lampu Dimatikan) */}
            <rect
              x="0"
              y="-220"
              width="1344"
              height="1220"
              fill="#06050b"
              className={`cl-room-dimmer ${
                !roomLampOn ? 'is-lamp-off' : !isCrtOn ? 'is-dimmed' : ''
              }`}
            />

            {/* Pendaran Hangat Lava Lamp & Lampu Meja Kiri */}
            {!isMobileViewport && (
              <g className={`cl-lamp-glow ${roomLampOn ? '' : 'is-off'}`}>
                <ellipse cx="222" cy="430" rx="145" ry="185" fill="url(#warmLampSpill)" />
                <ellipse cx="365" cy="395" rx="135" ry="145" fill="url(#warmLampSpill)" />
              </g>
            )}

            {/* Pantulan Cahaya CRT ke Bezel, Keyboard & Meja saat Monitor Menyala */}
            <g className="cl-desk-bounce" opacity={isCrtOn ? 0.78 : 0}>
              <ellipse cx="672" cy="335" rx="265" ry="205" fill="url(#crtSpillGlow)" />
              {!isMobileViewport && (
                <ellipse cx="672" cy="615" rx="340" ry="95" fill="url(#crtSpillGlow)" />
              )}
            </g>

            {/* ======================================================= */}
            {/* 1B. JAM WEKER MERAH LIVE ANALOG (WIB REAL-TIME)         */}
            {/* ======================================================= */}
            <g id="vintageAlarmClockLive" transform="translate(525, 107)">
              <title>{`Jam WIB: ${clockParts.hh}:${clockParts.mm}:${clockParts.ss}`}</title>

              {/* Dial krem vintage menggantikan jarum statis bawaan gambar */}
              <circle cx="0" cy="0" r="34" fill="url(#vintageClockDial)" />

              {/* Tick menit & jam */}
              {Array.from({ length: 60 }, (_, idx) => {
                const isMajor = idx % 5 === 0;
                const angle = idx * 6;
                return (
                  <line
                    key={idx}
                    x1="0"
                    y1={isMajor ? -32.2 : -32.4}
                    x2="0"
                    y2={isMajor ? -29.2 : -30.7}
                    stroke="#241e19"
                    strokeWidth={isMajor ? 1.15 : 0.55}
                    strokeOpacity={isMajor ? 0.85 : 0.55}
                    transform={`rotate(${angle})`}
                  />
                );
              })}

              {/* Angka 1 - 12 bergaya serif klasik */}
              {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
                const rad = ((idx * 30 - 90) * Math.PI) / 180;
                const nx = Math.cos(rad) * 23.6;
                const ny = Math.sin(rad) * 23.6;
                return (
                  <text
                    key={num}
                    x={nx.toFixed(2)}
                    y={(ny + 2.6).toFixed(2)}
                    textAnchor="middle"
                    fill="#1f1a16"
                    fontSize="7.4"
                    fontWeight="700"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                  >
                    {num}
                  </text>
                );
              })}

              {/* Jarum Jam */}
              <g transform={`rotate(${clockHourAngle.toFixed(2)})`}>
                <line
                  x1="0"
                  y1="4"
                  x2="0"
                  y2="-15.5"
                  stroke="#161311"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Jarum Menit */}
              <g transform={`rotate(${clockMinuteAngle.toFixed(2)})`}>
                <line
                  x1="0"
                  y1="5"
                  x2="0"
                  y2="-23.5"
                  stroke="#161311"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </g>

              {/* Jarum Detik Merah */}
              <g transform={`rotate(${clockSecondAngle.toFixed(2)})`}>
                <line
                  x1="0"
                  y1="7"
                  x2="0"
                  y2="-26.5"
                  stroke="#9e2020"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </g>

              {/* Pin Poros Tengah */}
              <circle cx="0" cy="0" r="2.8" fill="#181513" />
              <circle cx="-0.5" cy="-0.5" r="0.9" fill="#7d6e5d" />

              {/* Bayangan Bezel Dalam & Kilau Kaca */}
              <circle cx="0" cy="0" r="34" fill="url(#vintageClockShadow)" pointerEvents="none" />
              <path
                d="M -26,-16 A 30,30 0 0 1 20,-24 A 34,20 0 0 0 -26,-16 Z"
                fill="#ffffff"
                fillOpacity="0.14"
                pointerEvents="none"
              />
            </g>

            {/* ======================================================= */}
            {/* 2. VCR DIGITAL VFD DISPLAY + TOMBOL FISIK ON/OFF MUSIK  */}
            {/* ======================================================= */}
            <g id="vcrLiveDisplay" pointerEvents="none">
              <rect
                x="672"
                y="119"
                width="118"
                height="20"
                rx="2"
                fill="#070b11"
                fillOpacity="0.9"
                stroke={isMusicPlaying ? '#00ff66' : 'transparent'}
                strokeOpacity={isMusicPlaying ? 0.35 : 0}
                strokeWidth="1"
              />
              <g filter="url(#ledGlow)">
                <text
                  x="679"
                  y="133"
                  fill={isMusicPlaying ? '#00ff66' : '#ff9e42'}
                  fillOpacity={isMusicPlaying ? 1 : 0.78}
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="0.8"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {isMusicPlaying ? 'PLAY' : 'STOP'}
                </text>
                <text
                  x="728"
                  y="133.5"
                  fill="#6be3ff"
                  fillOpacity={isMusicPlaying ? 1 : 0.65}
                  fontSize="11.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {String(Math.floor(musicCurrentTime / 60)).padStart(2, '0')}
                  <tspan className={isMusicPlaying ? 'cl-vcr-colon' : ''}>:</tspan>
                  {String(Math.floor(musicCurrentTime % 60)).padStart(2, '0')}
                </text>
              </g>
            </g>

            {/* LED Indikator Power Fisik VCR (di atas tombol Power kiri) */}
            <circle
              id="vcrPowerLed"
              cx="616"
              cy="83"
              r="2.2"
              fill={isMusicPlaying ? '#00ff66' : '#2a221d'}
              filter={isMusicPlaying ? 'url(#ledGlow)' : undefined}
              pointerEvents="none"
            />

            {/* Tombol Fisik ON/OFF (Power) di sisi kiri VCR */}
            <g
              id="vcrPowerBtn"
              role="button"
              tabIndex={0}
              className="cl-interactive-btn"
              onClick={handleToggleVcrMusic}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleVcrMusic();
                }
              }}
              aria-label={
                isMusicPlaying
                  ? `Matikan musik ${musicTrack.title}`
                  : `Nyalakan musik ${musicTrack.title}`
              }
            >
              <title>
                {isMusicPlaying
                  ? `Power ON — ${musicTrack.title} (Klik tombol fisik untuk matikan)`
                  : `Power OFF — Klik tombol fisik untuk putar ${musicTrack.title}`}
              </title>
              {/* Area sentuh ekstra untuk mobile */}
              {isMobileViewport && (
                <rect x="594" y="76" width="44" height="34" rx="5" fill="transparent" />
              )}
              <rect
                x="604"
                y="87"
                width="24"
                height="13"
                rx="2"
                fill="transparent"
                stroke={!isMusicPlaying ? '#f5b942' : '#00ff66'}
                strokeOpacity={!isMusicPlaying ? 0.9 : 0.45}
                strokeWidth="1.4"
                className={!isMusicPlaying ? 'cl-power-btn-cue' : ''}
              />
            </g>

            {/* Tombol Fisik Play/Stop di sisi kanan VCR */}
            <g
              id="vcrTransportBtns"
              role="button"
              tabIndex={0}
              className="cl-interactive-btn"
              onClick={handleToggleVcrMusic}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleVcrMusic();
                }
              }}
              aria-label={
                isMusicPlaying
                  ? `Stop musik ${musicTrack.title}`
                  : `Play musik ${musicTrack.title}`
              }
            >
              <title>
                {isMusicPlaying
                  ? `Klik untuk pause ${musicTrack.title}`
                  : `Klik untuk play ${musicTrack.title}`}
              </title>
              {/* Tombol atas kanan (Play/Eject) */}
              <rect x="820" y="88" width="40" height="23" rx="2" fill="transparent" />
              {/* Tombol bawah kanan (Transport Play/Stop) */}
              <rect x="800" y="125" width="60" height="15" rx="2" fill="transparent" />
            </g>

            {/* ======================================================= */}
            {/* 3. LAYAR CRT INTERAKTIF (CALIBRATED TO 3D MONITOR)      */}
            {/* ======================================================= */}
            <g id="crtDisplayTube">
              {/* Lapisan Gelap Dasar Kaca CRT */}
              <path d={CRT_GLASS_PATH} fill="#080c12" fillOpacity={isCrtOn ? 0.96 : 0.48} />

              {/* Tampilan saat Komputer Mati (Klik layar atau tombol power) */}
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
                  <path d={CRT_GLASS_PATH} fill="transparent" />
                  <g transform="translate(672, 318)">
                    <circle
                      cx="0"
                      cy="0"
                      r="22"
                      fill="#101822"
                      fillOpacity="0.82"
                      stroke="#e6a652"
                      strokeOpacity="0.78"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M -6.5,-5.2 A 8.6,8.6 0 1,0 6.5,-5.2"
                      fill="none"
                      stroke="#ffd28a"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="0"
                      y1="-10.5"
                      x2="0"
                      y2="-1.5"
                      stroke="#ffd28a"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </g>
                  <text
                    x="672"
                    y="359"
                    textAnchor="middle"
                    fill="#d8c4a4"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="2.6"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    POWER ON
                  </text>
                </g>
              )}

              {/* Konten Aktif CRT (BIOS POST -> Retro 95 Splash -> Windows 95 Desktop) */}
              <g
                id="crtScreenContent"
                clipPath="url(#crt3dScreenClip)"
                className={`cl-crt-screen-group ${
                  powerState === 'off'
                    ? 'is-off'
                    : powerState === 'booting'
                    ? 'is-booting'
                    : 'is-on'
                }`}
              >
                <g transform="translate(503, 201) scale(0.702, 0.702)">
                  {powerState === 'booting' ? (
                    <foreignObject x="0" y="0" width="480" height="360">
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

                            <div className="text-[10.5px] leading-[1.6] whitespace-pre-wrap pr-16">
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
                    <foreignObject x="0" y="0" width="480" height="360">
                      <div
                        className="cl-win95-desktop cl-crt-bg-flicker select-none"
                        onClick={() => {
                          if (startMenuOpen) setStartMenuOpen(false);
                        }}
                      >
                        {/* Vintage Windows 95 OEM Wallpaper Watermark */}
                        <div
                          className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden pb-6"
                          aria-hidden="true"
                        >
                          <svg
                            width="250"
                            height="155"
                            viewBox="0 0 130 80"
                            shapeRendering="crispEdges"
                            className="opacity-[0.22]"
                          >
                            <rect x="8" y="34" width="4" height="4" fill="#003d3d" />
                            <rect x="16" y="28" width="5" height="5" fill="#003d3d" />
                            <rect x="14" y="42" width="5" height="5" fill="#003d3d" />
                            <rect x="24" y="22" width="6" height="6" fill="#ff3b30" />
                            <rect x="22" y="34" width="6" height="6" fill="#003d3d" />
                            <rect x="26" y="46" width="6" height="6" fill="#0a84ff" />
                            <rect x="34" y="18" width="8" height="8" fill="#ff3b30" />
                            <rect x="34" y="30" width="7" height="7" fill="#003d3d" />
                            <rect x="34" y="42" width="8" height="8" fill="#0a84ff" />
                            <rect x="46" y="14" width="22" height="20" fill="#002b2b" />
                            <rect x="48" y="16" width="18" height="16" fill="#ff3b30" />
                            <rect x="70" y="18" width="22" height="20" fill="#002b2b" />
                            <rect x="72" y="20" width="18" height="16" fill="#34c759" />
                            <rect x="46" y="36" width="22" height="20" fill="#002b2b" />
                            <rect x="48" y="38" width="18" height="16" fill="#0a84ff" />
                            <rect x="70" y="40" width="22" height="20" fill="#002b2b" />
                            <rect x="72" y="42" width="18" height="16" fill="#ffd60a" />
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
                              <div className="cl-win95-window w-[285px]">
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
                                      Opening{' '}
                                      {launching === 'portfolio' ? 'Portfolio' : 'News & Notes'}...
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
                            <span className="font-retro-mono text-[10px]">{clock}</span>
                          </div>
                        </div>
                      </div>
                    </foreignObject>
                  )}
                </g>

                {/* Kursor Panah Piksel Klasik Windows 95 (Desktop Only) */}
                {!isMobileViewport && powerState === 'ready' && (
                  <g
                    ref={crtPixelCursorRef}
                    id="crtPixelCursor"
                    transform="translate(755, 315) scale(0.72)"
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
                )}

                {/* Efek Scanline CRT */}
                <rect
                  x="498"
                  y="196"
                  width="350"
                  height="268"
                  fill="url(#crtScanlines)"
                  className="cl-crt-scan-anim"
                  pointerEvents="none"
                />

                {/* Vignette Cekung Tepi Tabung Kaca */}
                <path d={CRT_GLASS_PATH} fill="url(#crtInnerVignette)" pointerEvents="none" />
              </g>

              {/* Kilau Lengkung Kaca Tabung CRT */}
              <path
                d="M 512,206 Q 672,202 832,206 Q 836,265 831,305 Q 685,260 512,330 Z"
                fill="url(#crtGlassSheen)"
                pointerEvents="none"
              />
            </g>

            {/* ======================================================= */}
            {/* 4. PHYSICAL MONITOR POWER LED & POWER BUTTON HOTSPOT    */}
            {/* ======================================================= */}
            <circle
              id="crtPowerLed"
              cx="794"
              cy="493"
              r="3"
              fill={
                powerState === 'off'
                  ? '#1e242c'
                  : powerState === 'booting' || launching
                  ? '#fbbf24'
                  : '#6bf754'
              }
              filter={powerState !== 'off' ? 'url(#ledGlow)' : undefined}
              className={powerState === 'booting' || launching ? 'cl-led-busy' : ''}
              pointerEvents="none"
            />

            <g
              id="crtPowerBtn"
              role="button"
              tabIndex={0}
              aria-label={isCrtOn ? 'Matikan komputer' : 'Nyalakan komputer'}
              className="cl-interactive-btn"
              onClick={toggleCrtPower}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCrtPower();
                }
              }}
            >
              <title>{isCrtOn ? 'Matikan komputer' : 'Nyalakan komputer'}</title>
              {/* Area sentuh ekstra besar khusus mobile agar mudah ditekan jempol */}
              {isMobileViewport && (
                <rect x="795" y="472" width="48" height="42" rx="6" fill="transparent" />
              )}
              <rect
                x="805"
                y="480"
                width="28"
                height="26"
                rx="3"
                fill="transparent"
                stroke={powerState === 'off' ? '#f5b942' : 'transparent'}
                strokeWidth="1.6"
                className={powerState === 'off' ? 'cl-power-btn-cue' : ''}
              />
            </g>

            {/* ======================================================= */}
            {/* 5. INTERACTIVE DESK HOTSPOTS (WALL SWITCH & KEYBOARD)   */}
            {/* ======================================================= */}
            {!isMobileViewport && (
              /* Sakelar Lampu Dinding Kiri */
              <g
                role="button"
                tabIndex={0}
                aria-label={roomLampOn ? 'Redupkan lampu kamar' : 'Nyalakan lampu kamar'}
                className="cl-interactive-btn"
                onClick={toggleRoomLamp}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleRoomLamp();
                  }
                }}
              >
                <title>{roomLampOn ? 'Klik untuk redupkan lampu kamar' : 'Klik untuk nyalakan lampu kamar'}</title>
                <rect x="92" y="194" width="62" height="92" rx="4" fill="transparent" />
              </g>
            )}

            {/* Area Keyboard Mekanikal 3D Asli (Klik hanya untuk suara mekanikal & efek tekan, tanpa fungsi lain) */}
            <g
              role="button"
              tabIndex={-1}
              aria-label="Keyboard retro mekanikal"
              className="cl-interactive-btn"
              onPointerDown={handleDeskKeyboardDown}
              onPointerUp={handleDeskKeyboardUp}
              onPointerLeave={handleDeskKeyboardUp}
            >
              <title>Klik keyboard mekanikal</title>

              {/* Efek tombol lokal tertekan & riak taktil di titik klik */}
              {kbdPresses.map((press) => (
                <g key={press.id} pointerEvents="none">
                  <rect
                    x={press.x - 13}
                    y={press.y - 9}
                    width="26"
                    height="18"
                    rx="3"
                    fill="#140d08"
                    fillOpacity="0.46"
                    stroke="#f5d5a3"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                    className="cl-kbd-key-flash"
                  />
                  <ellipse
                    cx={press.x}
                    cy={press.y}
                    rx="14"
                    ry="10"
                    fill="none"
                    stroke="#ffe2b0"
                    strokeWidth="1.4"
                    className="cl-kbd-tap-ring"
                  />
                </g>
              ))}

              <polygon
                points="365,612 978,612 1012,742 332,742"
                fill="transparent"
              />
            </g>

            {/* ======================================================= */}
            {/* 6. PARTIKEL DEBU HALUS MELAYANG DI CAHAYA LAMPU         */}
            {/* ======================================================= */}
            <g
              fill="#f8ca8c"
              pointerEvents="none"
              className={`cl-dust-layer ${roomLampOn ? '' : 'is-dimmed'}`}
            >
              <circle className="cl-dust-mote" cx="310" cy="245" r="1.5" style={{ animationDelay: '0s' }} />
              <circle className="cl-dust-mote" cx="425" cy="340" r="1.3" style={{ animationDelay: '2.1s' }} />
              <circle className="cl-dust-mote" cx="935" cy="260" r="1.4" style={{ animationDelay: '1.4s' }} />
              <circle className="cl-dust-mote" cx="275" cy="410" r="1.6" style={{ animationDelay: '3.4s' }} />
            </g>
          </svg>
        </div>
      </main>

      {/* Subtle Bottom Footer Hint */}
      <footer className="fixed bottom-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-6 pb-2.5 pt-1 flex items-center justify-between text-[10px] sm:text-[11px] font-retro-mono text-[#e2ceb2]/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Dual-App Retro OS</span>
      </footer>
    </div>
  );
};

export default ComputerLauncher;
