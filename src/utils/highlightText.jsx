import React from 'react';

/**
 * Escapes regex special characters so user input like "&", "(", ")", "." never crashes.
 */
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Highlights matching words or substrings safely using React elements
 * (never uses dangerouslySetInnerHTML).
 */
export function highlightText(text, query) {
  if (!text) return null;
  if (!query || typeof query !== 'string') return text;

  const trimmed = query.trim();
  if (trimmed.length < 2) return text;

  // Build unique tokens sorted longest-first so full phrase matches take priority
  const rawTokens = trimmed
    .replace(/[().,&/\\-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  const uniqueTokens = Array.from(
    new Set([trimmed, ...rawTokens].map((t) => t.toLowerCase()))
  )
    .sort((a, b) => b.length - a.length)
    .slice(0, 8)
    .map(escapeRegExp);

  if (uniqueTokens.length === 0) return text;

  let regex;
  try {
    regex = new RegExp(`(${uniqueTokens.join('|')})`, 'gi');
  } catch {
    return text;
  }

  const parts = String(text).split(regex);
  if (parts.length <= 1) return text;

  return parts.map((part, idx) => {
    // Even indices are unmatched text; odd indices are captured matches
    if (idx % 2 === 1) {
      return (
        <mark key={idx} className="match-highlight">
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
