import React from 'react';
import { BOOK_PREORDER_URL } from '../data/book';

interface PreorderLinkProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Pre-order link for Dancing with Wolves. Opens the store in a new tab; the
 * arrow signals that, and screen readers hear it spelled out.
 */
export const PreorderLink = ({ className = '', children = 'Pre-order Now' }: PreorderLinkProps) => (
  <a
    href={BOOK_PREORDER_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex items-center justify-center gap-2 ${className}`}
  >
    {children}
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[0.9em] w-[0.9em] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
    <span className="sr-only"> at Bookazine (opens in a new tab)</span>
  </a>
);
