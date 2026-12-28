import {
  NEWS_CATEGORY_META,
  calculateReadingTime,
  type NewsArticle,
  type NewsCategory,
} from '../../types/news';

export type IgStoryTheme = 'paper' | 'crt';

export interface GeneratedStoryCard {
  dataUrl: string;
  blob: Blob;
  filename: string;
}

function loadImageSafe(src?: string): Promise<HTMLImageElement | null> {
  if (!src || !src.trim()) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src)) {
      img.crossOrigin = 'anonymous';
    }
    const timer = window.setTimeout(() => resolve(null), 5000);
    img.onload = () => {
      window.clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = (text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(word);
        current = '';
      }
      if (lines.length === maxLines) {
        // Truncate last line with ellipsis
        let last = lines[maxLines - 1];
        while (last.length > 3 && ctx.measureText(`${last}...`).width > maxWidth) {
          last = last.slice(0, -1);
        }
        lines[maxLines - 1] = `${last.trimEnd()}...`;
        return lines;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawCoverImageCropped(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const imgRatio = img.width / Math.max(1, img.height);
  const boxRatio = w / Math.max(1, h);
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawCategoryPattern(
  ctx: CanvasRenderingContext2D,
  category: NewsCategory,
  x: number,
  y: number,
  w: number,
  h: number,
  isCrt: boolean
) {
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  if (isCrt) {
    if (category === 'pengalaman') {
      grad.addColorStop(0, '#a8e6cf');
      grad.addColorStop(1, '#e8d5f2');
    } else if (category === 'cerita') {
      grad.addColorStop(0, '#ffd89b');
      grad.addColorStop(1, '#ffb8a1');
    } else {
      grad.addColorStop(0, '#e8d5f2');
      grad.addColorStop(1, '#a8e6cf');
    }
  } else {
    if (category === 'pengalaman') {
      grad.addColorStop(0, '#1d4ed8');
      grad.addColorStop(1, '#0f172a');
    } else if (category === 'cerita') {
      grad.addColorStop(0, '#c2410c');
      grad.addColorStop(1, '#431407');
    } else {
      grad.addColorStop(0, '#047857');
      grad.addColorStop(1, '#052e16');
    }
  }

  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Subtle retro grid lines
  ctx.save();
  ctx.strokeStyle = isCrt ? 'rgba(74, 59, 82, 0.14)' : 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  for (let gx = x + 32; gx < x + w; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y + 32; gy < y + h; gy += 32) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }
  ctx.restore();
}

function formatDateShort(dateStr: string): string {
  if (!dateStr) return 'Baru';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export async function generateIgStoryCard(params: {
  article: NewsArticle;
  authorName: string;
  authorTagline: string;
  authorAvatarUrl?: string;
  articleUrl: string;
  theme: IgStoryTheme;
}): Promise<GeneratedStoryCard> {
  const { article, authorName, authorTagline, authorAvatarUrl, articleUrl, theme } = params;
  const isCrt = theme === 'crt';

  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  const palette = isCrt
    ? {
        desk: '#e8d5f2',
        deskDot: 'rgba(74, 59, 82, 0.12)',
        paper: '#faf3fd',
        paperAlt: '#f2e4fa',
        ink: '#4a3b52',
        muted: '#655270',
        border: '#4a3b52',
        shadow: '#ffb8a1',
        titlebar: '#ffd89b',
        badgeBg: '#a8e6cf',
        ctaBg: '#4a3b52',
        ctaInk: '#faf3fd',
      }
    : {
        desk: '#dad3c3',
        deskDot: 'rgba(23, 22, 20, 0.16)',
        paper: '#faf7f0',
        paperAlt: '#f1ece0',
        ink: '#171614',
        muted: '#585249',
        border: '#171614',
        shadow: '#171614',
        titlebar: '#f1ece0',
        badgeBg: '#dbeafe',
        ctaBg: '#171614',
        ctaInk: '#faf7f0',
      };

  // 1. Background Desk
  ctx.fillStyle = palette.desk;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = palette.deskDot;
  for (let dx = 18; dx < W; dx += 24) {
    for (let dy = 18; dy < H; dy += 24) {
      ctx.fillRect(dx, dy, 3, 3);
    }
  }

  // Top Header Ribbon above window
  ctx.fillStyle = palette.ink;
  ctx.font = '700 26px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('NEWS & NOTES • EDITORIAL DISPATCH', W / 2, 112);

  // 2. Main Retro Mac Window
  const winX = 76;
  const winY = 154;
  const winW = W - 152;
  const winH = H - 308;

  // Hard Retro Shadow
  ctx.fillStyle = palette.shadow;
  ctx.fillRect(winX + 18, winY + 18, winW, winH);
  if (isCrt) {
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(winX + 18, winY + 18, winW, winH);
  }

  // Window Surface
  ctx.fillStyle = palette.paper;
  ctx.fillRect(winX, winY, winW, winH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 6;
  ctx.strokeRect(winX, winY, winW, winH);

  // 3. Window Titlebar
  const tbH = 74;
  ctx.fillStyle = palette.titlebar;
  ctx.fillRect(winX, winY, winW, tbH);
  ctx.beginPath();
  ctx.moveTo(winX, winY + tbH);
  ctx.lineTo(winX + winW, winY + tbH);
  ctx.stroke();

  // Close box
  ctx.fillStyle = palette.paper;
  ctx.fillRect(winX + 24, winY + 21, 32, 32);
  ctx.lineWidth = 4;
  ctx.strokeRect(winX + 24, winY + 21, 32, 32);

  // Titlebar stripes
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 3;
  for (let sy = winY + 22; sy <= winY + 52; sy += 10) {
    ctx.beginPath();
    ctx.moveTo(winX + 74, sy);
    ctx.lineTo(winX + winW - 74, sy);
    ctx.stroke();
  }

  // Titlebar centered label
  const tbLabel = ` ${NEWS_CATEGORY_META[article.category].diskCode} • STORY `;
  ctx.font = '700 24px "IBM Plex Mono", ui-monospace, monospace';
  const tbTextW = ctx.measureText(tbLabel).width;
  ctx.fillStyle = palette.titlebar;
  ctx.fillRect(W / 2 - tbTextW / 2 - 12, winY + 12, tbTextW + 24, 50);
  ctx.fillStyle = palette.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tbLabel, W / 2, winY + tbH / 2 + 2);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // Content padding inside window
  const padX = winX + 48;
  const contentW = winW - 96;
  let cursorY = winY + tbH + 46;

  // 4. Category Badge & Meta Row
  const catLabel = NEWS_CATEGORY_META[article.category].label.toUpperCase();
  ctx.font = '700 24px "IBM Plex Mono", ui-monospace, monospace';
  const catW = ctx.measureText(catLabel).width + 36;
  ctx.fillStyle = palette.badgeBg;
  ctx.fillRect(padX, cursorY, catW, 48);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 4;
  ctx.strokeRect(padX, cursorY, catW, 48);
  ctx.fillStyle = palette.ink;
  ctx.fillText(catLabel, padX + 18, cursorY + 32);

  const readMins = article.readingTimeMinutes || calculateReadingTime(article);
  const metaText = `${formatDateShort(article.publishedAt)} • ${readMins} MNT BACA`;
  ctx.fillStyle = palette.muted;
  ctx.textAlign = 'right';
  ctx.fillText(metaText, padX + contentW, cursorY + 32);
  ctx.textAlign = 'left';

  cursorY += 76;

  // 5. Cover Frame
  const coverH = 470;
  const [coverImg, avatarImg] = await Promise.all([
    loadImageSafe(article.coverImage),
    loadImageSafe(authorAvatarUrl),
  ]);

  ctx.save();
  ctx.beginPath();
  ctx.rect(padX, cursorY, contentW, coverH);
  ctx.clip();
  if (coverImg) {
    drawCoverImageCropped(ctx, coverImg, padX, cursorY, contentW, coverH);
  } else {
    drawCategoryPattern(ctx, article.category, padX, cursorY, contentW, coverH, isCrt);
    ctx.fillStyle = isCrt ? '#4a3b52' : '#ffffff';
    ctx.font = '700 32px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NEWS & NOTES', W / 2, cursorY + coverH / 2 - 10);
    ctx.font = '600 24px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(NEWS_CATEGORY_META[article.category].diskCode, W / 2, cursorY + coverH / 2 + 34);
    ctx.textAlign = 'left';
  }
  ctx.restore();

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 5;
  ctx.strokeRect(padX, cursorY, contentW, coverH);

  cursorY += coverH + 46;

  // 6. Article Title
  ctx.fillStyle = palette.ink;
  ctx.font = '800 50px "Host Grotesk", "IBM Plex Sans", system-ui, sans-serif';
  const titleLines = wrapLines(ctx, article.title, contentW, 4);
  for (const line of titleLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += 62;
  }

  cursorY += 14;

  // 7. Article Excerpt
  ctx.fillStyle = palette.muted;
  ctx.font = '400 30px "IBM Plex Sans", system-ui, sans-serif';
  const excerptLines = wrapLines(ctx, article.excerpt || article.subtitle, contentW, 4);
  for (const line of excerptLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += 42;
  }

  cursorY += 20;

  // 8. Tags Row
  let tagX = padX;
  ctx.font = '700 22px "IBM Plex Mono", ui-monospace, monospace';
  for (const tag of (article.tags || []).slice(0, 3)) {
    const label = `#${tag}`;
    const tw = ctx.measureText(label).width + 28;
    if (tagX + tw > padX + contentW) break;
    ctx.fillStyle = palette.paperAlt;
    ctx.fillRect(tagX, cursorY, tw, 42);
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 3;
    ctx.strokeRect(tagX, cursorY, tw, 42);
    ctx.fillStyle = palette.ink;
    ctx.fillText(label, tagX + 14, cursorY + 28);
    tagX += tw + 14;
  }

  // 9. Author & CTA anchored near bottom of window
  const footerBoxY = winY + winH - 270;

  // Dashed divider
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(padX, footerBoxY - 26);
  ctx.lineTo(padX + contentW, footerBoxY - 26);
  ctx.stroke();
  ctx.restore();

  // Author row
  const avSize = 76;
  ctx.fillStyle = palette.paperAlt;
  ctx.fillRect(padX, footerBoxY, avSize, avSize);
  if (avatarImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(padX, footerBoxY, avSize, avSize);
    ctx.clip();
    drawCoverImageCropped(ctx, avatarImg, padX, footerBoxY, avSize, avSize);
    ctx.restore();
  }
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 4;
  ctx.strokeRect(padX, footerBoxY, avSize, avSize);

  ctx.fillStyle = palette.ink;
  ctx.font = '700 28px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText(authorName || 'Author', padX + avSize + 20, footerBoxY + 32);
  ctx.fillStyle = palette.muted;
  ctx.font = '500 22px "IBM Plex Mono", ui-monospace, monospace';
  const taglineLines = wrapLines(ctx, authorTagline || 'Developer & Writer', contentW - avSize - 24, 1);
  if (taglineLines[0]) {
    ctx.fillText(taglineLines[0], padX + avSize + 20, footerBoxY + 64);
  }

  // CTA Box
  const ctaY = footerBoxY + 106;
  const ctaH = 116;
  ctx.fillStyle = palette.ctaBg;
  ctx.fillRect(padX, ctaY, contentW, ctaH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 4;
  ctx.strokeRect(padX, ctaY, contentW, ctaH);

  ctx.fillStyle = palette.ctaInk;
  ctx.font = '700 26px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('BACA SELENGKAPNYA • TAP LINK STICKER ↗', W / 2, ctaY + 48);

  ctx.font = '500 20px "IBM Plex Mono", ui-monospace, monospace';
  const shortUrl = articleUrl.replace(/^https?:\/\//, '').slice(0, 56);
  ctx.fillText(shortUrl, W / 2, ctaY + 86);
  ctx.textAlign = 'left';

  // CRT Scanlines overlay for CRT card style
  if (isCrt) {
    ctx.fillStyle = 'rgba(168, 230, 207, 0.08)';
    for (let sy = 0; sy < H; sy += 6) {
      ctx.fillRect(0, sy, W, 2);
    }
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => {
      if (b) resolve(b);
      else reject(new Error('Gagal menghasilkan PNG Story Card'));
    }, 'image/png');
  });

  const dataUrl = canvas.toDataURL('image/png');
  const safeSlug = (article.slug || 'artikel').replace(/[^a-z0-9-_]/gi, '-');
  return {
    dataUrl,
    blob,
    filename: `story-${safeSlug}-${theme}.png`,
  };
}
