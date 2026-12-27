import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

export interface MusicTrackConfig {
  title: string;
  artist: string;
  audioSrc: string;
  quotes: string[];
}

export const DEFAULT_MUSIC_TRACK: MusicTrackConfig = {
  title: 'Steelo',
  artist: '702 ft. Missy Elliott',
  audioSrc: '/music/702-steelo.mp3',
  quotes: [
    'Classic 1996 90s R&B groove on deck...',
    'Late-night CRT glow and 90s cassette tapes.',
    'Step into the rhythm, feel the Steelo vibe...',
    'Smooth beats straight from the retro VCR deck.',
    'Pure 90s nostalgia spinning in the background.',
  ],
};

interface MusicContextValue {
  track: MusicTrackConfig;
  isPlaying: boolean;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  seek: (seconds: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(278); // ~4:38 fallback until metadata loads

  useEffect(() => {
    const audio = new Audio(DEFAULT_MUSIC_TRACK.audioSrc);
    audio.loop = true;
    audio.preload = 'metadata';
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audioRef.current = null;
    };
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch((err) => {
        console.warn('Audio playback waiting for user gesture:', err);
      });
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch((err) => {
        console.warn('Audio playback waiting for user gesture:', err);
      });
    } else {
      audio.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio || !duration) return;
      const clamped = Math.min(duration, Math.max(0, seconds));
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration]
  );

  return (
    <MusicContext.Provider
      value={{
        track: DEFAULT_MUSIC_TRACK,
        isPlaying,
        isMuted,
        currentTime,
        duration,
        play,
        pause,
        togglePlay,
        toggleMute,
        seek,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return ctx;
}
