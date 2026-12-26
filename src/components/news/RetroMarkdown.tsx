import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PixelCheck, PixelCopy } from './PixelIcons';

interface RetroMarkdownProps {
  content: string;
  isCrt?: boolean;
}

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  );
}

/** Parse lightweight inline Markdown: bold, italic, inline code, links */
function renderInline(text: string): React.ReactNode[] {
  const tokenRegex =
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="news-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }

    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (!isSafeUrl(href)) return label;
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noreferrer noopener' : undefined}
        >
          {label}
        </a>
      );
    }

    return part;
  });
}

const CodeBlock: React.FC<{ language: string; code: string; isCrt?: boolean }> = ({
  language,
  code,
  isCrt = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="news-code-block my-5 border-2 border-[var(--n-border)] shadow-[3px_3px_0_var(--n-shadow)] overflow-hidden">
      <div className="news-code-header flex items-center justify-between px-3 py-1.5 bg-[#0f131b] border-b border-slate-700 text-[11px] font-retro-mono text-slate-300">
        <span className="news-code-lang uppercase tracking-wider font-bold text-amber-300">
          {language || 'CODE'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="news-code-copy-btn inline-flex items-center gap-1 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              {isCrt ? <PixelCheck className="w-3.5 h-3.5" /> : <Check className="w-3 h-3 text-emerald-400" />}
              <span>Tersalin</span>
            </>
          ) : (
            <>
              {isCrt ? <PixelCopy className="w-3.5 h-3.5" /> : <Copy className="w-3 h-3" />}
              <span>Salin</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto bg-[var(--n-code-bg)] text-[var(--n-code-ink)] text-[13px] leading-relaxed font-retro-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export const RetroMarkdown: React.FC<RetroMarkdownProps> = ({ content, isCrt = false }) => {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block ```lang
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // skip closing ```
      blocks.push(
        <CodeBlock key={`code-${i}`} language={lang} code={codeLines.join('\n')} isCrt={isCrt} />
      );
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${i}`} />);
      i++;
      continue;
    }

    // Standalone image ![alt](url)
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      if (isSafeUrl(src) || src.startsWith('data:image/')) {
        blocks.push(
          <figure key={`img-${i}`} className="my-6">
            <div className="border-2 border-[var(--n-border)] p-1.5 bg-[var(--n-paper-alt)] shadow-[3px_3px_0_var(--n-shadow)]">
              <img
                src={src}
                alt={alt || 'Ilustrasi artikel'}
                className="w-full h-auto max-h-[460px] object-cover"
              />
            </div>
            {alt && (
              <figcaption className="mt-2 text-xs font-retro-mono text-[var(--n-ink-muted)] text-center">
                {alt}
              </figcaption>
            )}
          </figure>
        );
      }
      i++;
      continue;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      blocks.push(<h3 key={`h3-${i}`}>{renderInline(trimmed.slice(4))}</h3>);
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      blocks.push(<h2 key={`h2-${i}`}>{renderInline(trimmed.slice(3))}</h2>);
      i++;
      continue;
    }
    if (trimmed.startsWith('# ')) {
      blocks.push(<h2 key={`h1-${i}`}>{renderInline(trimmed.slice(2))}</h2>);
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote key={`bq-${i}`}>
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx} className={qIdx === quoteLines.length - 1 ? '!mb-0' : ''}>
              {renderInline(ql)}
            </p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (join consecutive plain text lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={`p-${i}`}>{renderInline(paraLines.join(' '))}</p>);
  }

  return <div className="news-prose">{blocks}</div>;
};

export default RetroMarkdown;
