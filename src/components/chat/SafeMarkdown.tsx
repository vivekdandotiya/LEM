'use client';

import React from 'react';
import Link from 'next/link';

interface SafeMarkdownProps {
  content: string;
  className?: string;
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (trimmed.startsWith('/')) return true;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:' || url.protocol === 'http:' || url.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches markdown links, bold, italic, or inline code
  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let tokenIndex = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }

    const k = `${keyPrefix}-${tokenIndex++}`;
    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3].trim();
      if (isSafeHref(href)) {
        if (href.startsWith('/')) {
          nodes.push(
            <Link
              key={k}
              href={href}
              className="text-[#C8FF32] underline decoration-[#C8FF32]/40 underline-offset-2 hover:text-[#D8FF65] transition-colors"
            >
              {label}
            </Link>
          );
        } else {
          nodes.push(
            <a
              key={k}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8FF32] underline decoration-[#C8FF32]/40 underline-offset-2 hover:text-[#D8FF65] transition-colors"
            >
              {label}
            </a>
          );
        }
      } else {
        nodes.push(label);
      }
    } else if (match[4]) {
      nodes.push(
        <strong key={k} className="font-semibold text-white">
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      nodes.push(
        <code
          key={k}
          className="px-1.5 py-0.5 rounded bg-[#101010] border border-white/10 text-[#D8FF65] text-[12px] font-mono"
        >
          {match[5]}
        </code>
      );
    } else if (match[6]) {
      nodes.push(
        <em key={k} className="italic text-[#E2E2E2]">
          {match[6]}
        </em>
      );
    }

    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }

  return nodes;
}

export function SafeMarkdown({ content, className = '' }: SafeMarkdownProps) {
  // Strip any internal lead capture protocol marker from rendered chat bubbles
  const cleaned = content.replace(/\[\[LEAD_CAPTURE_PROMPT:[\s\S]*?\]\]/g, '').trim();
  const blocks = cleaned.split(/```/);

  return (
    <div className={`space-y-2.5 text-[13.5px] leading-[1.6] text-[#EAEAEA] break-words ${className}`}>
      {blocks.map((segment, blockIdx) => {
        // Odd segments are fenced code blocks
        if (blockIdx % 2 === 1) {
          const lines = segment.split('\n');
          const codeBody = lines.length > 1 && /^[a-z0-9_-]{1,20}$/i.test(lines[0].trim())
            ? lines.slice(1).join('\n')
            : segment;
          return (
            <pre
              key={`code-${blockIdx}`}
              className="overflow-x-auto rounded-lg bg-[#101010] border border-white/10 p-3 text-[12px] font-mono text-[#D8FF65]"
            >
              <code>{codeBody.trim()}</code>
            </pre>
          );
        }

        const paragraphs = segment.split(/\n{2,}/).filter((p) => p.trim().length > 0);
        return paragraphs.map((para, pIdx) => {
          const lines = para.split('\n').map((l) => l.trimEnd());
          const isBulletList = lines.every((l) => /^[-*•]\s+/.test(l.trim()));
          const isOrderedList = lines.every((l) => /^\d+\.\s+/.test(l.trim()));

          if (isBulletList) {
            return (
              <ul key={`ul-${blockIdx}-${pIdx}`} className="space-y-1.5 pl-4 list-disc marker:text-[#C8FF32]">
                {lines.map((line, lIdx) => (
                  <li key={`li-${lIdx}`}>{renderInline(line.trim().replace(/^[-*•]\s+/, ''), `ul-${blockIdx}-${pIdx}-${lIdx}`)}</li>
                ))}
              </ul>
            );
          }

          if (isOrderedList) {
            return (
              <ol key={`ol-${blockIdx}-${pIdx}`} className="space-y-1.5 pl-4 list-decimal marker:text-[#C8FF32]">
                {lines.map((line, lIdx) => (
                  <li key={`oli-${lIdx}`}>{renderInline(line.trim().replace(/^\d+\.\s+/, ''), `ol-${blockIdx}-${pIdx}-${lIdx}`)}</li>
                ))}
              </ol>
            );
          }

          return (
            <p key={`p-${blockIdx}-${pIdx}`} className="whitespace-pre-wrap">
              {lines.map((line, lIdx) => (
                <React.Fragment key={`ln-${lIdx}`}>
                  {lIdx > 0 && <br />}
                  {renderInline(line, `p-${blockIdx}-${pIdx}-${lIdx}`)}
                </React.Fragment>
              ))}
            </p>
          );
        });
      })}
    </div>
  );
}
