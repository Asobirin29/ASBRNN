import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  Eye,
  Palette,
  ArrowRight,
  HardDrive,
  Info,
  Monitor
} from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import { TEMPLATES_REGISTRY } from '../../templates/registry';
import type { TemplateId } from '../../types/portfolio';

interface TemplateManagerProps {
  onBackToSite: () => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onSavePermanent: () => void;
  isSavingPermanent: boolean;
}

export const TemplateManager: React.FC<TemplateManagerProps> = ({
  onBackToSite,
  showToast,
  onSavePermanent,
  isSavingPermanent,
}) => {
  const { selectedTemplate, setSelectedTemplate, savePermanentToCode } = usePortfolioData();
  const isLocal = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const handleSelectTemplate = async (id: TemplateId) => {
    setSelectedTemplate(id);
    const tpl = TEMPLATES_REGISTRY.find((t) => t.id === id);
    if (isLocal) {
      const res = await savePermanentToCode({ selectedTemplate: id });
      if (res.success) {
        showToast(`Template diubah ke "${tpl?.name || id}" dan disimpan ke code! Lakukan git push agar live di Vercel & device lain.`, 'success');
      } else {
        showToast(`Template aktif di browser lokal. (${res.error || 'Gagal simpan ke file'})`, 'info');
      }
    } else {
      showToast(`Template diubah ke "${tpl?.name || id}" di browser ini. Di Vercel (hosting statis), ganti di dev lokal lalu push ke GitHub agar berubah untuk orang lain.`, 'info');
    }
  };

  const handleApplyAndPreview = async (id: TemplateId) => {
    setSelectedTemplate(id);
    const tpl = TEMPLATES_REGISTRY.find((t) => t.id === id);
    if (isLocal) {
      await savePermanentToCode({ selectedTemplate: id });
      showToast(`Menerapkan template "${tpl?.name || id}" dan menyimpan ke code...`, 'success');
    } else {
      showToast(`Menerapkan template "${tpl?.name || id}" di browser ini...`, 'success');
    }
    setTimeout(() => {
      onBackToSite();
    }, 400);
  };

  const activeTemplateDef = TEMPLATES_REGISTRY.find((t) => t.id === selectedTemplate) || TEMPLATES_REGISTRY[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-900/40 via-indigo-900/30 to-slate-900/80 rounded-2xl border border-sky-500/30 p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold border border-sky-500/30 mb-2">
              <Palette className="w-3.5 h-3.5" />
              <span>Multi-Theme Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              Manajemen & Pilihan Template Portofolio
            </h2>
            <p className="text-xs sm:text-sm text-[#94a3b8] mt-1 max-w-2xl leading-relaxed">
              Ganti desain dan nuansa portofolio kamu sesuka hati tanpa perlu memisah folder proyek! Seluruh data profil, proyek, keahlian, dan riwayat karir otomatis tersambung ke tema yang aktif.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-white text-xs sm:text-sm font-semibold border border-[#334155] transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4 text-sky-400" />
              <span>Lihat Web Portofolio</span>
            </button>
            <button
              onClick={() => onSavePermanent()}
              disabled={isSavingPermanent}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-emerald-600/20 cursor-pointer disabled:opacity-50"
            >
              <HardDrive className="w-4 h-4" />
              <span>{isSavingPermanent ? 'Menyimpan...' : 'Simpan ke File Code'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Device & Vercel Sync Notice */}
      <div className={`p-4 rounded-2xl border flex items-start gap-3.5 text-xs ${
        isLocal
          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
          : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
      }`}>
        <Info className="w-5 h-5 shrink-0 mt-0.5 text-sky-400" />
        <div className="space-y-1">
          <p className="font-bold text-white text-sm">
            {isLocal ? '🖥️ Dev Lokal Aktif — Auto-Save ke portfolioData.ts Aktif' : '☁️ Vercel Cloud Hosting (Statis)'}
          </p>
          <p className="text-slate-300 leading-relaxed">
            {isLocal
              ? 'Memilih template di sini otomatis tersimpan ke "src/data/portfolioData.ts". Setelah memilih template atau menghapus proyek yang tidak perlu, jalankan "git push origin main" ke GitHub agar Vercel otomatis me-redeploy dan semua pengunjung di perangkat lain melihat perubahan yang sama.'
              : 'Anda sedang membuka admin langsung di Vercel. Mengubah template di sini hanya mengubah tampilan di browser perangkat ini (localStorage). Agar perangkat orang lain ikut berubah, ubah template di localhost lalu lakukan git push ke GitHub.'}
          </p>
        </div>
      </div>

      {/* Active Template Status Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#1e293b] border border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 shrink-0">
            <Monitor className="w-5 h-5 text-yellow-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#94a3b8] font-medium">Tema yang sedang aktif:</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                <CheckCircle2 className="w-3 h-3" />
                LIVE AKTIF
              </span>
            </div>
            <h3 className="text-base font-bold text-white mt-0.5">
              {activeTemplateDef.name}{' '}
              <span className="text-xs font-normal text-sky-400">({activeTemplateDef.category})</span>
            </h3>
            <p className="text-xs text-[#94a3b8] mt-0.5">{activeTemplateDef.tagline}</p>
          </div>
        </div>

        <button
          onClick={onBackToSite}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-md shadow-sky-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <span>Preview Web Sekarang</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid of All Available Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
        {TEMPLATES_REGISTRY.map((template) => {
          const isActive = selectedTemplate === template.id;

          return (
            <div
              key={template.id}
              className={`rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg ${
                isActive
                  ? 'bg-[#182338] border-sky-500 ring-2 ring-sky-500/30'
                  : 'bg-[#1e293b] border-[#334155] hover:border-slate-500 hover:bg-[#222f44]'
              }`}
            >
              {/* Template Miniature Mockup Banner */}
              <div className="p-4 sm:p-5 border-b border-[#334155] relative overflow-hidden bg-gradient-to-br from-[#0f172a] to-[#1e293b]">
                {/* Visual miniature mockup tailored to Retro */}
                <div className="h-32 sm:h-36 rounded-xl border border-slate-700/60 p-3 overflow-hidden relative shadow-inner flex flex-col justify-between select-none">
                  {template.id === 'retro' && (
                    <div className="h-full bg-[#008080] rounded-lg p-2 flex flex-col justify-between text-black border-2 border-[#808080] relative overflow-hidden select-none">
                      <div className="bg-[#000080] text-white px-1.5 py-0.5 text-[8px] flex items-center justify-between font-bold">
                        <span className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 bg-yellow-400 text-black flex items-center justify-center text-[7px] font-black">95</span>
                          <span>RETRO_DESKTOP.EXE</span>
                        </span>
                        <span className="text-[7px]">_ □ ✕</span>
                      </div>
                      <div className="grid grid-cols-12 gap-1 my-1">
                        <div className="col-span-7 bg-[#ffff00] p-1 border border-black text-[7px] font-bold">
                          <span className="block text-[8px] font-black uppercase text-black">RETRO OS</span>
                          <span className="text-black/70 text-[6px]">12-COL OFFSET</span>
                        </div>
                        <div className="col-span-5 bg-[#d4d4d4] p-1 border border-black text-[6px]">
                          <span className="text-[#000080] font-bold block">MONITOR.DAT</span>
                          <span className="text-emerald-700 font-mono">LIVE WIB</span>
                        </div>
                      </div>
                      <div className="bg-[#000080] text-white px-1.5 py-0.5 text-[7px] font-bold flex items-center justify-between">
                        <span>TELEMETRY</span>
                        <span className="text-yellow-300 font-mono">»» ACTIVE</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white tracking-wide">
                      {template.name}
                    </span>
                    {isActive && (
                      <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-400 text-[10px] font-bold border border-sky-500/30">
                        Aktif
                      </span>
                    )}
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-[#0f172a] text-[#94a3b8] text-[11px] font-semibold border border-[#334155]">
                    {template.badge}
                  </span>
                </div>

                <p className="text-xs text-sky-400 font-medium mt-0.5">{template.tagline}</p>
              </div>

              {/* Template Body */}
              <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    {template.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider">
                      Fitur Utama:
                    </span>
                    <ul className="space-y-1 text-xs text-[#cbd5e1]">
                      {template.features.slice(0, 4).map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Style tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {template.styleTags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-[#0f172a] text-[10px] font-medium text-[#94a3b8] border border-[#334155]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 mt-2 border-t border-[#334155] flex items-center gap-2">
                  {isActive ? (
                    <>
                      <button
                        disabled
                        className="flex-1 py-2 px-3 rounded-xl bg-sky-600/20 border border-sky-500/40 text-sky-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-default"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                        <span>Sedang Digunakan</span>
                      </button>
                      <button
                        onClick={onBackToSite}
                        className="py-2 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        title="Buka Website"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Lihat Web</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleSelectTemplate(template.id)}
                        className="flex-1 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md shadow-sky-600/20 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Gunakan Template</span>
                      </button>
                      <button
                        onClick={() => handleApplyAndPreview(template.id)}
                        className="py-2 px-3 rounded-xl bg-[#0f172a] hover:bg-[#334155] border border-[#334155] text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                        title="Terapkan dan langsung lihat di website"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Langsung Preview</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pro Tip Card */}
      <div className="p-5 rounded-2xl bg-[#1e293b] border border-[#334155] flex items-start gap-3.5 text-xs text-[#94a3b8]">
        <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-white text-sm">Bagaimana cara kerja sistem template ini?</p>
          <p className="leading-relaxed">
            Semua template terhubung ke sumber data portofolio yang sama (<code className="text-sky-300">src/data/portfolioData.ts</code>). Saat kamu mengubah template, kamu tidak perlu menginput ulang profil, proyek, keahlian, atau foto. Cukup pilih tema yang kamu sukai, lalu klik <span className="font-bold text-emerald-400">"Simpan ke File Code"</span> di pojok kanan atas agar tema pilihanmu tersimpan permanen di kode proyek!
          </p>
        </div>
      </div>
    </div>
  );
};

export default TemplateManager;

