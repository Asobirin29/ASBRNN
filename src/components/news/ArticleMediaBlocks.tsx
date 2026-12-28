import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from 'lucide-react';
import {
  getArticleBlocks,
  type NewsArticle,
  type NewsCarouselSlide,
  type NewsContentBlock,
} from '../../types/news';
import { playClick } from '../../templates/retro/retroShared';
import { RetroMarkdown } from './RetroMarkdown';
import { PixelClose } from './PixelIcons';

interface LightboxState {
  slides: NewsCarouselSlide[];
  index: number;
  title?: string;
}

interface ArticleCarouselBlockProps {
  title?: string;
  slides: NewsCarouselSlide[];
  isCrt?: boolean;
  onOpenLightbox: (slides: NewsCarouselSlide[], index: number, title?: string) => void;
}

const ArticleCarouselBlock: React.FC<ArticleCarouselBlockProps> = ({
  title,
  slides,
  isCrt = false,
  onOpenLightbox,
}) => {
  const validSlides = slides.filter((s) => Boolean(s.imageUrl?.trim()));
  const [activeIndex, setActiveIndex] = useState(0);

  if (validSlides.length === 0) return null;

  const safeIndex = Math.min(activeIndex, validSlides.length - 1);
  const current = validSlides[safeIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    setActiveIndex((prev) => (prev - 1 + validSlides.length) % validSlides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    setActiveIndex((prev) => (prev + 1) % validSlides.length);
  };

  return (
    <section className="my-7 mac-window overflow-hidden" aria-label={title || 'Galeri gambar artikel'}>
      {/* Retro Window Titlebar */}
      <div className="mac-titlebar">
        <span className="inline-flex items-center gap-1.5 font-retro-mono text-[10px] font-bold uppercase text-[var(--n-ink-muted)] shrink-0">
          <Images className="w-3.5 h-3.5" />
          <span>{title?.trim() || 'GALLERY_CAROUSEL.EXE'}</span>
        </span>
        <div className="mac-titlebar-stripes" />
        <span className="font-retro-mono text-[10px] font-bold px-2 py-0.5 border border-[var(--n-border)] bg-[var(--n-paper)] shrink-0">
          {safeIndex + 1} / {validSlides.length}
        </span>
      </div>

      {/* Main Slide Frame */}
      <div className="relative bg-[var(--n-paper-alt)] border-b-2 border-[var(--n-border)] group">
        <button
          type="button"
          onClick={() => {
            playClick();
            onOpenLightbox(validSlides, safeIndex, title);
          }}
          className="block w-full text-left cursor-zoom-in focus:outline-none"
          title="Klik untuk memperbesar gambar"
        >
          <div className="w-full aspect-[16/10] max-h-[440px] flex items-center justify-center bg-black/5 overflow-hidden">
            <img
              src={current.imageUrl}
              alt={current.caption || title || `Slide ${safeIndex + 1}`}
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>
        </button>

        {/* Zoom Badge */}
        <button
          type="button"
          onClick={() => {
            playClick();
            onOpenLightbox(validSlides, safeIndex, title);
          }}
          className="mac-btn px-2.5 py-1 text-[11px] font-retro-mono font-bold absolute top-3 right-3 opacity-90 hover:opacity-100"
          title="Perbesar gambar (Lightbox)"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Perbesar</span>
        </button>

        {/* Prev / Next Controls */}
        {validSlides.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Slide sebelumnya"
              className="mac-btn p-2 absolute left-3 top-1/2 -translate-y-1/2"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Slide berikutnya"
              className="mac-btn p-2 absolute right-3 top-1/2 -translate-y-1/2"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Caption & Thumbnail Strip */}
      <div className="p-3.5 sm:p-4 bg-[var(--n-paper)] space-y-3">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs sm:text-sm font-retro-mono text-[var(--n-ink)] leading-relaxed">
            {current.caption?.trim() ? (
              current.caption
            ) : (
              <span className="text-[var(--n-ink-muted)]">
                Gambar {safeIndex + 1} dari {validSlides.length} — klik gambar untuk memperbesar.
              </span>
            )}
          </p>
        </div>

        {validSlides.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {validSlides.map((slide, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={slide.id || idx}
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveIndex(idx);
                  }}
                  aria-label={`Lihat slide ${idx + 1}`}
                  className={`relative shrink-0 w-16 h-11 overflow-hidden border-2 transition-all cursor-pointer ${
                    active
                      ? isCrt
                        ? 'border-[#4a3b52] ring-2 ring-[#ffb8a1] -translate-y-0.5'
                        : 'border-[var(--n-ink)] ring-2 ring-[var(--n-accent)] -translate-y-0.5'
                      : 'border-[var(--n-border)]/45 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={slide.imageUrl}
                    alt={slide.caption || `Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 px-1 text-[9px] font-retro-mono font-bold bg-black/75 text-white">
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

interface ArticleBlocksRendererProps {
  article: Pick<NewsArticle, 'content' | 'blocks'>;
  isCrt?: boolean;
}

export const ArticleBlocksRenderer: React.FC<ArticleBlocksRendererProps> = ({
  article,
  isCrt = false,
}) => {
  const blocks = getArticleBlocks(article);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const prevLightbox = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.slides.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.slides.length) % prev.slides.length,
      };
    });
  }, []);

  const nextLightbox = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.slides.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.slides.length,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, closeLightbox, prevLightbox, nextLightbox]);

  const openLightbox = (slides: NewsCarouselSlide[], index: number, title?: string) => {
    setLightbox({ slides, index, title });
  };

  const renderBlock = (block: NewsContentBlock, idx: number) => {
    if (block.type === 'text') {
      if (!block.markdown.trim()) return null;
      return <RetroMarkdown key={block.id || `text-${idx}`} content={block.markdown} isCrt={isCrt} />;
    }

    if (block.type === 'image') {
      if (!block.imageUrl?.trim()) return null;
      const singleSlide: NewsCarouselSlide[] = [
        { id: block.id || `img-${idx}`, imageUrl: block.imageUrl, caption: block.caption },
      ];
      return (
        <figure key={block.id || `img-${idx}`} className="my-7">
          <div className="mac-window-subtle overflow-hidden">
            <div className="relative bg-[var(--n-paper-alt)] group">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  openLightbox(singleSlide, 0);
                }}
                className="block w-full cursor-zoom-in focus:outline-none"
                title="Klik untuk memperbesar gambar"
              >
                <img
                  src={block.imageUrl}
                  alt={block.caption || 'Ilustrasi artikel'}
                  className="w-full h-auto max-h-[480px] object-contain mx-auto"
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  openLightbox(singleSlide, 0);
                }}
                className="mac-btn px-2 py-1 text-[11px] font-retro-mono font-bold absolute top-3 right-3 opacity-90 hover:opacity-100"
                title="Perbesar gambar"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
            {block.caption?.trim() && (
              <figcaption className="px-4 py-2.5 border-t-2 border-[var(--n-border)] text-xs sm:text-sm font-retro-mono text-[var(--n-ink-muted)] bg-[var(--n-paper)]">
                {block.caption}
              </figcaption>
            )}
          </div>
        </figure>
      );
    }

    return (
      <ArticleCarouselBlock
        key={block.id || `carousel-${idx}`}
        title={block.title}
        slides={block.slides}
        isCrt={isCrt}
        onOpenLightbox={openLightbox}
      />
    );
  };

  const activeLightboxSlide = lightbox ? lightbox.slides[lightbox.index] : null;

  return (
    <>
      <div className="space-y-2">{blocks.map((block, idx) => renderBlock(block, idx))}</div>

      {/* Lightbox Overlay */}
      {lightbox && activeLightboxSlide && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Preview gambar artikel"
        >
          <div
            className="w-full max-w-5xl mac-window overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mac-titlebar">
              <span className="font-retro-mono text-[11px] font-bold uppercase truncate">
                {lightbox.title?.trim() || 'IMAGE_VIEWER.EXE'} ({lightbox.index + 1}/{lightbox.slides.length})
              </span>
              <div className="mac-titlebar-stripes" />
              <button
                type="button"
                onClick={closeLightbox}
                className="mac-btn p-1"
                aria-label="Tutup preview"
              >
                {isCrt ? <PixelClose className="w-4 h-4" /> : <X className="w-4 h-4" />}
              </button>
            </div>

            <div className="relative bg-[#111318] flex items-center justify-center max-h-[75vh] min-h-[260px]">
              <img
                src={activeLightboxSlide.imageUrl}
                alt={activeLightboxSlide.caption || 'Preview'}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {lightbox.slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevLightbox}
                    className="mac-btn p-2.5 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-label="Gambar sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextLightbox}
                    className="mac-btn p-2.5 absolute right-3 top-1/2 -translate-y-1/2"
                    aria-label="Gambar berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {activeLightboxSlide.caption?.trim() && (
              <div className="p-3.5 sm:p-4 border-t-2 border-[var(--n-border)] bg-[var(--n-paper)] text-xs sm:text-sm font-retro-mono text-[var(--n-ink)]">
                {activeLightboxSlide.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ArticleBlocksRenderer;
