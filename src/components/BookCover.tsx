import React from 'react';
import { BOOK_COVER } from '../data/book';

interface BookCoverProps {
  className?: string;
  /** Soft brand-colour glow behind the cover, for hero placements. */
  glow?: boolean;
}

/**
 * The book's front cover at its true proportions. Width and height are set
 * so the page doesn't jump while it loads; WebP is served where supported.
 */
export const BookCover = ({ className = '', glow = false }: BookCoverProps) => {
  const cover = (
    <picture className="relative block">
      <source srcSet={BOOK_COVER.webp} type="image/webp" />
      <img
        src={BOOK_COVER.src}
        alt={BOOK_COVER.alt}
        width={BOOK_COVER.width}
        height={BOOK_COVER.height}
        decoding="async"
        className={`block h-auto ${className}`}
      />
    </picture>
  );

  if (!glow) return cover;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-primary-400/25 blur-3xl"
      />
      {cover}
    </div>
  );
};
