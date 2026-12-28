import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Heart,
  Images,
  Monitor,
  Moon,
  Newspaper,
  Search,
  Sparkles,
  Tag,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useNewsData } from '../../context/NewsDataContext';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import {
  NEWS_CATEGORY_META,
  calculateReadingTime,
  getArticleMediaCount,
  type NewsArticle,
  type NewsCategory,
} from '../../types/news';
import {
  isSoundMuted,
  playClick,
  playDiskClick,
  setSoundMuted,
} from '../../templates/retro/retroShared';
import { ArticleBlocksRenderer } from './ArticleMediaBlocks';
import { NewsShareControls } from './NewsShareControls';
import {
  PixelArrowLeft,
  PixelArrowUpRight,
  PixelBookOpen,
  PixelCalendar,
  PixelClock,
  PixelClose,
  PixelHeart,
  PixelMonitor,
  PixelNewspaper,
  PixelSearch,
  PixelSparkles,
  PixelSun,
  PixelTag,
  PixelVolume2,
  PixelVolumeX,
} from './PixelIcons';
import './news-editorial.css';

const NEWS_THEME_KEY = 'asbrnn:news-theme';

interface NewsJournalAppProps {
  activeSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onNavigateToComputer: () => void;
  onNavigateToPortfolio: () => void;
}

function formatDateId(dateStr: string): string {
  if (!dateStr) return 'Baru';
  const parsed = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getCategoryBadgeClasses(category: NewsCategory, isDark: boolean): string {
  if (category === 'pengalaman') {
    return isDark
      ? 'bg-[#a8e6cf] text-[#4a3b52] border-[#4a3b52] border-2 news-pixel-label'
      : 'bg-blue-100 text-blue-900 border-blue-900';
  }
  if (category === 'cerita') {
    return isDark
      ? 'bg-[#ffd89b] text-[#4a3b52] border-[#4a3b52] border-2 news-pixel-label'
      : 'bg-amber-100 text-amber-900 border-amber-900';
  }
  return isDark
    ? 'bg-[#e8d5f2] text-[#4a3b52] border-[#4a3b52] border-2 news-pixel-label'
    : 'bg-emerald-100 text-emerald-900 border-emerald-900';
}

const ArticleCover: React.FC<{
  article: NewsArticle;
  tall?: boolean;
  isCrt?: boolean;
}> = ({ article, tall = false, isCrt = false }) => {
  const heightClass = tall ? 'h-56 sm:h-full min-h-[220px]' : 'h-44';

  if (article.coverImage) {
    return (
      <div className={`${heightClass} w-full overflow-hidden border-b-2 sm:border-b-0 border-[var(--n-border)] bg-black/10`}>
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const meta = NEWS_CATEGORY_META[article.category];
  return (
    <div
      className={`${heightClass} w-full news-cover-pattern-${article.category} p-5 flex flex-col justify-between ${
        isCrt ? 'text-[#4a3b52]' : 'text-white'
      } relative overflow-hidden`}
    >
      <div className="flex items-center justify-between font-retro-mono text-[10px] uppercase tracking-widest">
        <span
          className={
            isCrt
              ? 'px-2 py-1 bg-[#faf3fd] border-2 border-[#4a3b52] text-[#4a3b52] news-pixel-label'
              : 'px-2 py-0.5 bg-black/45 border border-white/30 opacity-90'
          }
        >
          {meta.diskCode}
        </span>
        <span className={isCrt ? 'px-2 py-0.5 bg-[#faf3fd] border-2 border-[#4a3b52] font-bold' : 'opacity-90'}>
          {formatDateId(article.publishedAt)}
        </span>
      </div>

      <div className="space-y-2">
        <div
          className={
            isCrt
              ? 'inline-block px-2 py-0.5 bg-[#faf3fd] border-2 border-[#4a3b52] text-[#4a3b52] news-pixel-label uppercase'
              : 'font-retro-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/90'
          }
        >
          {meta.label}
        </div>
        <p
          className={
            isCrt
              ? 'font-retro-display text-xs sm:text-sm leading-relaxed line-clamp-3 bg-[#faf3fd]/95 border-2 border-[#4a3b52] p-2.5 text-[#4a3b52]'
              : 'font-retro-display font-black text-lg sm:text-xl leading-tight line-clamp-3 drop-shadow'
          }
        >
          {article.title}
        </p>
      </div>
    </div>
  );
};

function readNewsSlugFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  if (!hash.startsWith('#/news/')) return null;
  try {
    return decodeURIComponent(hash.slice('#/news/'.length)).replace(/\/+$/, '') || null;
  } catch {
    return hash.slice('#/news/'.length).replace(/\/+$/, '') || null;
  }
}

export const NewsJournalApp: React.FC<NewsJournalAppProps> = ({
  activeSlug,
  onSelectArticle,
  onNavigateToComputer,
  onNavigateToPortfolio,
}) => {
  const { profile } = usePortfolioData();
  const {
    publishedArticles,
    isArticleLiked,
    toggleArticleLike,
    getArticleLikeCount,
  } = useNewsData();

  const [theme, setTheme] = useState<'paper' | 'dark'>(() => {
    try {
      return localStorage.getItem(NEWS_THEME_KEY) === 'dark' ? 'dark' : 'paper';
    } catch {
      return 'paper';
    }
  });
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [categoryFilter, setCategoryFilter] = useState<NewsCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [readProgress, setReadProgress] = useState(0);
  const [hashSlug, setHashSlug] = useState<string | null>(() => readNewsSlugFromHash());

  useEffect(() => {
    const syncHash = () => setHashSlug(readNewsSlugFromHash());
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  const isDark = theme === 'dark';

  const resolvedSlug = activeSlug || hashSlug;

  const activeArticle = useMemo(() => {
    if (!resolvedSlug) return null;
    return publishedArticles.find((a) => a.slug === resolvedSlug) ?? null;
  }, [resolvedSlug, publishedArticles]);

  // Scroll to top when switching between list and article reader
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [resolvedSlug]);

  // Reading progress indicator inside article view
  useEffect(() => {
    if (!activeArticle) return;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const raf = window.requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, [activeArticle]);

  // Sync document title for News & Notes
  useEffect(() => {
    if (activeArticle) {
      document.title = `${activeArticle.title} — News & Notes | ${profile.name}`;
    } else {
      document.title = `News & Notes — ${profile.name}`;
    }
  }, [activeArticle, profile.name]);

  const toggleTheme = () => {
    const next = theme === 'paper' ? 'dark' : 'paper';
    setTheme(next);
    playClick();
    try {
      localStorage.setItem(NEWS_THEME_KEY, next);
    } catch {
      // ignore
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playDiskClick();
  };

  const handleOpenArticle = (slug: string) => {
    playDiskClick();
    onSelectArticle(slug);
  };

  const handleLikeClick = (id: string) => {
    playClick();
    toggleArticleLike(id);
  };

  // Filtered articles for index view
  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedArticles.filter((article) => {
      const matchCategory =
        categoryFilter === 'all' || article.category === categoryFilter;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [publishedArticles, categoryFilter, searchQuery]);

  // Featured article shown prominently when on 'all' without active search
  const showFeaturedBanner =
    categoryFilter === 'all' && searchQuery.trim() === '' && filteredArticles.length > 0;
  const featuredArticle = showFeaturedBanner
    ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
    : null;
  const listArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

  // Related articles for reader view
  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const others = publishedArticles.filter((a) => a.id !== activeArticle.id);
    const sameCategory = others.filter((a) => a.category === activeArticle.category);
    const differentCategory = others.filter((a) => a.category !== activeArticle.category);
    return [...sameCategory, ...differentCategory].slice(0, 3);
  }, [activeArticle, publishedArticles]);

  const categoryCounts = useMemo(
    () => ({
      all: publishedArticles.length,
      pengalaman: publishedArticles.filter((a) => a.category === 'pengalaman').length,
      cerita: publishedArticles.filter((a) => a.category === 'cerita').length,
      tips: publishedArticles.filter((a) => a.category === 'tips').length,
    }),
    [publishedArticles]
  );

  return (
    <div className="news-root" data-news-theme={theme}>
      {/* ================= CLASSIC MAC TOP MENUBAR ================= */}
      <header className="sticky top-0 z-50 bg-[var(--n-menubar)] border-b-2 border-[var(--n-border)]">
        {/* Reading progress strip when inside an article */}
        {activeArticle && (
          <div
            className="h-1 bg-[var(--n-accent)] transition-[width] duration-75"
            style={{ width: `${readProgress}%` }}
          />
        )}

        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
          {/* Left: Branding & Program Switchers */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                playClick();
                onSelectArticle(null);
              }}
              className="flex items-center gap-2 text-left cursor-pointer group shrink-0"
              title="Halaman Utama News & Notes"
            >
              <span
                className={`w-7 h-7 border-2 border-[var(--n-border)] flex items-center justify-center shrink-0 ${
                  isDark ? 'bg-[#a8e6cf] text-[#4a3b52]' : 'bg-[var(--n-ink)] text-[var(--n-paper)]'
                }`}
              >
                {isDark ? <PixelNewspaper className="w-4 h-4" /> : <Newspaper className="w-4 h-4" />}
              </span>
              <div className="leading-none">
                <span className="news-brand-title font-retro-display font-black text-sm sm:text-base tracking-tight block">
                  NEWS &amp; NOTES
                </span>
                <span className="news-brand-sub font-retro-mono text-[9px] uppercase text-[var(--n-ink-muted)] hidden sm:block">
                  NEWS_JOURNAL.EXE
                </span>
              </div>
            </button>

            <span className="h-5 w-[2px] bg-[var(--n-border)] opacity-30 hidden sm:inline-block" />

            {/* Quick Navigation: Back to Computer + Jump to Portfolio */}
            <nav className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playDiskClick();
                  onNavigateToComputer();
                }}
                className="mac-btn px-2 sm:px-2.5 py-1 text-[11px] font-retro-mono font-bold"
                title="Kembali ke Meja Komputer Awal"
              >
                {isDark ? <PixelMonitor className="w-4 h-4" /> : <Monitor className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Komputer</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playDiskClick();
                  onNavigateToPortfolio();
                }}
                className="mac-btn px-2 sm:px-2.5 py-1 text-[11px] font-retro-mono font-bold"
                title="Pindah ke Aplikasi Portfolio"
              >
                <span>Portfolio</span>
                {isDark ? <PixelArrowUpRight className="w-4 h-4" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
              </button>
            </nav>
          </div>

          {/* Right: Reading Mode Toggle + Sound Mute */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="mac-btn px-2.5 py-1 text-[11px] font-retro-mono font-bold"
              title={isDark ? 'Ganti ke Warm Paper (Terang)' : 'Ganti ke Tampilan CRT (Soft-Brutalist)'}
            >
              {isDark ? (
                <>
                  <PixelSun className="w-4 h-4 text-[#4a3b52]" />
                  <span className="hidden md:inline">Warm Paper</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">CRT Mode</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="mac-btn p-1.5"
              title={muted ? 'Nyalakan efek suara' : 'Matikan efek suara'}
              aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
            >
              {muted ? (
                isDark ? (
                  <PixelVolumeX className="w-4 h-4 text-[#4a3b52]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-rose-500" />
                )
              ) : isDark ? (
                <PixelVolume2 className="w-4 h-4 text-[#4a3b52]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT AREA ================= */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
        {resolvedSlug ? (
          activeArticle ? (
            /* ================= FULL ARTICLE READER VIEW ================= */
            <div className="max-w-3xl mx-auto space-y-8">
              {/* Back & Breadcrumb Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onSelectArticle(null);
                  }}
                  className="mac-btn px-3 py-1.5 text-xs font-retro-mono font-bold"
                >
                  {isDark ? <PixelArrowLeft className="w-4 h-4" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                  <span>Kembali ke Daftar Artikel</span>
                </button>

                <span className="font-retro-mono text-[11px] text-[var(--n-ink-muted)] uppercase">
                  {NEWS_CATEGORY_META[activeArticle.category].diskCode} •{' '}
                  {formatDateId(activeArticle.publishedAt)}
                </span>
              </div>

              {/* Classic Mac Document Window */}
              <article className="mac-window">
                <div className="mac-titlebar">
                  <div className="w-3 h-3 border-2 border-[var(--n-border)] bg-[var(--n-paper)] shrink-0" />
                  <div className="mac-titlebar-stripes" />
                  <span className="mac-titlebar-label">
                    READER.DOC — {NEWS_CATEGORY_META[activeArticle.category].label}
                  </span>
                  <div className="mac-titlebar-stripes" />
                  <div className="w-3 h-3 shrink-0" />
                </div>

                {/* Article Header */}
                <div className="p-5 sm:p-8 md:p-10 border-b-2 border-[var(--n-border)] space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-retro-mono">
                    <span
                      className={`px-2.5 py-0.5 border font-bold uppercase tracking-wider ${getCategoryBadgeClasses(
                        activeArticle.category,
                        isDark
                      )}`}
                    >
                      {NEWS_CATEGORY_META[activeArticle.category].label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--n-ink-muted)]">
                      {isDark ? <PixelCalendar className="w-4 h-4" /> : <Calendar className="w-3.5 h-3.5" />}
                      {formatDateId(activeArticle.publishedAt)}
                    </span>
                    <span className="text-[var(--n-ink-muted)]">•</span>
                    <span className="inline-flex items-center gap-1 text-[var(--n-ink-muted)]">
                      {isDark ? <PixelClock className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
                      {activeArticle.readingTimeMinutes || calculateReadingTime(activeArticle)}{' '}
                      mnt baca
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h1 className="font-retro-display font-black text-2xl sm:text-4xl leading-tight tracking-tight">
                      {activeArticle.title}
                    </h1>
                    {activeArticle.subtitle && (
                      <p className="text-base sm:text-lg text-[var(--n-ink-muted)] leading-relaxed">
                        {activeArticle.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Author Strip + Quick Share */}
                  <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--n-border)]/40">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={profile.avatarUrl || '/avatar.svg'}
                        alt={profile.name}
                        className="w-9 h-9 object-cover border-2 border-[var(--n-border)] bg-[var(--n-paper-alt)]"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/avatar.svg';
                        }}
                      />
                      <div className="leading-tight">
                        <div className="text-sm font-bold">{profile.name}</div>
                        <div className="font-retro-mono text-[11px] text-[var(--n-ink-muted)]">
                          {profile.tagline}
                        </div>
                      </div>
                    </div>

                    <NewsShareControls
                      article={activeArticle}
                      authorName={profile.name}
                      authorTagline={profile.tagline}
                      authorAvatarUrl={profile.avatarUrl}
                      isCrt={isDark}
                      compact
                    />
                  </div>
                </div>

                {/* Optional Cover Image */}
                {activeArticle.coverImage && (
                  <div className="p-4 sm:p-6 bg-[var(--n-paper-alt)] border-b-2 border-[var(--n-border)]">
                    <div className="border-2 border-[var(--n-border)] overflow-hidden">
                      <img
                        src={activeArticle.coverImage}
                        alt={activeArticle.title}
                        className="w-full max-h-[420px] object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Rich Article Blocks (Text + Image + Carousel) */}
                <div className="p-5 sm:p-8 md:p-10">
                  <ArticleBlocksRenderer article={activeArticle} isCrt={isDark} />

                  {/* Tags */}
                  {activeArticle.tags.length > 0 && (
                    <div className="mt-8 pt-5 border-t-2 border-dashed border-[var(--n-border)]/35 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 font-retro-mono text-xs font-bold text-[var(--n-ink-muted)] mr-1">
                        {isDark ? <PixelTag className="w-4 h-4" /> : <Tag className="w-3.5 h-3.5" />}
                        TAGS:
                      </span>
                      {activeArticle.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            setSearchQuery(tag);
                            setCategoryFilter('all');
                            onSelectArticle(null);
                          }}
                          className="px-2.5 py-0.5 text-xs font-retro-mono border border-[var(--n-border)] bg-[var(--n-paper-alt)] hover:bg-[var(--n-ink)] hover:text-[var(--n-paper)] transition-colors cursor-pointer"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Reader Appreciation & Share Footer Bar */}
                  <div className="mt-7 p-4 sm:p-5 bg-[var(--n-paper-alt)] border-2 border-[var(--n-border)] space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="font-retro-display font-bold text-sm">
                          Suka dengan tulisan ini?
                        </div>
                        <p className="text-xs text-[var(--n-ink-muted)]">
                          Beri apresiasi atau bagikan ke Instagram Story, WhatsApp, dan Email.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLikeClick(activeArticle.id)}
                        className={`mac-btn px-3.5 py-2 text-xs font-retro-mono font-bold shrink-0 ${
                          isArticleLiked(activeArticle.id)
                            ? isDark
                              ? '!bg-[#ffb8a1] !text-[#4a3b52] !border-[#4a3b52]'
                              : '!bg-rose-600 !text-white !border-rose-900'
                            : ''
                        }`}
                        aria-pressed={isArticleLiked(activeArticle.id)}
                      >
                        {isDark ? (
                          <PixelHeart
                            className="w-4 h-4"
                            filled={isArticleLiked(activeArticle.id)}
                          />
                        ) : (
                          <Heart
                            className={`w-4 h-4 ${
                              isArticleLiked(activeArticle.id) ? 'fill-current' : ''
                            }`}
                          />
                        )}
                        <span>
                          {isArticleLiked(activeArticle.id) ? 'Diapresiasi' : 'Apresiasi'} (
                          {getArticleLikeCount(activeArticle.id)})
                        </span>
                      </button>
                    </div>

                    <div className="pt-3 border-t border-dashed border-[var(--n-border)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <span className="font-retro-mono text-[11px] font-bold uppercase text-[var(--n-ink-muted)]">
                        Bagikan Artikel:
                      </span>
                      <NewsShareControls
                        article={activeArticle}
                        authorName={profile.name}
                        authorTagline={profile.tagline}
                        authorAvatarUrl={profile.avatarUrl}
                        isCrt={isDark}
                      />
                    </div>
                  </div>
                </div>
              </article>

              {/* Related Articles ("Artikel Lainnya") */}
              {relatedArticles.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-retro-display font-black text-lg sm:text-xl uppercase tracking-tight">
                      Artikel Lainnya
                    </h2>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(null)}
                      className="font-retro-mono text-xs underline underline-offset-4 cursor-pointer"
                    >
                      Lihat semua →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedArticles.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => handleOpenArticle(rel.slug)}
                        className="mac-article-card text-left p-4 flex flex-col justify-between gap-3 cursor-pointer"
                      >
                        <div className="space-y-2">
                          <span
                            className={`inline-block px-2 py-0.5 text-[10px] font-retro-mono font-bold uppercase border ${getCategoryBadgeClasses(
                              rel.category,
                              isDark
                            )}`}
                          >
                            {NEWS_CATEGORY_META[rel.category].label}
                          </span>
                          <h3 className="font-retro-display font-bold text-sm leading-snug line-clamp-3">
                            {rel.title}
                          </h3>
                        </div>

                        <div className="pt-2 border-t border-dashed border-[var(--n-border)]/35 flex items-center justify-between text-[11px] font-retro-mono text-[var(--n-ink-muted)]">
                          <span>{formatDateId(rel.publishedAt)}</span>
                          <span>
                            {rel.readingTimeMinutes || calculateReadingTime(rel)} mnt
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Author Promo Window -> Portfolio */}
              <section className="mac-window-subtle p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-retro-mono text-[11px] uppercase tracking-wider text-[var(--n-ink-muted)]">
                    DITULIS OLEH {profile.name.toUpperCase()}
                  </div>
                  <p className="text-sm text-[var(--n-ink)] max-w-xl">
                    Tertarik melihat karya web, aplikasi mobile, dan tech stack yang aku bangun?
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playDiskClick();
                    onNavigateToPortfolio();
                  }}
                  className="mac-btn mac-btn-active px-4 py-2 text-xs font-retro-mono font-bold shrink-0"
                >
                  <span>Buka PORTFOLIO.EXE</span>
                  {isDark ? <PixelArrowUpRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </button>
              </section>
            </div>
          ) : (
            /* ================= ARTICLE NOT FOUND DIALOG ================= */
            <div className="max-w-md mx-auto my-12 mac-window">
              <div className="mac-titlebar">
                <div className="mac-titlebar-stripes" />
                <span className="mac-titlebar-label">SYSTEM ALERT</span>
                <div className="mac-titlebar-stripes" />
              </div>
              <div className="p-6 text-center space-y-4">
                <p className="font-retro-display font-black text-xl">
                  Artikel Tidak Ditemukan
                </p>
                <p className="text-sm text-[var(--n-ink-muted)]">
                  Berkas dengan alamat <code className="news-inline-code">{resolvedSlug}</code> mungkin sudah dipindahkan atau belum dipublikasikan.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectArticle(null)}
                  className="mac-btn mac-btn-active px-4 py-2 text-xs font-retro-mono font-bold"
                >
                  Kembali ke News &amp; Notes
                </button>
              </div>
            </div>
          )
        ) : (
          /* ================= NEWS INDEX / ARCHIVE VIEW ================= */
          <div className="space-y-8">
            {/* Editorial Masthead Window */}
            <section className="mac-window">
              <div className="mac-titlebar">
                <div className="w-3 h-3 border-2 border-[var(--n-border)] bg-[var(--n-paper)] shrink-0" />
                <div className="mac-titlebar-stripes" />
                <span className="mac-titlebar-label">
                  NEWS_JOURNAL.EXE — EDITION {new Date().getFullYear()}
                </span>
                <div className="mac-titlebar-stripes" />
                <div className="w-3 h-3 shrink-0" />
              </div>

              <div className="p-5 sm:p-8 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div className="space-y-2 max-w-2xl">
                    <div
                      className={`inline-flex items-center gap-1.5 font-retro-mono text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 border ${
                        isDark
                          ? 'border-2 border-[#4a3b52] bg-[#ffd89b] text-[#4a3b52] news-pixel-label'
                          : 'border-[var(--n-border)] bg-[var(--n-paper-alt)]'
                      }`}
                    >
                      {isDark ? (
                        <PixelSparkles className="w-3.5 h-3.5 text-[#4a3b52]" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      )}
                      <span>Catatan Personal • {profile.name}</span>
                    </div>
                    <h1 className="font-retro-display font-black text-3xl sm:text-5xl tracking-tight leading-none">
                      News, Cerita &amp; Tips Trik
                    </h1>
                    <p className="text-sm sm:text-base text-[var(--n-ink-muted)] leading-relaxed">
                      Ruang berbagi pengalaman membangun software, cerita di balik proses kreatif, serta tips &amp; trik praktis yang langsung bisa dipakai.
                    </p>
                  </div>

                  {/* Search Input */}
                  <div className="w-full lg:w-80 shrink-0">
                    <label className="sr-only" htmlFor="news-search-input">
                      Cari artikel
                    </label>
                    <div className="relative flex items-center">
                      {isDark ? (
                        <PixelSearch className="w-4 h-4 absolute left-3 text-[#4a3b52] pointer-events-none" />
                      ) : (
                        <Search className="w-4 h-4 absolute left-3 text-[var(--n-ink-muted)] pointer-events-none" />
                      )}
                      <input
                        id="news-search-input"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari judul, topik, atau tag..."
                        className="w-full pl-9 pr-8 py-2.5 text-sm font-retro-mono bg-[var(--n-paper-alt)] text-[var(--n-ink)] placeholder:text-[var(--n-ink-muted)] border-2 border-[var(--n-border)] focus:outline-none focus:ring-2 focus:ring-[var(--n-accent)]"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2.5 p-0.5 text-[var(--n-ink-muted)] hover:text-[var(--n-ink)] cursor-pointer"
                          aria-label="Hapus pencarian"
                        >
                          {isDark ? <PixelClose className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Category Filter Tabs */}
                <div className="pt-4 border-t-2 border-[var(--n-border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        { id: 'all', label: 'Semua Tulisan', count: categoryCounts.all },
                        { id: 'pengalaman', label: 'Pengalaman', count: categoryCounts.pengalaman },
                        { id: 'cerita', label: 'Cerita', count: categoryCounts.cerita },
                        { id: 'tips', label: 'Tips & Trik', count: categoryCounts.tips },
                      ] as const
                    ).map((cat) => {
                      const active = categoryFilter === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            playClick();
                            setCategoryFilter(cat.id);
                          }}
                          className={`mac-btn px-3 py-1.5 text-xs font-retro-mono font-bold ${
                            active ? 'mac-btn-active' : ''
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span
                            className={`px-1.5 py-0.2 text-[10px] border ${
                              active
                                ? 'border-[var(--n-paper)]/40 bg-[var(--n-paper)]/15'
                                : 'border-[var(--n-border)]/30 bg-[var(--n-paper-alt)]'
                            }`}
                          >
                            {cat.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-retro-mono text-[11px] text-[var(--n-ink-muted)]">
                    Menampilkan {filteredArticles.length} artikel
                  </span>
                </div>
              </div>
            </section>

            {/* Featured Article Hero Window */}
            {featuredArticle && (
              <section aria-label="Artikel Pilihan">
                <div
                  onClick={() => handleOpenArticle(featuredArticle.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenArticle(featuredArticle.slug);
                    }
                  }}
                  className="mac-article-card cursor-pointer overflow-hidden"
                >
                  <div className="mac-titlebar">
                    <div className="w-3 h-3 border-2 border-[var(--n-border)] bg-amber-400 shrink-0" />
                    <div className="mac-titlebar-stripes" />
                    <span className="mac-titlebar-label">
                      ★ HEADLINE PILIHAN — {NEWS_CATEGORY_META[featuredArticle.category].diskCode}
                    </span>
                    <div className="mac-titlebar-stripes" />
                    <div className="w-3 h-3 shrink-0" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-5 md:border-r-2 border-[var(--n-border)]">
                      <ArticleCover article={featuredArticle} tall isCrt={isDark} />
                    </div>

                    <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-retro-mono">
                          <span
                            className={`px-2 py-0.5 border font-bold uppercase ${getCategoryBadgeClasses(
                              featuredArticle.category,
                              isDark
                            )}`}
                          >
                            {NEWS_CATEGORY_META[featuredArticle.category].label}
                          </span>
                          <span className="text-[var(--n-ink-muted)]">
                            {formatDateId(featuredArticle.publishedAt)}
                          </span>
                          <span className="text-[var(--n-ink-muted)]">•</span>
                          <span className="text-[var(--n-ink-muted)]">
                            {featuredArticle.readingTimeMinutes ||
                              calculateReadingTime(featuredArticle)}{' '}
                            mnt baca
                          </span>
                          {getArticleMediaCount(featuredArticle) > 0 && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--n-border)] bg-[var(--n-paper-alt)] font-bold">
                              <Images className="w-3 h-3" />
                              {getArticleMediaCount(featuredArticle)} Foto
                            </span>
                          )}
                        </div>

                        <h2 className="font-retro-display font-black text-2xl sm:text-3xl leading-tight tracking-tight">
                          {featuredArticle.title}
                        </h2>

                        <p className="text-sm sm:text-base text-[var(--n-ink-muted)] leading-relaxed">
                          {featuredArticle.excerpt}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-dashed border-[var(--n-border)]/40">
                        <div className="flex flex-wrap gap-1.5">
                          {featuredArticle.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-[11px] font-retro-mono bg-[var(--n-paper-alt)] border border-[var(--n-border)]/40"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <span className="mac-btn mac-btn-active px-3.5 py-1.5 text-xs font-retro-mono font-bold">
                          {isDark ? <PixelBookOpen className="w-4 h-4" /> : <BookOpen className="w-3.5 h-3.5" />}
                          <span>Baca Selengkapnya →</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Articles Grid OR Empty State */}
            {filteredArticles.length === 0 ? (
              <div className="max-w-lg mx-auto mac-window">
                <div className="mac-titlebar">
                  <div className="mac-titlebar-stripes" />
                  <span className="mac-titlebar-label">NO DISK MATCH</span>
                  <div className="mac-titlebar-stripes" />
                </div>
                <div className="p-7 text-center space-y-4">
                  <p className="font-retro-display font-black text-xl">
                    Belum Ada Artikel yang Cocok
                  </p>
                  <p className="text-sm text-[var(--n-ink-muted)]">
                    Coba ubah kata kunci pencarian atau pilih kategori lain di atas.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                    }}
                    className="mac-btn mac-btn-active px-4 py-2 text-xs font-retro-mono font-bold"
                  >
                    Reset Filter
                  </button>
                </div>
              </div>
            ) : (
              listArticles.length > 0 && (
                <section aria-label="Arsip Artikel" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {listArticles.map((article) => {
                    const liked = isArticleLiked(article.id);
                    const likeCount = getArticleLikeCount(article.id);
                    const readMins =
                      article.readingTimeMinutes || calculateReadingTime(article);
                    const mediaCount = getArticleMediaCount(article);

                    return (
                      <article
                        key={article.id}
                        onClick={() => handleOpenArticle(article.slug)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleOpenArticle(article.slug);
                          }
                        }}
                        className="mac-article-card flex flex-col justify-between overflow-hidden cursor-pointer"
                      >
                        <div>
                          {/* Mini Mac Titlebar */}
                          <div className="mac-titlebar">
                            <span className="font-retro-mono text-[10px] font-bold uppercase text-[var(--n-ink-muted)]">
                              {NEWS_CATEGORY_META[article.category].diskCode}
                            </span>
                            <div className="mac-titlebar-stripes" />
                            <span className="font-retro-mono text-[10px] text-[var(--n-ink-muted)]">
                              {readMins} MNT
                            </span>
                          </div>

                          <div className="border-b-2 border-[var(--n-border)]">
                            <ArticleCover article={article} isCrt={isDark} />
                          </div>

                          <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between gap-2 text-xs font-retro-mono">
                              <span
                                className={`px-2 py-0.5 border font-bold uppercase text-[10px] ${getCategoryBadgeClasses(
                                  article.category,
                                  isDark
                                )}`}
                              >
                                {NEWS_CATEGORY_META[article.category].label}
                              </span>
                              <span className="text-[var(--n-ink-muted)] text-[11px]">
                                {formatDateId(article.publishedAt)}
                              </span>
                            </div>

                            <h3 className="font-retro-display font-black text-xl leading-snug tracking-tight">
                              {article.title}
                            </h3>

                            <p className="text-sm text-[var(--n-ink-muted)] leading-relaxed line-clamp-3">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 pt-3 border-t border-dashed border-[var(--n-border)]/35 flex items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5 min-w-0">
                            {article.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[10px] font-retro-mono bg-[var(--n-paper-alt)] border border-[var(--n-border)]/35 truncate"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-3 shrink-0 font-retro-mono text-xs">
                            {mediaCount > 0 && (
                              <span
                                className="inline-flex items-center gap-1 text-[var(--n-ink-muted)]"
                                title={`${mediaCount} foto di dalam artikel`}
                              >
                                <Images className="w-3.5 h-3.5" />
                                {mediaCount}
                              </span>
                            )}
                            <span
                              className={`inline-flex items-center gap-1 ${
                                liked
                                  ? isDark
                                    ? 'text-[#4a3b52] font-bold'
                                    : 'text-rose-500 font-bold'
                                  : 'text-[var(--n-ink-muted)]'
                              }`}
                            >
                              {isDark ? (
                                <PixelHeart className="w-4 h-4" filled={liked} />
                              ) : (
                                <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                              )}
                              {likeCount}
                            </span>
                            <span className="font-bold underline underline-offset-4">
                              Baca →
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </section>
              )
            )}
          </div>
        )}
      </main>

      {/* ================= COMPACT EDITORIAL FOOTER ================= */}
      <footer className="max-w-6xl mx-auto px-3 sm:px-6 pb-10 pt-4">
        <div className="mac-window-subtle px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-retro-mono text-[var(--n-ink-muted)]">
          <span>
            © {new Date().getFullYear()} {profile.name} • NEWS &amp; NOTES
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onNavigateToComputer}
              className="hover:underline cursor-pointer"
            >
              Meja Komputer
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={onNavigateToPortfolio}
              className="hover:underline cursor-pointer"
            >
              Portfolio
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NewsJournalApp;
