export type NewsCategory = 'pengalaman' | 'cerita' | 'tips';

export type NewsStatus = 'published' | 'draft';

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: NewsCategory;
  excerpt: string;
  content: string;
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

export function calculateReadingTime(content: string): number {
  const words = content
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
