import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import type { NewsArticle } from '../../types/news';
import { playClick } from '../../templates/retro/retroShared';
import {
  generateIgStoryCard,
  type GeneratedStoryCard,
  type IgStoryTheme,
} from './IgStoryCardGenerator';
import { PixelCheck, PixelClose, PixelShare } from './PixelIcons';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface NewsShareControlsProps {
  article: NewsArticle;
  authorName: string;
  authorTagline: string;
  authorAvatarUrl?: string;
  isCrt?: boolean;
  compact?: boolean;
}

export const NewsShareControls: React.FC<NewsShareControlsProps> = ({
  article,
  authorName,
  authorTagline,
  authorAvatarUrl,
  isCrt = false,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [storyTheme, setStoryTheme] = useState<IgStoryTheme>(isCrt ? 'crt' : 'paper');
  const [generating, setGenerating] = useState(false);
  const [storyCard, setStoryCard] = useState<GeneratedStoryCard | null>(null);
  const [storyCopiedLink, setStoryCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const generationIdRef = useRef(0);

  const articleUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/news/${article.slug}`
      : `#/news/${article.slug}`;

  const renderStoryCardForTheme = (nextTheme: IgStoryTheme) => {
    const reqId = ++generationIdRef.current;
    setStoryTheme(nextTheme);
    setGenerating(true);
    setShareNote(null);

    generateIgStoryCard({
      article,
      authorName,
      authorTagline,
      authorAvatarUrl,
      articleUrl,
      theme: nextTheme,
    })
      .then((res) => {
        if (generationIdRef.current === reqId) setStoryCard(res);
      })
      .catch(() => {
        if (generationIdRef.current === reqId) {
          setShareNote('Gagal membuat kartu Story. Coba ulangi.');
        }
      })
      .finally(() => {
        if (generationIdRef.current === reqId) setGenerating(false);
      });
  };

  useEffect(() => {
    if (!storyModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStoryModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [storyModalOpen]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      playClick();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleCopyStoryLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      playClick();
      setStoryCopiedLink(true);
      window.setTimeout(() => setStoryCopiedLink(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleOpenWhatsApp = () => {
    playClick();
    const text = `*${article.title}*\n\n${article.excerpt}\n\nBaca selengkapnya:\n${articleUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleOpenEmail = () => {
    playClick();
    const subject = article.title;
    const body = `Halo,\n\nSaya ingin berbagi catatan dari ${authorName}:\n"${article.title}"\n\n${article.excerpt}\n\nBaca artikel lengkapnya di sini:\n${articleUrl}`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleDownloadStory = () => {
    if (!storyCard) return;
    playClick();
    const link = document.createElement('a');
    link.href = storyCard.dataUrl;
    link.download = storyCard.filename;
    link.click();
    setShareNote('Kartu Story 9:16 berhasil diunduh! Upload ke Instagram Story lalu tempel Stiker Link.');
  };

  const handleNativeShareStory = async () => {
    if (!storyCard) return;
    playClick();
    const file = new File([storyCard.blob], storyCard.filename, { type: 'image/png' });
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: article.title,
          text: `${article.title} — ${articleUrl}`,
        });
        return;
      } catch {
        // User cancelled or fallback to download
      }
    }
    handleDownloadStory();
  };

  const btnPad = compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs';

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            playClick();
            const initialTheme: IgStoryTheme = isCrt ? 'crt' : 'paper';
            setStoryModalOpen(true);
            renderStoryCardForTheme(initialTheme);
          }}
          className={`mac-btn mac-btn-active ${btnPad} font-retro-mono font-bold`}
          title="Buat Kartu 9:16 untuk Instagram Story"
        >
          <InstagramIcon className="w-3.5 h-3.5" />
          <span>Story IG</span>
        </button>

        <button
          type="button"
          onClick={handleOpenWhatsApp}
          className={`mac-btn ${btnPad} font-retro-mono font-bold`}
          title="Bagikan ke WhatsApp"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleOpenEmail}
          className={`mac-btn ${btnPad} font-retro-mono font-bold`}
          title="Bagikan lewat Email"
        >
          <Mail className="w-3.5 h-3.5 text-amber-600" />
          <span>Email</span>
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className={`mac-btn ${btnPad} font-retro-mono font-bold`}
          title="Salin Tautan Artikel"
        >
          {copied ? (
            <>
              {isCrt ? <PixelCheck className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5 text-emerald-600" />}
              <span>Tersalin!</span>
            </>
          ) : (
            <>
              {isCrt ? <PixelShare className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Salin Link</span>
            </>
          )}
        </button>
      </div>

      {/* IG Story 9:16 Card Generator Modal */}
      {storyModalOpen && (
        <div
          className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          onClick={() => setStoryModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Generator Kartu Instagram Story"
        >
          <div
            className="w-full max-w-2xl mac-window overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mac-titlebar">
              <span className="inline-flex items-center gap-1.5 font-retro-mono text-[11px] font-bold uppercase">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>IG_STORY_CARD.EXE (9:16)</span>
              </span>
              <div className="mac-titlebar-stripes" />
              <button
                type="button"
                onClick={() => setStoryModalOpen(false)}
                className="mac-btn p-1"
                aria-label="Tutup modal Story IG"
              >
                {isCrt ? <PixelClose className="w-4 h-4" /> : <X className="w-4 h-4" />}
              </button>
            </div>

            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[var(--n-paper)]">
              {/* Left: 9:16 Preview */}
              <div className="md:col-span-6 flex justify-center">
                <div className="w-[220px] sm:w-[250px] aspect-[9/16] border-2 border-[var(--n-border)] bg-[var(--n-paper-alt)] shadow-[4px_4px_0_var(--n-shadow)] overflow-hidden flex items-center justify-center">
                  {generating || !storyCard ? (
                    <div className="p-4 text-center space-y-2">
                      <Sparkles className="w-6 h-6 mx-auto animate-pulse text-[var(--n-ink-muted)]" />
                      <p className="font-retro-mono text-xs text-[var(--n-ink-muted)]">
                        Merender kartu 1080×1920...
                      </p>
                    </div>
                  ) : (
                    <img
                      src={storyCard.dataUrl}
                      alt={`Preview IG Story ${article.title}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Right: Theme Picker & Share Actions */}
              <div className="md:col-span-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-retro-display font-black text-lg leading-snug">
                    Kartu Siap Bagikan ke IG Story
                  </h3>
                  <p className="text-xs text-[var(--n-ink-muted)] leading-relaxed">
                    Desain 9:16 HD (1080×1920) dibuat otomatis dari cover, judul, dan ringkasan artikel ini.
                  </p>
                </div>

                {/* Style Toggle */}
                <div className="space-y-1.5">
                  <span className="block font-retro-mono text-[11px] font-bold uppercase text-[var(--n-ink-muted)]">
                    Gaya Kartu Story
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        renderStoryCardForTheme('paper');
                      }}
                      className={`mac-btn px-3 py-2 text-xs font-retro-mono font-bold ${
                        storyTheme === 'paper' ? 'mac-btn-active' : ''
                      }`}
                    >
                      Warm Paper
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        renderStoryCardForTheme('crt');
                      }}
                      className={`mac-btn px-3 py-2 text-xs font-retro-mono font-bold ${
                        storyTheme === 'crt' ? 'mac-btn-active' : ''
                      }`}
                    >
                      Pastel CRT
                    </button>
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    disabled={generating || !storyCard}
                    onClick={handleDownloadStory}
                    className="mac-btn mac-btn-active w-full px-4 py-2.5 text-xs font-retro-mono font-bold disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Gambar PNG (9:16)</span>
                  </button>

                  <button
                    type="button"
                    disabled={generating || !storyCard}
                    onClick={handleNativeShareStory}
                    className="mac-btn w-full px-4 py-2.5 text-xs font-retro-mono font-bold disabled:opacity-50"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share Langsung (HP / IG App)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyStoryLink}
                    className="mac-btn w-full px-4 py-2.5 text-xs font-retro-mono font-bold"
                  >
                    {storyCopiedLink ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Link Tersalin untuk Stiker IG!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Link untuk Stiker Link IG</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3 border border-dashed border-[var(--n-border)]/50 bg-[var(--n-paper-alt)] text-[11px] font-retro-mono text-[var(--n-ink-muted)] leading-relaxed">
                  {shareNote ||
                    'Tips: Di HP tekan "Share Langsung" untuk kirim ke Instagram Stories, atau Download PNG lalu tempel Stiker Link dengan tautan yang disalin.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewsShareControls;
