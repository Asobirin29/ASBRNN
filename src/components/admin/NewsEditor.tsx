import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code,
  Edit3,
  Eye,
  Heading2,
  Heading3,
  Image as ImageIcon,
  List,
  Newspaper,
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
  slugifyTitle,
  type NewsArticle,
  type NewsCategory,
  type NewsStatus,
} from '../../types/news';
import { RetroMarkdown } from '../news/RetroMarkdown';
import '../news/news-editorial.css';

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
  'inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[#334155] text-[#94a3b8] hover:text-white text-xs font-medium transition-all cursor-pointer';

interface NewsEditorProps {
  data: NewsArticle[];
  onChange: (articles: NewsArticle[]) => void;
  onSave: () => void;
  onUploadImage: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

function createEmptyArticle(): NewsArticle {
  const today = new Date().toISOString().slice(0, 10);
  const id = `news-${Date.now()}`;
  return {
    id,
    slug: `artikel-baru-${Date.now().toString().slice(-4)}`,
    title: 'Judul Artikel Baru',
    subtitle: 'Subjudul singkat yang menjelaskan isi tulisan.',
    category: 'pengalaman',
    excerpt: 'Ringkasan singkat artikel yang tampil di kartu arsip News & Notes.',
    content: `## Pembuka\n\nTulis cerita, pengalaman, atau tips & trik kamu di sini.\n\n### Poin Penting\n\n- Poin pertama\n- Poin kedua\n\n> Kutipan menarik atau kesimpulan singkat.\n`,
    coverImage: '',
    tags: ['Catatan'],
    publishedAt: today,
    readingTimeMinutes: 2,
    featured: false,
    status: 'published',
  };
}

export const NewsEditor: React.FC<NewsEditorProps> = ({
  data,
  onChange,
  onSave,
  onUploadImage,
  showToast,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(() => data[0]?.id ?? null);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<NewsCategory | 'all'>('all');
  const [editorMode, setEditorMode] = useState<'write' | 'preview'>('write');
  const [newTag, setNewTag] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const selectedArticle = useMemo(
    () => data.find((a) => a.id === selectedId) ?? data[0] ?? null,
    [data, selectedId]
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
        // Ensure only one article is featured when toggling featured on
        if (patch.featured === true && item.featured) {
          return { ...item, featured: false };
        }
        return item;
      }
      const updated = { ...item, ...patch };
      if (patch.content !== undefined) {
        updated.readingTimeMinutes = calculateReadingTime(patch.content);
      }
      return updated;
    });
    onChange(next);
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

  const insertMarkdownSnippet = (snippet: string) => {
    if (!selectedArticle) return;
    const el = textareaRef.current;
    const current = selectedArticle.content || '';
    if (!el) {
      updateSelected({ content: current + '\n' + snippet });
      return;
    }
    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const nextContent = current.slice(0, start) + snippet + current.slice(end);
    updateSelected({ content: nextContent });
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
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
            Tulis dan kelola artikel pengalaman, cerita, serta tips &amp; trik. Klik &ldquo;Simpan ke File Code&rdquo; di header atas untuk menulis permanen ke <code className="text-sky-300">src/data/newsData.ts</code>.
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
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Article List */}
        <div className="xl:col-span-4 space-y-3">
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
                        <div className="flex items-center gap-1.5">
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
                          {article.readingTimeMinutes || calculateReadingTime(article.content)} mnt
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right: Active Article Editor */}
        <div className="xl:col-span-8">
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
                <div className="flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-sky-400" />
                  <span className="text-sm font-bold text-white">Edit Artikel</span>
                  <span className="text-xs text-[#64748b] font-mono">
                    ~{selectedArticle.readingTimeMinutes || calculateReadingTime(selectedArticle.content)} mnt baca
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

              {/* Markdown Content Editor with Live Preview */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className={labelClass + ' !mb-0'}>Isi Artikel (Markdown Ringan)</label>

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
                      <span>Tulis</span>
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
                  <div className="space-y-2">
                    {/* Quick Markdown Toolbar */}
                    <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#0f172a] border border-[#334155]">
                      <button
                        type="button"
                        onClick={() => insertMarkdownSnippet('\n## Subjudul Utama\n')}
                        className={btnGhost}
                        title="Sisipkan Heading 2"
                      >
                        <Heading2 className="w-3.5 h-3.5" />
                        <span>H2</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdownSnippet('\n### Subjudul Kecil\n')}
                        className={btnGhost}
                        title="Sisipkan Heading 3"
                      >
                        <Heading3 className="w-3.5 h-3.5" />
                        <span>H3</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdownSnippet('**teks tebal**')}
                        className={btnGhost}
                        title="Tebal"
                      >
                        <span className="font-bold">B</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdownSnippet('\n> Kutipan penting di sini.\n')}
                        className={btnGhost}
                        title="Kutipan"
                      >
                        <Quote className="w-3.5 h-3.5" />
                        <span>Quote</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertMarkdownSnippet('\n```ts\n// contoh kode\nconst halo = "retro";\n```\n')
                        }
                        className={btnGhost}
                        title="Blok Kode"
                      >
                        <Code className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdownSnippet('\n- Poin 1\n- Poin 2\n')}
                        className={btnGhost}
                        title="Daftar Poin"
                      >
                        <List className="w-3.5 h-3.5" />
                        <span>List</span>
                      </button>
                    </div>

                    <textarea
                      ref={textareaRef}
                      rows={15}
                      className={inputClass + ' font-mono text-xs leading-relaxed resize-y'}
                      value={selectedArticle.content}
                      onChange={(e) => updateSelected({ content: e.target.value })}
                      placeholder="Tulis isi artikel dengan format Markdown..."
                    />
                  </div>
                ) : (
                  <div
                    className="news-root !min-h-0 rounded-xl p-5 sm:p-6 border border-[#334155] max-h-[520px] overflow-y-auto"
                    data-news-theme="paper"
                  >
                    <div className="mac-window p-5 sm:p-6">
                      <RetroMarkdown content={selectedArticle.content} />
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
