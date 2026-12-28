import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Code,
  Edit3,
  Eye,
  FileText,
  GripVertical,
  Heading,
  Image as ImageIcon,
  Images,
  Italic,
  Link2,
  List,
  Maximize2,
  Minimize2,
  Minus,
  Newspaper,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Quote,
  Save,
  Search,
  Star,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  NEWS_CATEGORY_META,
  calculateReadingTime,
  deriveMarkdownFromBlocks,
  getArticleBlocks,
  getArticleMediaCount,
  slugifyTitle,
  type NewsArticle,
  type NewsCarouselSlide,
  type NewsCategory,
  type NewsContentBlock,
  type NewsStatus,
} from '../../types/news';
import { ArticleBlocksRenderer } from '../news/ArticleMediaBlocks';
import '../news/news-editorial.css';

const NEWS_SELECTED_ID_KEY = 'asbrnn_admin_news_selected_id';

const inputClass =
  'w-full rounded-xl border border-[#334155] bg-[#0f172a] px-3.5 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all';
const labelClass =
  'block text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-1.5';
const cardClass =
  'bg-[#1e293b] rounded-2xl border border-[#334155] p-5 sm:p-6 shadow-sm';
const btnPrimary =
  'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-sky-600/20 active:translate-y-0 cursor-pointer disabled:opacity-50';
const btnSuccess =
  'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-emerald-600/20 active:translate-y-0 cursor-pointer';
const btnDanger =
  'inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm font-medium transition-all border border-red-500/30 cursor-pointer';
const btnGhost =
  'inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[#334155] text-[#94a3b8] hover:text-white text-xs font-medium transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed';

interface NewsEditorProps {
  data: NewsArticle[];
  onChange: (articles: NewsArticle[]) => void;
  onSave: () => void;
  onUploadImage: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

function makeBlockId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function reorderItems<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) {
    return list;
  }
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

function createEmptyArticle(): NewsArticle {
  const today = new Date().toISOString().slice(0, 10);
  const id = `news-${Date.now()}`;
  const introText = `## Pembuka\n\nTulis cerita, pengalaman, atau tips & trik kamu di sini.\n\n### Poin Penting\n\n- Poin pertama\n- Poin kedua\n\n> Kutipan menarik atau kesimpulan singkat.\n`;
  return {
    id,
    slug: `artikel-baru-${Date.now().toString().slice(-4)}`,
    title: 'Judul Artikel Baru',
    subtitle: 'Subjudul singkat yang menjelaskan isi tulisan.',
    category: 'pengalaman',
    excerpt: 'Ringkasan singkat artikel yang tampil di kartu arsip News & Notes.',
    content: introText,
    blocks: [
      {
        id: makeBlockId('text'),
        type: 'text',
        markdown: introText,
      },
    ],
    coverImage: '',
    tags: ['Catatan'],
    publishedAt: today,
    readingTimeMinutes: 2,
    featured: false,
    status: 'published',
  };
}

interface TextBlockEditorProps {
  block: Extract<NewsContentBlock, { type: 'text' }>;
  onChange: (markdown: string) => void;
}

const TextBlockEditor: React.FC<TextBlockEditorProps> = ({ block, onChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Auto-grow textarea height so longer text is not cramped/cut off while writing
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const minHeight = isExpanded ? 420 : 240;
    const maxHeight = isExpanded ? 900 : 560;
    const nextHeight = Math.min(Math.max(el.scrollHeight, minHeight), maxHeight);
    el.style.height = `${nextHeight}px`;
  }, [block.markdown, isExpanded]);

  const applyFormat = (
    prefix: string,
    suffix: string,
    fallbackText: string,
    blockLevel = false
  ) => {
    const el = textareaRef.current;
    const current = block.markdown || '';
    if (!el) {
      onChange(current + (blockLevel ? '\n' : '') + prefix + fallbackText + suffix);
      return;
    }

    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const selected = current.slice(start, end);
    const inner = selected || fallbackText;
    const needsLeadingNewline =
      blockLevel && start > 0 && current[start - 1] !== '\n' ? '\n' : '';
    const needsTrailingNewline =
      blockLevel && end < current.length && current[end] !== '\n' ? '\n' : '';

    const inserted = `${needsLeadingNewline}${prefix}${inner}${suffix}${needsTrailingNewline}`;
    const nextContent = current.slice(0, start) + inserted + current.slice(end);
    onChange(nextContent);

    window.requestAnimationFrame(() => {
      el.focus();
      const selStart = start + needsLeadingNewline.length + prefix.length;
      const selEnd = selStart + inner.length;
      el.setSelectionRange(selStart, selEnd);
    });
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 p-1.5 rounded-xl bg-[#0f172a] border border-[#334155]">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => applyFormat('## ', '', 'Subjudul Bagian', true)}
            className={btnGhost}
            title="Sisipkan Judul / Subjudul"
          >
            <Heading className="w-3.5 h-3.5" />
            <span>Heading</span>
          </button>
          <button
            type="button"
            onClick={() => applyFormat('**', '**', 'teks tebal')}
            className={btnGhost}
            title="Tebal (Bold)"
          >
            <span className="font-bold text-xs">B</span>
          </button>
          <button
            type="button"
            onClick={() => applyFormat('*', '*', 'teks miring')}
            className={btnGhost}
            title="Miring (Italic)"
          >
            <Italic className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('[', '](https://)', 'teks tautan')}
            className={btnGhost}
            title="Sisipkan Tautan (Link)"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Link</span>
          </button>
          <button
            type="button"
            onClick={() => applyFormat('> ', '', 'Kutipan penting di sini.', true)}
            className={btnGhost}
            title="Kutipan (Quote)"
          >
            <Quote className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Quote</span>
          </button>
          <button
            type="button"
            onClick={() =>
              applyFormat('```ts\n', '\n```', '// contoh kode\nconst halo = "retro";', true)
            }
            className={btnGhost}
            title="Blok Kode"
          >
            <Code className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Code</span>
          </button>
          <button
            type="button"
            onClick={() => applyFormat('- ', '\n- Poin 2', 'Poin 1', true)}
            className={btnGhost}
            title="Daftar Poin"
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">List</span>
          </button>
          <button
            type="button"
            onClick={() => applyFormat('---', '', '', true)}
            className={btnGhost}
            title="Garis Pemisah"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className={btnGhost + ' text-[#94a3b8]'}
          title={isExpanded ? 'Perkecil area tulis' : 'Perbesar area tulis'}
        >
          {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{isExpanded ? 'Normal' : 'Perluas'}</span>
        </button>
      </div>

      <textarea
        ref={textareaRef}
        rows={10}
        className={
          inputClass +
          ' font-mono text-sm leading-relaxed resize-y min-h-[240px] w-full'
        }
        value={block.markdown}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tulis paragraf, subjudul, kode, atau poin artikel di sini..."
      />
    </div>
  );
};

interface SingleImageBlockEditorProps {
  block: Extract<NewsContentBlock, { type: 'image' }>;
  onChange: (patch: Partial<Extract<NewsContentBlock, { type: 'image' }>>) => void;
  onUploadImage: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const SingleImageBlockEditor: React.FC<SingleImageBlockEditorProps> = ({
  block,
  onChange,
  onUploadImage,
  showToast,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await onUploadImage(file);
      if (res.success && res.url) {
        onChange({ imageUrl: res.url });
        showToast('Gambar blok berhasil diunggah!');
      } else {
        showToast(res.error || 'Gagal mengunggah gambar', 'error');
      }
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="w-28 h-20 rounded-xl overflow-hidden border border-[#334155] bg-[#0f172a] flex items-center justify-center shrink-0">
          {block.imageUrl ? (
            <img src={block.imageUrl} alt={block.caption || 'Gambar'} className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#475569]" />
          )}
        </div>
        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap gap-2">
            <input
              className={inputClass + ' flex-1 min-w-[180px] text-xs'}
              value={block.imageUrl}
              onChange={(e) => onChange({ imageUrl: e.target.value })}
              placeholder="/uploads/... atau URL gambar"
            />
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className={btnPrimary + ' !py-2 !text-xs'}
            >
              <UploadCloud className="w-4 h-4" />
              <span>{uploading ? 'Mengunggah...' : 'Upload'}</span>
            </button>
          </div>
          <input
            className={inputClass + ' text-xs'}
            value={block.caption || ''}
            onChange={(e) => onChange({ caption: e.target.value })}
            placeholder="Caption / keterangan gambar untuk pembaca (opsional)..."
          />
        </div>
      </div>
    </div>
  );
};

interface CarouselBlockEditorProps {
  block: Extract<NewsContentBlock, { type: 'carousel' }>;
  onChange: (patch: Partial<Extract<NewsContentBlock, { type: 'carousel' }>>) => void;
  onUploadImage: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const CarouselBlockEditor: React.FC<CarouselBlockEditorProps> = ({
  block,
  onChange,
  onUploadImage,
  showToast,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [urlInput, setUrlInput] = useState('');

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const addedSlides: NewsCarouselSlide[] = [];
    for (let i = 0; i < files.length; i++) {
      setProgressText(`Upload ${i + 1}/${files.length}...`);
      try {
        const res = await onUploadImage(files[i]);
        if (res.success && res.url) {
          addedSlides.push({
            id: makeBlockId('slide'),
            imageUrl: res.url,
            caption: '',
          });
        } else {
          showToast(res.error || `Gagal unggah ${files[i].name}`, 'error');
        }
      } catch {
        showToast(`Gagal memproses ${files[i].name}`, 'error');
      }
    }

    setUploading(false);
    setProgressText('');
    if (fileRef.current) fileRef.current.value = '';

    if (addedSlides.length > 0) {
      onChange({ slides: [...block.slides, ...addedSlides] });
      showToast(`${addedSlides.length} foto ditambahkan ke carousel!`);
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    onChange({
      slides: [
        ...block.slides,
        { id: makeBlockId('slide'), imageUrl: trimmed, caption: '' },
      ],
    });
    setUrlInput('');
  };

  const updateSlide = (idx: number, patch: Partial<NewsCarouselSlide>) => {
    const nextSlides = block.slides.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onChange({ slides: nextSlides });
  };

  const removeSlide = (idx: number) => {
    onChange({ slides: block.slides.filter((_, i) => i !== idx) });
  };

  const moveSlide = (from: number, to: number) => {
    onChange({ slides: reorderItems(block.slides, from, to) });
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-5">
          <label className={labelClass}>Judul Carousel (Opsional)</label>
          <input
            className={inputClass + ' !py-2 text-xs'}
            value={block.title || ''}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="Mis. Dokumentasi Arsitektur / Tampilan UI..."
          />
        </div>
        <div className="lg:col-span-7">
          <label className={labelClass}>Tambah Foto ke Carousel</label>
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleMultiUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className={btnPrimary + ' !py-2 !text-xs shrink-0'}
            >
              <UploadCloud className="w-4 h-4" />
              <span>{uploading ? progressText : 'Upload Banyak Foto'}</span>
            </button>
            <input
              className={inputClass + ' !py-2 text-xs flex-1 min-w-[180px]'}
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddUrl();
                }
              }}
              placeholder="Atau tempel URL gambar lalu klik +"
            />
            <button
              type="button"
              onClick={handleAddUrl}
              className={btnPrimary + ' !py-2 !px-3 shrink-0'}
              title="Tambah URL ke carousel"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slides List */}
      {block.slides.length === 0 ? (
        <div className="p-4 rounded-xl border border-dashed border-[#334155] bg-[#0f172a] text-center text-xs text-[#64748b]">
          Belum ada slide di carousel ini. Klik &ldquo;Upload Banyak Foto&rdquo; atau tempel URL gambar di atas.
        </div>
      ) : (
        <div className="space-y-2.5">
          {block.slides.map((slide, idx) => (
            <div
              key={slide.id || idx}
              className="p-3 rounded-xl bg-[#0f172a] border border-[#334155] flex flex-col sm:flex-row items-start sm:items-center gap-3"
            >
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded bg-[#1e293b] border border-[#334155] text-[10px] font-mono font-bold text-sky-300">
                  #{idx + 1}
                </span>
                <div className="w-20 h-14 rounded-lg overflow-hidden border border-[#334155] bg-[#1e293b] flex items-center justify-center">
                  {slide.imageUrl ? (
                    <img
                      src={slide.imageUrl}
                      alt={slide.caption || `Slide ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-4 h-4 text-[#475569]" />
                  )}
                </div>
              </div>

              <div className="flex-1 w-full space-y-1.5">
                <input
                  className={inputClass + ' !py-1.5 text-xs font-mono'}
                  value={slide.imageUrl}
                  onChange={(e) => updateSlide(idx, { imageUrl: e.target.value })}
                  placeholder="URL gambar slide..."
                />
                <input
                  className={inputClass + ' !py-1.5 text-xs'}
                  value={slide.caption || ''}
                  onChange={(e) => updateSlide(idx, { caption: e.target.value })}
                  placeholder="Caption slide ini (tampil di bawah carousel untuk pembaca)..."
                />
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSlide(idx, idx - 1)}
                  className={btnGhost + ' !p-1.5'}
                  title="Geser slide ke kiri/atas"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx >= block.slides.length - 1}
                  onClick={() => moveSlide(idx, idx + 1)}
                  className={btnGhost + ' !p-1.5'}
                  title="Geser slide ke kanan/bawah"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeSlide(idx)}
                  className="p-1.5 rounded-lg hover:bg-red-600/20 text-[#64748b] hover:text-red-400 transition-colors cursor-pointer"
                  title="Hapus slide"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const NewsEditor: React.FC<NewsEditorProps> = ({
  data,
  onChange,
  onSave,
  onUploadImage,
  showToast,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    try {
      const saved = sessionStorage.getItem(NEWS_SELECTED_ID_KEY);
      if (saved && data.some((a) => a.id === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return data[0]?.id ?? null;
  });
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<NewsCategory | 'all'>('all');
  const [editorMode, setEditorMode] = useState<'write' | 'preview'>('write');
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [dragBlockIndex, setDragBlockIndex] = useState<number | null>(null);
  const [dragOverBlockIndex, setDragOverBlockIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!selectedId) return;
    try {
      sessionStorage.setItem(NEWS_SELECTED_ID_KEY, selectedId);
    } catch {
      // ignore
    }
  }, [selectedId]);

  const selectedArticle = useMemo(
    () => data.find((a) => a.id === selectedId) ?? data[0] ?? null,
    [data, selectedId]
  );

  const activeBlocks = useMemo(
    () => (selectedArticle ? getArticleBlocks(selectedArticle) : []),
    [selectedArticle]
  );

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.filter((a) => {
      if (filterCat !== 'all' && a.category !== filterCat) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [data, search, filterCat]);

  const updateSelected = (patch: Partial<NewsArticle>) => {
    if (!selectedArticle) return;
    const next = data.map((item) => {
      if (item.id !== selectedArticle.id) {
        if (patch.featured === true && item.featured) {
          return { ...item, featured: false };
        }
        return item;
      }
      const updated = { ...item, ...patch };
      if (patch.content !== undefined || patch.blocks !== undefined) {
        updated.readingTimeMinutes = calculateReadingTime(updated);
      }
      return updated;
    });
    onChange(next);
  };

  const updateBlocks = (nextBlocks: NewsContentBlock[]) => {
    updateSelected({
      blocks: nextBlocks,
      content: deriveMarkdownFromBlocks(nextBlocks),
    });
  };

  const addBlock = (type: NewsContentBlock['type'], insertAfterIdx?: number) => {
    let fresh: NewsContentBlock;
    if (type === 'text') {
      fresh = {
        id: makeBlockId('text'),
        type: 'text',
        markdown: '### Subjudul Bagian Baru\n\nTulis lanjutan penjelasan di sini...',
      };
    } else if (type === 'image') {
      fresh = {
        id: makeBlockId('img'),
        type: 'image',
        imageUrl: '',
        caption: '',
      };
    } else {
      fresh = {
        id: makeBlockId('carousel'),
        type: 'carousel',
        title: '',
        slides: [],
      };
    }

    if (insertAfterIdx === undefined || insertAfterIdx < 0 || insertAfterIdx >= activeBlocks.length) {
      updateBlocks([...activeBlocks, fresh]);
    } else {
      const next = [...activeBlocks];
      next.splice(insertAfterIdx + 1, 0, fresh);
      updateBlocks(next);
    }
  };

  const updateSingleBlock = (index: number, nextBlock: NewsContentBlock) => {
    const next = activeBlocks.map((b, i) => (i === index ? nextBlock : b));
    updateBlocks(next);
  };

  const removeBlock = (index: number) => {
    if (activeBlocks.length <= 1) {
      showToast('Minimal harus ada 1 blok di dalam artikel.', 'info');
      return;
    }
    updateBlocks(activeBlocks.filter((_, i) => i !== index));
  };

  const moveBlock = (from: number, to: number) => {
    updateBlocks(reorderItems(activeBlocks, from, to));
  };

  const handleAddArticle = () => {
    const fresh = createEmptyArticle();
    onChange([fresh, ...data]);
    setSelectedId(fresh.id);
    setEditorMode('write');
    showToast('Draft artikel baru ditambahkan — jangan lupa simpan!', 'info');
  };

  const handleDeleteArticle = (id: string) => {
    const target = data.find((a) => a.id === id);
    if (!target) return;
    if (!confirm(`Hapus artikel "${target.title}"?`)) return;
    const next = data.filter((a) => a.id !== id);
    onChange(next);
    if (selectedId === id) {
      setSelectedId(next[0]?.id ?? null);
    }
    showToast('Artikel dihapus dari draft.');
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const res = await onUploadImage(file);
      if (res.success && res.url) {
        updateSelected({ coverImage: res.url });
        showToast('Cover artikel berhasil diunggah!');
      } else {
        showToast(res.error || 'Gagal mengunggah cover', 'error');
      }
    } finally {
      setUploadingCover(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddTag = () => {
    if (!selectedArticle) return;
    const trimmed = newTag.trim();
    if (!trimmed) return;
    if (!selectedArticle.tags.includes(trimmed)) {
      updateSelected({ tags: [...selectedArticle.tags, trimmed] });
    }
    setNewTag('');
  };

  return (
    <div className="space-y-6">
      {/* Header Action Bar */}
      <div className={cardClass + ' flex flex-col sm:flex-row sm:items-center justify-between gap-4'}>
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-sky-400" />
            <span>Manajemen News &amp; Notes</span>
          </h2>
          <p className="text-xs text-[#94a3b8] mt-1">
            Susun artikel fleksibel dengan blok Teks, Gambar, dan multiple Carousel. Klik &ldquo;Simpan ke File Code&rdquo; di header atas untuk menulis permanen ke <code className="text-sky-300">src/data/newsData.ts</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" onClick={handleAddArticle} className={btnPrimary}>
            <Plus className="w-4 h-4" />
            <span>Artikel Baru</span>
          </button>
          <button type="button" onClick={onSave} className={btnSuccess}>
            <Save className="w-4 h-4" />
            <span>Terapkan Perubahan</span>
          </button>
        </div>
      </div>

      {/* Article Selector List + Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Article List */}
        {!isFocusMode && (
          <div className="lg:col-span-4 xl:col-span-3 space-y-3">
            <div className={cardClass + ' space-y-3 !p-4'}>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari artikel..."
                className={inputClass + ' !pl-9 !py-2 text-xs'}
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'pengalaman', 'cerita', 'tips'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                    filterCat === cat
                      ? 'bg-sky-600 text-white'
                      : 'bg-[#0f172a] text-[#94a3b8] hover:text-white border border-[#334155]'
                  }`}
                >
                  {cat === 'all' ? 'Semua' : NEWS_CATEGORY_META[cat].label}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {filteredList.length === 0 ? (
                <p className="text-xs text-[#64748b] text-center py-6">
                  Belum ada artikel di filter ini.
                </p>
              ) : (
                filteredList.map((article) => {
                  const isActive = selectedArticle?.id === article.id;
                  const mediaCount = getArticleMediaCount(article);
                  return (
                    <div
                      key={article.id}
                      onClick={() => setSelectedId(article.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(article.id);
                        }
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                        isActive
                          ? 'bg-sky-600/15 border-sky-500/60 shadow-sm'
                          : 'bg-[#0f172a] border-[#334155] hover:border-[#475569]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#1e293b] text-sky-300 border border-[#334155]">
                            {NEWS_CATEGORY_META[article.category].label}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                              article.status === 'published'
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-amber-500/15 text-amber-400'
                            }`}
                          >
                            {article.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                          {mediaCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/15 text-indigo-300 inline-flex items-center gap-1">
                              <Images className="w-3 h-3" />
                              {mediaCount}
                            </span>
                          )}
                        </div>
                        {article.featured && (
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                        )}
                      </div>

                      <p className="text-xs font-bold text-white line-clamp-2 leading-snug">
                        {article.title || '(Tanpa Judul)'}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-[#64748b]">
                        <span>{article.publishedAt}</span>
                        <span>
                          {article.readingTimeMinutes || calculateReadingTime(article)} mnt
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
        )}

        {/* Right: Active Article Editor */}
        <div className={isFocusMode ? 'lg:col-span-12' : 'lg:col-span-8 xl:col-span-9'}>
          {!selectedArticle ? (
            <div className={cardClass + ' text-center py-12 space-y-3'}>
              <p className="text-sm text-[#94a3b8]">
                Pilih artikel di sebelah kiri atau buat artikel baru untuk mulai menulis.
              </p>
              <button type="button" onClick={handleAddArticle} className={btnPrimary}>
                <Plus className="w-4 h-4" />
                <span>Buat Artikel Pertama</span>
              </button>
            </div>
          ) : (
            <div className={cardClass + ' space-y-5'}>
              {/* Editor Top Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#334155]">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsFocusMode((prev) => !prev)}
                    className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0f172a] hover:bg-[#334155] border border-[#334155] text-xs font-semibold text-[#94a3b8] hover:text-white transition-colors cursor-pointer"
                    title={isFocusMode ? 'Tampilkan daftar artikel' : 'Sembunyikan daftar artikel (Mode Fokus)'}
                  >
                    {isFocusMode ? (
                      <>
                        <PanelLeftOpen className="w-3.5 h-3.5 text-sky-400" />
                        <span>Daftar Artikel</span>
                      </>
                    ) : (
                      <>
                        <PanelLeftClose className="w-3.5 h-3.5" />
                        <span>Mode Fokus</span>
                      </>
                    )}
                  </button>
                  <Edit3 className="w-4 h-4 text-sky-400" />
                  <span className="text-sm font-bold text-white">Edit Artikel</span>
                  <span className="text-xs text-[#64748b] font-mono">
                    ~{selectedArticle.readingTimeMinutes || calculateReadingTime(selectedArticle)} mnt baca
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f172a] border border-[#334155] text-xs font-semibold text-amber-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!selectedArticle.featured}
                      onChange={(e) => updateSelected({ featured: e.target.checked })}
                      className="accent-amber-400"
                    />
                    <Star className="w-3.5 h-3.5" />
                    <span>Featured</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleDeleteArticle(selectedArticle.id)}
                    className={btnDanger + ' !py-1.5 !text-xs'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

              {/* Title & Slug */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={labelClass}>Judul Artikel</label>
                  <input
                    className={inputClass}
                    value={selectedArticle.title}
                    onChange={(e) => updateSelected({ title: e.target.value })}
                    placeholder="Judul artikel yang menarik..."
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className={labelClass + ' !mb-0'}>Slug URL (#/news/...)</label>
                    <button
                      type="button"
                      onClick={() =>
                        updateSelected({
                          slug: slugifyTitle(selectedArticle.title) || selectedArticle.slug,
                        })
                      }
                      className="text-[11px] text-sky-400 hover:underline cursor-pointer"
                    >
                      Auto dari Judul
                    </button>
                  </div>
                  <input
                    className={inputClass + ' font-mono text-xs'}
                    value={selectedArticle.slug}
                    onChange={(e) => updateSelected({ slug: slugifyTitle(e.target.value) })}
                    placeholder="slug-url-artikel"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className={labelClass}>Kategori</label>
                    <select
                      className={inputClass + ' !px-2.5'}
                      value={selectedArticle.category}
                      onChange={(e) =>
                        updateSelected({ category: e.target.value as NewsCategory })
                      }
                    >
                      <option value="pengalaman">Pengalaman</option>
                      <option value="cerita">Cerita</option>
                      <option value="tips">Tips &amp; Trik</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Status</label>
                    <select
                      className={inputClass + ' !px-2.5'}
                      value={selectedArticle.status}
                      onChange={(e) =>
                        updateSelected({ status: e.target.value as NewsStatus })
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Tanggal</label>
                    <input
                      type="date"
                      className={inputClass + ' !px-2 text-xs'}
                      value={selectedArticle.publishedAt}
                      onChange={(e) => updateSelected({ publishedAt: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Subtitle & Excerpt */}
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Subjudul</label>
                  <input
                    className={inputClass}
                    value={selectedArticle.subtitle}
                    onChange={(e) => updateSelected({ subtitle: e.target.value })}
                    placeholder="Penjelasan singkat di bawah judul..."
                  />
                </div>

                <div>
                  <label className={labelClass}>Ringkasan / Excerpt (untuk kartu daftar)</label>
                  <textarea
                    rows={2}
                    className={inputClass + ' resize-y'}
                    value={selectedArticle.excerpt}
                    onChange={(e) => updateSelected({ excerpt: e.target.value })}
                    placeholder="1-2 kalimat ringkasan artikel..."
                  />
                </div>
              </div>

              {/* Cover Image Upload */}
              <div>
                <label className={labelClass}>Cover Image (Opsional — jika kosong pakai pola retro otomatis)</label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className="w-28 h-16 rounded-xl overflow-hidden border border-[#334155] bg-[#0f172a] flex items-center justify-center shrink-0">
                    {selectedArticle.coverImage ? (
                      <img
                        src={selectedArticle.coverImage}
                        alt="Cover"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-[#475569]" />
                    )}
                  </div>
                  <div className="flex-1 w-full flex flex-wrap gap-2">
                    <input
                      className={inputClass + ' flex-1 min-w-[180px] text-xs'}
                      value={selectedArticle.coverImage || ''}
                      onChange={(e) => updateSelected({ coverImage: e.target.value })}
                      placeholder="/uploads/cover.jpg atau URL gambar..."
                    />
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingCover}
                      onClick={() => fileInputRef.current?.click()}
                      className={btnPrimary + ' !py-2 !text-xs'}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{uploadingCover ? 'Mengunggah...' : 'Upload'}</span>
                    </button>
                    {selectedArticle.coverImage && (
                      <button
                        type="button"
                        onClick={() => updateSelected({ coverImage: '' })}
                        className={btnGhost + ' border border-[#334155]'}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className={labelClass}>Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedArticle.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-600/15 text-sky-300 text-xs font-medium border border-sky-500/30"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() =>
                          updateSelected({
                            tags: selectedArticle.tags.filter((_, i) => i !== idx),
                          })
                        }
                        className="hover:text-red-400 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    className={inputClass + ' flex-1 !py-2 text-xs'}
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    placeholder="Tambah tag (mis. React, Tips, Karier)..."
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className={btnPrimary + ' !py-2 !px-3'}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Flexible Block Content Builder with Live Preview */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className={labelClass + ' !mb-0'}>
                      Konten Artikel (Blok Teks, Gambar &amp; Multi-Carousel)
                    </label>
                    <p className="text-[11px] text-[#64748b] mt-0.5">
                      Susun urutan blok secara bebas agar pembaca mendapat gambaran visual di sela-sela tulisan.
                    </p>
                  </div>

                  <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0f172a] border border-[#334155]">
                    <button
                      type="button"
                      onClick={() => setEditorMode('write')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                        editorMode === 'write'
                          ? 'bg-sky-600 text-white'
                          : 'text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Susun Blok</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode('preview')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                        editorMode === 'preview'
                          ? 'bg-sky-600 text-white'
                          : 'text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </button>
                  </div>
                </div>

                {editorMode === 'write' ? (
                  <div className="space-y-3">
                    {activeBlocks.map((block, bIdx) => {
                      const blockMeta =
                        block.type === 'text'
                          ? { label: 'Blok Teks', icon: <FileText className="w-3.5 h-3.5 text-sky-400" /> }
                          : block.type === 'image'
                            ? { label: 'Blok Gambar', icon: <ImageIcon className="w-3.5 h-3.5 text-amber-400" /> }
                            : {
                                label: `Blok Carousel (${block.slides.length} slide)`,
                                icon: <Images className="w-3.5 h-3.5 text-emerald-400" />,
                              };

                      return (
                        <div
                          key={block.id}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragOverBlockIndex(bIdx);
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (dragBlockIndex !== null && dragBlockIndex !== bIdx) {
                              moveBlock(dragBlockIndex, bIdx);
                            }
                            setDragBlockIndex(null);
                            setDragOverBlockIndex(null);
                          }}
                          className={`rounded-2xl border p-4 bg-[#0f172a]/70 space-y-3 transition-all ${
                            dragOverBlockIndex === bIdx && dragBlockIndex !== bIdx
                              ? 'border-sky-400 ring-2 ring-sky-400/40'
                              : 'border-[#334155]'
                          } ${dragBlockIndex === bIdx ? 'opacity-50' : ''}`}
                        >
                          {/* Block Header */}
                          <div
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.effectAllowed = 'move';
                              setDragBlockIndex(bIdx);
                              setDragOverBlockIndex(bIdx);
                            }}
                            onDragEnd={() => {
                              setDragBlockIndex(null);
                              setDragOverBlockIndex(null);
                            }}
                            className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#1e293b]"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="p-1 rounded-md bg-[#1e293b] border border-[#334155] text-[#94a3b8] hover:text-white cursor-grab active:cursor-grabbing"
                                title="Seret untuk ubah urutan blok"
                              >
                                <GripVertical className="w-3.5 h-3.5" />
                              </span>
                              <span className="text-[11px] font-mono text-[#64748b]">
                                #{bIdx + 1}
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#1e293b] border border-[#334155] text-xs font-semibold text-white">
                                {blockMeta.icon}
                                {blockMeta.label}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={bIdx === 0}
                                onClick={() => moveBlock(bIdx, bIdx - 1)}
                                className={btnGhost + ' !p-1.5'}
                                title="Geser blok ke atas"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={bIdx >= activeBlocks.length - 1}
                                onClick={() => moveBlock(bIdx, bIdx + 1)}
                                className={btnGhost + ' !p-1.5'}
                                title="Geser blok ke bawah"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeBlock(bIdx)}
                                className="p-1.5 rounded-lg hover:bg-red-600/20 text-[#64748b] hover:text-red-400 transition-colors cursor-pointer"
                                title="Hapus blok ini"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Block Body */}
                          {block.type === 'text' && (
                            <TextBlockEditor
                              block={block}
                              onChange={(markdown) =>
                                updateSingleBlock(bIdx, { ...block, markdown })
                              }
                            />
                          )}

                          {block.type === 'image' && (
                            <SingleImageBlockEditor
                              block={block}
                              onChange={(patch) =>
                                updateSingleBlock(bIdx, { ...block, ...patch })
                              }
                              onUploadImage={onUploadImage}
                              showToast={showToast}
                            />
                          )}

                          {block.type === 'carousel' && (
                            <CarouselBlockEditor
                              block={block}
                              onChange={(patch) =>
                                updateSingleBlock(bIdx, { ...block, ...patch })
                              }
                              onUploadImage={onUploadImage}
                              showToast={showToast}
                            />
                          )}
                        </div>
                      );
                    })}

                    {/* Add Block Action Bar */}
                    <div className="p-3 rounded-2xl border border-dashed border-[#334155] bg-[#0f172a]/50 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#94a3b8]">
                        Tambah bagian baru di bawah:
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addBlock('text')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] border border-[#334155] text-xs font-semibold text-sky-300 cursor-pointer transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>+ Blok Teks</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => addBlock('image')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] border border-[#334155] text-xs font-semibold text-amber-300 cursor-pointer transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>+ Blok Gambar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => addBlock('carousel')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-xs font-semibold text-emerald-300 cursor-pointer transition-colors"
                        >
                          <Images className="w-3.5 h-3.5" />
                          <span>+ Blok Carousel</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="news-root !min-h-0 rounded-xl p-5 sm:p-6 border border-[#334155] max-h-[75vh] overflow-y-auto"
                    data-news-theme="paper"
                  >
                    <div className="mac-window p-5 sm:p-6">
                      <ArticleBlocksRenderer article={selectedArticle} />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Save Reminder */}
              <div className="pt-3 border-t border-[#334155] flex items-center justify-between gap-3">
                <span className="text-xs text-[#94a3b8] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Klik &ldquo;Terapkan Perubahan&rdquo; atau &ldquo;Simpan ke File Code&rdquo; di kanan atas.</span>
                </span>
                <button type="button" onClick={onSave} className={btnSuccess + ' !py-2 !text-xs'}>
                  <Save className="w-3.5 h-3.5" />
                  <span>Terapkan</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsEditor;
