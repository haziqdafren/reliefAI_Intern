import React from 'react';
import { BOOK_COVER } from '../data/book';

interface BookCoverProps {
  className?: string;
}

/**
 * The book's front cover at its true proportions. Width and height are set
 * so the page doesn't jump while it loads; WebP is served where supported.
 */
export const BookCover = ({ className = '' }: BookCoverProps) => (
  <picture className="block">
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
