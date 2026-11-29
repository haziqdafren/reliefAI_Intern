import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NewsletterProvider } from './contexts/NewsletterContext';
import { PodcastPage } from './pages/PodcastPage';

// The page asks the server for the live list; keep the test on the bundled copy.
beforeEach(() => {
  jest.spyOn(global, 'fetch' as never).mockImplementation(
    () => new Promise(() => {}) as never
  );
});

afterEach(() => jest.restoreAllMocks());

const renderPage = () =>
  render(
    <MemoryRouter>
      <NewsletterProvider>
        <PodcastPage />
      </NewsletterProvider>
    </MemoryRouter>
  );

const episodeTitles = () =>
  within(screen.getByRole('region', { name: /episodes/i })).getAllByRole('heading', {
    level: 3,
  });

describe('Podcast page episode list', () => {
  test('shows only the first five episodes to begin with', () => {
    renderPage();
    expect(episodeTitles()).toHaveLength(5);
  });

  test('says how many are shown out of the total', () => {
    renderPage();
    expect(screen.getByRole('button', { name: /show 5 more/i })).toBeInTheDocument();
    expect(screen.getByText(/showing 5 of 14/i)).toBeInTheDocument();
  });

  test('reveals five more each time, newest first throughout', () => {
    renderPage();

    const firstTitle = episodeTitles()[0].textContent;

    fireEvent.click(screen.getByRole('button', { name: /show 5 more/i }));
    expect(episodeTitles()).toHaveLength(10);
    expect(episodeTitles()[0].textContent).toBe(firstTitle);

    fireEvent.click(screen.getByRole('button', { name: /show 4 more/i }));
    expect(episodeTitles()).toHaveLength(14);
  });

  test('hides the button once every episode is shown', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: /show 5 more/i }));
    fireEvent.click(screen.getByRole('button', { name: /show 4 more/i }));

    expect(screen.queryByRole('button', { name: /show .* more/i })).not.toBeInTheDocument();
    expect(screen.getByText(/showing all 14 episodes/i)).toBeInTheDocument();
  });
});
