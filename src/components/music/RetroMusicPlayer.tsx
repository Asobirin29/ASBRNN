import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import { useMusic } from '../../context/MusicContext';
import './retro-music-player.css';

function formatTime(secs: number): string {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export interface RetroMusicPlayerProps {
  /** Lift player above the fixed bottom taskbar when viewing the Retro Desktop portfolio */
  hasBottomTaskbar?: boolean;
  /** Hide visually (e.g. on Admin route or Launcher before music starts) without unmounting */
  hidden?: boolean;
}

export const RetroMusicPlayer: React.FC<RetroMusicPlayerProps> = ({
  hasBottomTaskbar = false,
  hidden = false,
}) => {
  const { profile } = usePortfolioData();
  const {
    track,
    isPlaying,
    isMuted,
    currentTime,
    duration,
    pause,
    togglePlay,
    toggleMute,
    seek,
  } = useMusic();

  const quoteFadeTimerRef = useRef<number | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isQuoteFading, setIsQuoteFading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  // Automatically reopen player UI if music starts playing from another trigger (e.g. Launcher MP3 icon)
  useEffect(() => {
    if (isPlaying && isClosed) {
      setIsClosed(false);
    }
  }, [isPlaying, isClosed]);

  // Rotate lyric quotes every 4.5s while playing (matches Faendita behavior)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setIsQuoteFading(true);
      quoteFadeTimerRef.current = window.setTimeout(() => {
        setQuoteIndex((prev) => (prev + 1) % track.quotes.length);
        setIsQuoteFading(false);
      }, 280);
    }, 4500);

    return () => {
      window.clearInterval(interval);
      if (quoteFadeTimerRef.current !== null) {
        window.clearTimeout(quoteFadeTimerRef.current);
      }
    };
  }, [isPlaying, track.quotes.length]);

  const handleSeek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      seek(ratio * duration);
    },
    [duration, seek]
  );

  const handleClose = useCallback(() => {
    pause();
    setIsClosed(true);
  }, [pause]);

  const handleReopen = useCallback(() => {
    setIsClosed(false);
    setIsMinimized(false);
  }, []);

  if (hidden) {
    return null;
  }

  if (isClosed) {
    return (
      <button
        type="button"
        onClick={handleReopen}
        className={`retro-media-reopen-btn ${hasBottomTaskbar ? 'has-taskbar' : ''}`}
        aria-label="Open Media Player"
        title="Buka MEDIA_PLAYER.EXE"
      >
        <span>▶</span>
        <span>MEDIA_PLAYER.EXE</span>
      </button>
    );
  }

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const coverSrc = profile.avatarUrl || '/avatar.svg';

  return (
    <aside
      id="retro-media-player"
      className={`retro-media-player ${hasBottomTaskbar ? 'has-taskbar' : ''} ${
        isMinimized ? 'is-minimized' : ''
      }`}
      aria-label="Audio Player"
    >
      {/* Classic Win95 Titlebar */}
      <div className="retro-media-titlebar">
        <div className="retro-media-titlebar-left">
          <span aria-hidden="true">{isPlaying ? '♫' : '▶'}</span>
          <span>MEDIA_PLAYER.EXE</span>
        </div>
        <div className="retro-media-titlebar-controls">
          <button
            type="button"
            className="retro-media-ctrl-btn"
            onClick={() => setIsMinimized((prev) => !prev)}
            aria-label={isMinimized ? 'Restore Media Player' : 'Minimize Media Player'}
            title={isMinimized ? 'Restore' : 'Minimize'}
          >
            {isMinimized ? '□' : '_'}
          </button>
          <button
            type="button"
            className="retro-media-ctrl-btn"
            onClick={handleClose}
            aria-label="Close Media Player"
            title="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {isMinimized ? (
        <div className="retro-media-mini-bar">
          <div className="retro-media-mini-track" title={`${track.title} — ${track.artist}`}>
            {isPlaying ? '▶ ' : '❚❚ '}
            {track.title}
          </div>
          <button
            type="button"
            onClick={togglePlay}
            className="retro-media-btn"
            aria-label={isPlaying ? 'Pause Audio' : 'Play Audio'}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
        </div>
      ) : (
        <div className="retro-media-well">
          {/* Top Row: Album Cover + Green CRT LCD */}
          <div className="retro-media-top-row">
            <div className={`retro-media-cover-box ${isPlaying ? 'spinning' : ''}`}>
              <img
                src={coverSrc}
                alt={`${track.title} Cover`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/avatar.svg';
                }}
              />
            </div>

            <div className="retro-media-lcd">
              <div className="retro-media-lcd-title">{track.title}</div>
              <div className="retro-media-lcd-artist">{track.artist}</div>
              <div className={`retro-media-lcd-quote ${isQuoteFading ? 'is-fading' : ''}`}>
                &ldquo;{track.quotes[quoteIndex]}&rdquo;
              </div>
            </div>
          </div>

          {/* Progress Bar Tray (clickable to seek) */}
          <div className="retro-media-progress-tray">
            <div
              className="retro-media-progress-well"
              onClick={handleSeek}
              role="slider"
              aria-label="Audio progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  seek(currentTime + 5);
                } else if (e.key === 'ArrowLeft') {
                  seek(currentTime - 5);
                }
              }}
            >
              <div
                className="retro-media-progress-bar"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Controls Row */}
          <div className="retro-media-controls-row">
            <span className="retro-media-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            <div className="retro-media-btn-group">
              <button
                type="button"
                onClick={toggleMute}
                className={`retro-media-btn retro-media-btn-mute ${isMuted ? 'is-active' : ''}`}
                aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? '🔇' : '🔊'}
              </button>

              <button
                type="button"
                onClick={togglePlay}
                className="retro-media-btn"
                aria-label={isPlaying ? 'Pause Audio' : 'Play Audio'}
              >
                <span>{isPlaying ? '❚❚ PAUSE' : '▶ PLAY'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default RetroMusicPlayer;
