/**
 * Skin tokens for the Project Case Study modal (Retro Windows desktop).
 */
export interface CaseStudyTheme {
  /** Base font-family applied inline to the whole modal shell (empty = inherit). */
  fontFamily: string;
  /** Backdrop overlay behind the modal. */
  overlay: string;
  /** Modal container shell. */
  container: string;
  /** Header bottom divider. */
  headerDivider: string;
  /** Category badge (FULL-STACK / MOBILE). */
  badge: string;
  /** "// role" supporting text. */
  roleText: string;
  /** Main project title. */
  title: string;
  /** Subtitle under the title. */
  subtitle: string;
  /** Close (X) button. */
  closeBtn: string;
  /** Section heading (h4) text color + weight. */
  heading: string;
  /** Accent icon color class used inside headings. */
  accentIcon: string;
  /** Three metric tile backgrounds. */
  metricBg: [string, string, string];
  /** Three metric label colors. */
  metricLabel: [string, string, string];
  /** Metric value text. */
  metricValue: string;
  /** Generic reading panel (project mandate). */
  panel: string;
  /** Architecture list item. */
  archItem: string;
  /** Architecture check icon color. */
  archIcon: string;
  /** Challenge wrapper. */
  challengeWrap: string;
  /** Challenge inner title. */
  challengeTitle: string;
  /** Challenge body text. */
  challengeBody: string;
  /** Tech stack chip. */
  stackChip: string;
  /** Active thumbnail. */
  thumbActive: string;
  /** Inactive thumbnail. */
  thumbInactive: string;
  /** "Perbesar Layar Penuh" / enlarge pill. */
  enlargeBtn: string;
  /** Gallery grid card. */
  galleryCard: string;
  /** Primary action button (Live Demo). */
  primaryBtn: string;
  /** Secondary action button (GitHub). */
  secondaryBtn: string;
  /** Muted / disabled info chip (mobile native). */
  mutedInfo: string;
  /** Muted / disabled danger chip (private repo). */
  mutedDanger: string;
  /** "Tutup Dialog" footer button. */
  closeDialogBtn: string;
}

// ── Retro Windows desktop: gray window chrome, navy titlebar, hard bevels, square ──
const RETRO: CaseStudyTheme = {
  fontFamily: 'var(--dp-typography-interface)',
  overlay: 'bg-[#008080]/70',
  container:
    'bg-[#d4d4d4] rounded-none retro-bevel-raised !shadow-[4px_4px_0px_0px_#000000] border-2',
  headerDivider: 'border-black/30',
  badge:
    'text-white bg-[#000080] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-none border border-black font-retro-mono font-bold uppercase',
  roleText: 'text-black/60 font-retro-mono font-bold',
  title: 'text-[#000080] font-retro-display font-black tracking-tight',
  subtitle: 'text-black font-retro-mono font-bold',
  closeBtn: 'rounded-none retro-key-button !px-2.5 text-black',
  heading: 'text-[#000080] font-retro-mono font-bold uppercase',
  accentIcon: 'text-[#000080]',
  metricBg: ['bg-white', 'bg-[#ffffcc]', 'bg-white'],
  metricLabel: ['text-[#000080]', 'text-[#806600]', 'text-[#008080]'],
  metricValue: 'text-black font-black',
  panel: 'text-black bg-white rounded-none retro-bevel-inset font-medium',
  archItem: 'bg-white rounded-none retro-bevel-inset text-black font-medium',
  archIcon: 'text-[#008000]',
  challengeWrap: 'bg-[#ffffcc] rounded-none retro-bevel-inset text-black',
  challengeTitle: 'text-[#806600] font-black uppercase',
  challengeBody: 'text-black font-medium',
  stackChip:
    'font-retro-mono font-bold rounded-none retro-key-button !cursor-default text-black',
  thumbActive: 'border-[#000080] ring-2 ring-[#000080]/40 scale-105 rounded-none',
  thumbInactive: 'border-black/40 opacity-70 hover:opacity-100 rounded-none',
  enlargeBtn: 'rounded-none retro-key-button text-black font-retro-mono font-bold',
  galleryCard: 'rounded-none retro-bevel-raised bg-black',
  primaryBtn: 'rounded-none retro-key-button text-black font-retro-mono font-bold !bg-[#c0c0c0]',
  secondaryBtn: 'rounded-none retro-key-button text-black font-retro-mono font-bold',
  mutedInfo: 'rounded-none retro-bevel-inset bg-white text-[#000080] font-retro-mono font-bold cursor-not-allowed',
  mutedDanger: 'rounded-none retro-bevel-inset bg-white text-[#800000] font-retro-mono font-bold cursor-not-allowed',
  closeDialogBtn: 'rounded-none retro-key-button text-black font-retro-mono font-bold',
};

export function getCaseStudyTheme(): CaseStudyTheme {
  return RETRO;
}
