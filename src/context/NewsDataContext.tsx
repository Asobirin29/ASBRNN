import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { NewsArticle } from '../types/news';
import {
  newsArticlesData as defaultArticles,
  newsRevision as deployedNewsRevision,
} from '../data/newsData';

const NEWS_STORAGE_KEYS = {
  articles: 'asbrnn_news_articles',
  revision: 'asbrnn_news_rev',
  likedIds: 'asbrnn_news_liked_ids',
} as const;

function initSyncNewsStorage(): boolean {
  try {
    const storedRev = Number(localStorage.getItem(NEWS_STORAGE_KEYS.revision) || '0');
    if (!Number.isFinite(storedRev) || deployedNewsRevision > storedRev) {
      localStorage.setItem(NEWS_STORAGE_KEYS.revision, String(deployedNewsRevision));
      localStorage.setItem(NEWS_STORAGE_KEYS.articles, JSON.stringify(defaultArticles));
      return true;
    }
  } catch {
    // ignore storage errors
  }
  return false;
}

initSyncNewsStorage();

function loadStoredArticles(): NewsArticle[] {
  try {
    const raw = localStorage.getItem(NEWS_STORAGE_KEYS.articles);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as NewsArticle[];
    }
  } catch {
    // ignore
  }
  return defaultArticles;
}

function loadLikedIds(): string[] {
  try {
    const raw = localStorage.getItem(NEWS_STORAGE_KEYS.likedIds);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

/** Deterministic subtle base appreciation so articles feel alive while local toggle adds +1 */
function getBaseLikes(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 19;
  }
  return 6 + hash;
}

interface NewsDataContextValue {
  articles: NewsArticle[];
  publishedArticles: NewsArticle[];
  setArticles: (articles: NewsArticle[]) => void;
  resetNews: () => void;
  likedIds: string[];
  isArticleLiked: (id: string) => boolean;
  toggleArticleLike: (id: string) => void;
  getArticleLikeCount: (id: string) => number;
  generateNewsTypeScriptCode: (overrideArticles?: NewsArticle[]) => string;
  saveNewsPermanentToCode: (
    overrideArticles?: NewsArticle[]
  ) => Promise<{ success: boolean; message?: string; error?: string }>;
}

const NewsDataContext = createContext<NewsDataContextValue | null>(null);

export const NewsDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [articles, _setArticles] = useState<NewsArticle[]>(loadStoredArticles);
  const [likedIds, _setLikedIds] = useState<string[]>(loadLikedIds);

  const setArticles = useCallback((next: NewsArticle[]) => {
    _setArticles(next);
    try {
      localStorage.setItem(NEWS_STORAGE_KEYS.articles, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const resetNews = useCallback(() => {
    _setArticles(defaultArticles);
    try {
      localStorage.removeItem(NEWS_STORAGE_KEYS.articles);
      localStorage.removeItem(NEWS_STORAGE_KEYS.revision);
    } catch {
      // ignore
    }
  }, []);

  const isArticleLiked = useCallback(
    (id: string) => likedIds.includes(id),
    [likedIds]
  );

  const toggleArticleLike = useCallback((id: string) => {
    _setLikedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(NEWS_STORAGE_KEYS.likedIds, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const getArticleLikeCount = useCallback(
    (id: string) => getBaseLikes(id) + (likedIds.includes(id) ? 1 : 0),
    [likedIds]
  );

  const generateNewsTypeScriptCode = useCallback(
    (overrideArticles?: NewsArticle[]) => {
      const target = overrideArticles ?? articles;
      return `import type { NewsArticle } from '../types/news';

// Dinaikkan otomatis setiap kali artikel disimpan permanen ke kode (save-to-code).
// Dipakai agar perangkat lain ikut sinkron dengan artikel terbaru saat deployment dimuat.
export const newsRevision = ${Date.now()};

export const newsArticlesData: NewsArticle[] = ${JSON.stringify(target, null, 2)};
`;
    },
    [articles]
  );

  const saveNewsPermanentToCode = useCallback(
    async (
      overrideArticles?: NewsArticle[]
    ): Promise<{ success: boolean; message?: string; error?: string }> => {
      const target = overrideArticles ?? articles;
      const isLocal =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

      if (!isLocal) {
        try {
          localStorage.setItem(NEWS_STORAGE_KEYS.articles, JSON.stringify(target));
        } catch {
          // ignore
        }
        return {
          success: true,
          message:
            'Artikel disimpan ke browser ini (localStorage). Gunakan server lokal (Laragon) lalu tekan "Simpan ke File Code" & git push agar tampil untuk semua pengunjung.',
        };
      }

      try {
        const res = await fetch('/api/save-news-data', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ articles: target }),
        });
        const text = await res.text();
        try {
          const json = JSON.parse(text);
          if (json.success) {
            localStorage.setItem(NEWS_STORAGE_KEYS.revision, String(Date.now()));
          }
          return json;
        } catch {
          return { success: false, error: 'Server dev lokal tidak mengembalikan JSON yang valid.' };
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Gagal menyimpan file newsData.ts';
        return { success: false, error: message };
      }
    },
    [articles]
  );

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === NEWS_STORAGE_KEYS.articles && e.newValue) {
        try {
          _setArticles(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      } else if (e.key === NEWS_STORAGE_KEYS.likedIds && e.newValue) {
        try {
          _setLikedIds(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const publishedArticles = articles
    .filter((a) => a.status === 'published')
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));

  return (
    <NewsDataContext.Provider
      value={{
        articles,
        publishedArticles,
        setArticles,
        resetNews,
        likedIds,
        isArticleLiked,
        toggleArticleLike,
        getArticleLikeCount,
        generateNewsTypeScriptCode,
        saveNewsPermanentToCode,
      }}
    >
      {children}
    </NewsDataContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useNewsData(): NewsDataContextValue {
  const ctx = useContext(NewsDataContext);
  if (!ctx) throw new Error('useNewsData must be used within NewsDataProvider');
  return ctx;
}
