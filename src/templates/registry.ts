import type { TemplateDefinition } from './types';

export const TEMPLATES_REGISTRY: TemplateDefinition[] = [
  {
    id: 'retro',
    name: 'Retro',
    tagline: 'Windows Desktop, Hard Bevels & Offset Windows',
    description: 'Tema desktop retro autentik dengan susunan 12-kolom offset windows, bevel 3D keras, frame abu-abu Windows 95, reading wells putih, telemetry CRT console, dan palet retro klasik (navy, teal, kuning, abu-abu).',
    badge: 'Retro Desktop',
    category: 'Retro',
    accentColor: '#000080',
    previewGradient: 'from-[#008080] via-[#d4d4d4] to-[#000080]',
    styleTags: ['Retro Desktop', 'Hard Bevels', 'Host Grotesk', 'IBM Plex', '12-Col Grid'],
    features: [
      'Layout 12-kolom offset windows dengan furniture otentik (titlebar navy & bevel 3D)',
      'Launch window kuning cerah & facts panel monitor dengan jam Jakarta live',
      'System telemetry bar dengan live counter & ticker arrow ritmis yang responsif',
      'README.TXT notepad memoar pengembang dengan white inset reading wells',
      'Capability window dengan side panel layer filter & tombol raised key',
      'Teal field showcase proyek dengan tombol pressed selection',
      'Setup sequence berurutan untuk jejak karir & Guestbook window',
      'Dialog window kontak & taskbar desktop retro dengan folder link'
    ],
    recommendedFor: 'Developer yang menyukai estetika desktop retro klasik yang unik, berani, sarat nostalgia komputasi, dan berkesan kuat bagi recruiter.'
  }
];

