export type NewsCategory = 'pengalaman' | 'cerita' | 'tips';

export type NewsStatus = 'published' | 'draft';

export interface NewsCarouselSlide {
  id: string;
  imageUrl: string;
  caption?: string;
}

export type NewsContentBlock =
  | { id: string; type: 'text'; markdown: string }
  | { id: string; type: 'image'; imageUrl: string; caption?: string }
  | { id: string; type: 'carousel'; title?: string; slides: NewsCarouselSlide[] };

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: NewsCategory;
  excerpt: string;
  content: string;
  blocks?: NewsContentBlock[];
  coverImage?: string;
  tags: string[];
  publishedAt: string; // YYYY-MM-DD
  readingTimeMinutes?: number;
  featured?: boolean;
  status: NewsStatus;
}

export const NEWS_CATEGORY_META: Record<
  NewsCategory,
  {
    label: string;
    shortLabel: string;
    description: string;
    diskCode: string;
  }
> = {
  pengalaman: {
    label: 'Pengalaman',
    shortLabel: 'Pengalaman',
    description: 'Catatan proyek nyata, pelajaran arsitektur, dan perjalanan karier developer.',
    diskCode: 'EXP.DOC',
  },
  cerita: {
    label: 'Cerita',
    shortLabel: 'Cerita',
    description: 'Cerita di balik layar, refleksi, inspirasi desain, dan proses kreatif.',
    diskCode: 'STORY.TXT',
  },
  tips: {
    label: 'Tips & Trik',
    shortLabel: 'Tips & Trik',
    description: 'Panduan praktis, potongan kode, workflow, dan trik produktivitas harian.',
    diskCode: 'TIPS.MD',
  },
};

export function getArticleBlocks(
  article: Pick<NewsArticle, 'content' | 'blocks'>
): NewsContentBlock[] {
  if (Array.isArray(article.blocks) && article.blocks.length > 0) {
    return article.blocks;
  }
  if (article.content && article.content.trim()) {
    return [{ id: 'legacy-text', type: 'text', markdown: article.content }];
  }
  return [];
}

export function deriveMarkdownFromBlocks(blocks: NewsContentBlock[]): string {
  return blocks
    .filter((b): b is Extract<NewsContentBlock, { type: 'text' }> => b.type === 'text')
    .map((b) => b.markdown.trim())
    .filter(Boolean)
    .join('\n\n');
}

export function getArticleMediaCount(
  article: Pick<NewsArticle, 'blocks'>
): number {
  if (!Array.isArray(article.blocks)) return 0;
  return article.blocks.reduce((sum, block) => {
    if (block.type === 'image' && block.imageUrl) return sum + 1;
    if (block.type === 'carousel') {
      return sum + block.slides.filter((s) => Boolean(s.imageUrl)).length;
    }
    return sum;
  }, 0);
}

export function calculateReadingTime(
  input: string | Pick<NewsArticle, 'content' | 'blocks'>
): number {
  const rawText =
    typeof input === 'string'
      ? input
      : Array.isArray(input.blocks) && input.blocks.length > 0
        ? deriveMarkdownFromBlocks(input.blocks)
        : input.content || '';
  const words = rawText
    .replace(/```[\s\S]*?```/g, ' code ')
    .replace(/[#>*`_\-[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 190));
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72);
}
