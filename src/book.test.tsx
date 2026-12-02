import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NewsletterProvider } from './contexts/NewsletterContext';
import { HeroSection } from './components/original/HeroSection';
import { BookPage } from './pages/BookPage';
import { ValuesPage } from './pages/ValuesPage';

// The Book page's journal section imports Stripe; keep the test offline.
jest.mock('@stripe/stripe-js', () => ({ loadStripe: () => Promise.resolve(null) }));

const PREORDER_URL = 'https://bookazine.com.hk/products/dancing-with-wolves';
const SUBTITLE = 'How to Lead Authentically and Thrive in a World Built for Men';

// Jessie's copy, verbatim except that hyphens used as dashes are proper em dashes
// and quotes/apostrophes are typographic.
const ABOUT_PARAGRAPHS = [
  'Dancing with Wolves is a leadership guide for a new era, inviting readers—regardless of gender—to embrace the often-overlooked strengths of the feminine side. Drawing on Jessie Li’s transformative journey from engineering and investment banking into conscious leadership, it challenges the default masculine model of fear and competition, often the cause of burnout. Li’s turning point came when she shifted toward feminine leadership, prioritizing collaboration, emotional intelligence and authentic relationships, and witnessed powerful, positive change.',
  'This guide introduces Li’s BALANCE framework, a practical path from building self-awareness to embodying authenticity. Discover the 11 Qualities of Feminine Power, such as leading with influence rather than dominance, trusting intuition, and embracing vulnerability as a source of strength. Practical strategies for navigating tough workplace dynamics—like handling disrespect or having your voice overlooked—equip you to respond with resilience and grace.',
  'Dancing with Wolves doesn’t reject masculine leadership traits; instead, it offers a blueprint for combining ‘sage’ and ‘warrior’, leveraging decisiveness and structure when needed, while nurturing connection and creativity.',
  'Through candid interviews with female leaders at all levels and across diverse industries, this guide explores how authentic, balanced leadership can reshape company culture and inspire teams. Ultimately, Dancing with Wolves empowers you to thrive at work and lead from your truest self—paving the way for workplaces where every voice matters and compassionate leadership is the norm.',
];

const QUOTE =
  '“Dancing with Wolves offers a clear, practical vision for modern leadership, with insights that will resonate with corporate leaders and entrepreneurs alike. Jessie Li’s BALANCE framework starts with self-awareness and brings together strengths too often treated as opposites—from decisiveness and drive to empathy and intuition. This speaks to the demands of leadership today: drawing on a broader range of qualities rather than conforming to a single ideal. Both practical and inspirational, the book invites readers to question familiar habits, recognise their blind spots and become more thoughtful, adaptable leaders.”';

const renderPage = (ui: React.ReactElement) =>
  render(
    <MemoryRouter>
      <NewsletterProvider>{ui}</NewsletterProvider>
    </MemoryRouter>
  );

const coverImages = () => screen.getAllByRole('img', { name: /dancing with wolves.*book cover/i });

const expectPreorderLink = (link: HTMLElement) => {
  expect(link).toHaveAttribute('href', PREORDER_URL);
  expect(link).toHaveAttribute('target', '_blank');
  expect(link.getAttribute('rel')).toMatch(/noopener/);
};

describe('Home page hero', () => {
  test('shows the new book cover instead of the headshot', () => {
    renderPage(<HeroSection />);

    expect(coverImages()[0]).toHaveAttribute('src', '/book-cover.jpg');
    expect(screen.queryByAltText(/headshot/i)).not.toBeInTheDocument();
  });

  test('shows the new subtitle', () => {
    renderPage(<HeroSection />);
    expect(screen.getByText(SUBTITLE)).toBeInTheDocument();
  });

  test('replaces "Coming Soon" with a Pre-order Now link to Bookazine', () => {
    renderPage(<HeroSection />);

    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
    expectPreorderLink(screen.getByRole('link', { name: /pre-order now/i }));
  });
});

describe('Book page', () => {
  test('shows the new cover and subtitle', () => {
    renderPage(<BookPage />);

    expect(coverImages()[0]).toHaveAttribute('src', '/book-cover.jpg');
    expect(screen.getByText(SUBTITLE)).toBeInTheDocument();
  });

  test('uses Pre-order Now links instead of "Coming Soon"', () => {
    renderPage(<BookPage />);

    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /pre-order now/i });
    expect(links).toHaveLength(2);
    links.forEach(expectPreorderLink);
  });

  test('Learn More scrolls down to About the Book', () => {
    renderPage(<BookPage />);
    const about = screen.getByRole('region', { name: /about the book/i });
    const scrollIntoView = jest.fn();
    about.scrollIntoView = scrollIntoView;

    const learnMore = screen.getByRole('link', { name: /learn more/i });
    expect(learnMore).toHaveAttribute('href', `#${about.id}`);

    learnMore.click();
    expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: 'start' }));
  });

  test('has the new About the Book text, word for word, with proper dashes', () => {
    renderPage(<BookPage />);
    const about = screen.getByRole('region', { name: /about the book/i });
    const synopsis = within(about)
      .getByText(/is a leadership guide for a new era/)
      .closest('div') as HTMLElement;
    const paragraphs = Array.from(synopsis.querySelectorAll('p')).map((p) =>
      (p.textContent || '').replace(/\s+/g, ' ').trim()
    );

    expect(paragraphs).toEqual(ABOUT_PARAGRAPHS);
  });

  test('shows exactly one testimonial, from Tamara Lamunière', () => {
    renderPage(<BookPage />);
    const section = screen.getByRole('region', { name: /what leaders are saying/i });
    const quotes = within(section).getAllByRole('figure');

    expect(quotes).toHaveLength(1);
    expect(within(quotes[0]).getByRole('blockquote')).toHaveTextContent(QUOTE, { normalizeWhitespace: true });
    expect(quotes[0]).toHaveTextContent('— Tamara Lamunière, President of Tatler Group');
    expect(section).not.toHaveTextContent(/Wall Street Journal/);
  });
});

describe('Values page', () => {
  test('shows the new book cover', () => {
    renderPage(<ValuesPage />);

    expect(coverImages()[0]).toHaveAttribute('src', '/book-cover.jpg');
    expect(document.querySelector('img[src="/cover-softcover.png"]')).toBeNull();
  });
});

describe('Site layout and content guarantees', () => {
  test('every page clears the banner with the shared spacing class', () => {
    const fs = require('fs');
    const path = require('path');
    const dir = path.join(__dirname, 'pages');
    const offenders = fs
      .readdirSync(dir)
      .filter((f: string) => f.endsWith('.tsx'))
      .filter((f: string) => /\bpt-32\b|\bpt-20\b/.test(fs.readFileSync(path.join(dir, f), 'utf8')));

    expect(offenders).toEqual([]);
  });

  test('the bundled episode list carries the whole back catalogue', () => {
    const { PODCAST_EPISODES } = require('./data/podcast');

    expect(PODCAST_EPISODES.length).toBeGreaterThanOrEqual(14);
    // Newest first, numbered so EP 01 stays EP 01 as the show grows.
    expect(PODCAST_EPISODES[0].number).toBe(PODCAST_EPISODES.length);
    expect(PODCAST_EPISODES[PODCAST_EPISODES.length - 1].number).toBe(1);
    const dates = PODCAST_EPISODES.map((e: { date: string }) => e.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  test('bundled descriptions drop chapter lists and social blocks', () => {
    const { PODCAST_EPISODES } = require('./data/podcast');

    PODCAST_EPISODES.forEach((episode: { description: string; title: string }) => {
      expect(episode.description).not.toMatch(/^\s*\d{1,2}:\d{2}/m);
      expect(episode.description).not.toMatch(/Follow .*:\s*$/m);
      expect(episode.description).not.toMatch(/Get to know us/i);
      expect(episode.description.length).toBeGreaterThan(50);
    });
  });
});

describe('Book page claims', () => {
  test('carries no unverified ratings, pre-order counts or rankings', () => {
    renderPage(<BookPage />);
    const page = document.body;

    expect(page).not.toHaveTextContent(/4\.8/);
    expect(page).not.toHaveTextContent(/50K\+/i);
    expect(page).not.toHaveTextContent(/pre-orders/i);
    expect(page).not.toHaveTextContent(/Harvard Review Featured/i);
    expect(page).not.toHaveTextContent(/TEDx Speaker/i);
    expect(page).not.toHaveTextContent(/Fortune 500/i);
    // The by-line itself stays.
    expect(screen.getAllByText(/Jessie Li/).length).toBeGreaterThan(0);
  });
});
