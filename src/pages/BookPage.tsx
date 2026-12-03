import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { StripeCheckoutButton } from '../components/StripeCheckoutButton';
import { BookCover } from '../components/BookCover';
import { PreorderLink } from '../components/PreorderLink';
import { BOOK_SUBTITLE } from '../data/book';

const ABOUT_SECTION_ID = 'about-the-book';

/** Smooth-scrolls to About the Book, or jumps there for people who prefer reduced motion. */
const scrollToAbout = (event: React.MouseEvent<HTMLAnchorElement>) => {
  const section = document.getElementById(ABOUT_SECTION_ID);
  if (!section) return;
  event.preventDefault();
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
};

export const BookPage = () => {
  const heroAnimation = useScrollAnimation();
  const synopsisAnimation = useScrollAnimation();
  const socialProofAnimation = useScrollAnimation();
  const journalAnimation = useScrollAnimation();

  return (
    <div className={`min-h-screen bg-gradient-to-br from-white via-primary-50/30 to-primary-100/20 relative transition-all duration-300 page-top`}>
      {/* Clean background elements - consistent with other pages */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 -left-40 w-96 h-96 bg-primary-400/3 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 -right-48 w-80 h-80 bg-primary-500/4 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary-300/2 rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Book Hero - Clean Professional Layout */}
        <div
          ref={heroAnimation.ref}
          className={`py-16 transition-all duration-700 ${
            heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Clean Book Cover Section (embedded real cover) */}
            <div className="text-center lg:text-left">
              <div className="relative inline-block">
                <BookCover glow className="w-80 max-w-[min(100%,54vh)] rounded-md shadow-2xl ring-1 ring-black/5" />
                {/* Status Badge */}
                <div className="mt-8 text-center">
                  <PreorderLink className="border border-primary-300 bg-white/70 text-primary-600 px-4 py-2 rounded-full text-sm font-corporate font-medium transition-colors duration-300 hover:border-primary-500 hover:text-primary-600 hover:bg-white">
                    <span className="w-2 h-2 bg-primary-400 rounded-full" aria-hidden="true"></span>
                    Pre-order Now
                  </PreorderLink>
                </div>
              </div>
            </div>

            {/* Book Information */}
            <div className="text-center lg:text-left space-y-8">
              <div>
                <h1 className="font-heading text-6xl md:text-7xl font-medium text-text-primary mb-4 leading-tight tracking-tight">
                  Dancing With Wolves
                </h1>
                <p className="text-xl text-primary-500 font-corporate font-light mb-6 tracking-wide leading-relaxed text-balance">
                  {BOOK_SUBTITLE}
                </p>
              </div>

              {/* By-line. The ratings and pre-order counts that used to sit here
                  were template placeholders, not real figures, so they are gone. */}
              <p className="font-corporate text-base text-text-secondary">
                By <span className="font-medium text-text-primary">Jessie Li</span>
              </p>

              {/* CTA Buttons - consistent with site */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <PreorderLink className="bg-gradient-to-r from-primary-400 to-primary-500 text-white py-4 px-8 rounded-full text-base font-corporate font-medium text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 shadow-lg shadow-primary-400/30" />
                <a
                  href={`#${ABOUT_SECTION_ID}`}
                  onClick={scrollToAbout}
                  className="border-2 border-primary-400 text-primary-500 py-4 px-8 rounded-full text-base font-corporate font-medium text-center transition-all duration-300 hover:bg-primary-50 hover:border-primary-500"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* SYNOPSIS SECTION - Professionally Elevated */}
        <div
          ref={synopsisAnimation.ref}
          className={`py-20 transition-all duration-700 delay-200 ${
            synopsisAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <section id={ABOUT_SECTION_ID} aria-labelledby="about-book-heading" className="max-w-4xl mx-auto scroll-mt-40">
            {/* Clean section header */}
            <div className="text-center mb-16">
              <h2 id="about-book-heading" className="font-heading text-5xl md:text-6xl font-medium text-text-primary mb-6 leading-tight tracking-tight">
                About the Book
              </h2>
              <p className="text-lg text-text-secondary font-light max-w-2xl mx-auto leading-relaxed">
                A transformative guide for authentic leadership in the modern workplace
              </p>
            </div>

            {/* Synopsis - Clean elevation without glamorphism */}
            <div className="bg-white p-10 md:p-12 rounded-3xl shadow-xl border border-primary-200/30 mb-12">
              {/* Enhanced typography for synopsis */}
              <div className="prose prose-lg max-w-none">
                <div className="text-lg text-text-primary leading-relaxed space-y-6 font-light">
                  <p className="text-xl leading-relaxed">
                    <em>Dancing with Wolves</em> is a leadership guide for a new era, inviting readers—regardless of gender—to embrace the often-overlooked strengths of the feminine side. Drawing on Jessie Li’s transformative journey from engineering and investment banking into conscious leadership, it challenges the default masculine model of fear and competition, often the cause of burnout. Li’s turning point came when she shifted toward feminine leadership, prioritizing collaboration, emotional intelligence and authentic relationships, and witnessed powerful, positive change.
                  </p>

                  <p>This guide introduces Li’s <em>BALANCE</em> framework, a practical path from building self-awareness to embodying authenticity. Discover the <em>11 Qualities of Feminine Power</em>, such as leading with influence rather than dominance, trusting intuition, and embracing vulnerability as a source of strength. Practical strategies for navigating tough workplace dynamics—like handling disrespect or having your voice overlooked—equip you to respond with resilience and grace.</p>

                  <p><em>Dancing with Wolves</em> doesn’t reject masculine leadership traits; instead, it offers a blueprint for combining ‘sage’ and ‘warrior’, leveraging decisiveness and structure when needed, while nurturing connection and creativity.</p>

                  <p>Through candid interviews with female leaders at all levels and across diverse industries, this guide explores how authentic, balanced leadership can reshape company culture and inspire teams. Ultimately, <em>Dancing with Wolves</em> empowers you to thrive at work and lead from your truest self—paving the way for workplaces where every voice matters and compassionate leadership is the norm.</p>
                </div>
              </div>
            </div>

            {/* Key Features - Clean card layout */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl border border-primary-200/50 shadow-sm text-center">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">B</span>
                </div>
                <h3 className="font-heading text-xl font-medium text-text-primary mb-3">BALANCE Framework™</h3>
                <p className="text-text-secondary leading-relaxed">Practical path from self-awareness to authentic leadership embodiment</p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-primary-200/50 shadow-sm text-center">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">11</span>
                </div>
                <h3 className="font-heading text-xl font-medium text-text-primary mb-3">Feminine Power Qualities</h3>
                <p className="text-text-secondary leading-relaxed">Lead with influence, trust intuition, embrace vulnerability as strength</p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-primary-200/50 shadow-sm text-center">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">T</span>
                </div>
                <h3 className="font-heading text-xl font-medium text-text-primary mb-3">Tactics for Tough Terrains</h3>
                <p className="text-text-secondary leading-relaxed">Real stories from women across industries sharing earned wisdom and authentic voices from navigating wild terrains</p>
              </div>
            </div>
          </section>
        </div>

        {/* Testimonials - Consistent with site design */}
        <div
          ref={socialProofAnimation.ref}
          className={`py-16 transition-all duration-700 delay-300 ${
            socialProofAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <section aria-labelledby="book-testimonials-heading" className="max-w-6xl mx-auto">
            <h2 id="book-testimonials-heading" className="font-heading text-4xl font-medium text-text-primary mb-12 text-center">
              What Leaders Are Saying
            </h2>
            {/* The cards share rows (subgrid), so both dividers sit at the same height. */}
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-0">
              <figure className="grid grid-rows-subgrid row-span-2 gap-0 bg-white p-8 md:p-10 rounded-3xl border border-primary-200 shadow-lg">
                <blockquote className="flex items-center text-base md:text-lg text-text-primary leading-relaxed font-light text-pretty">
                  <p>
                    “<em>Dancing with Wolves</em> offers a clear, practical vision for modern leadership, with insights that will resonate with corporate leaders and entrepreneurs alike. Jessie Li’s BALANCE framework starts with self-awareness and brings together strengths too often treated as opposites—from decisiveness and drive to empathy and intuition. This speaks to the demands of leadership today: drawing on a broader range of qualities rather than conforming to a single ideal. Both practical and inspirational, the book invites readers to question familiar habits, recognise their blind spots and become more thoughtful, adaptable leaders.”
                  </p>
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-primary-200 text-sm md:text-base text-text-secondary">
                  <span className="block font-medium text-text-primary">— Tamara Lamunière</span>
                  <span className="block mt-1">President of Tatler Group</span>
                </figcaption>
              </figure>
              <figure className="grid grid-rows-subgrid row-span-2 gap-0 bg-white p-8 md:p-10 rounded-3xl border border-primary-200 shadow-lg">
                <blockquote className="flex items-center text-base md:text-lg text-text-primary leading-relaxed font-light text-pretty">
                  <p>
                    “This book is divinely timed; More people are seeing that the unbalanced masculine – not just in the workplace but in the world in general – is not necessarily what the world needs right now. Jessie’s ability to help us consider how to rebalance how we operate as women in the business world is needed to bring about some changes to the state of business that has been sorely needed for decades.”
                  </p>
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-primary-200 text-sm md:text-base text-text-secondary">
                  <span className="block font-medium text-text-primary">— Tash (Natashia) Jefferies</span>
                  {/* Each credential stays on one line, so breaks fall between them. */}
                  <span className="block mt-1">
                    <span className="whitespace-nowrap">5x Founder,</span>{' '}
                    <span className="whitespace-nowrap">2x TEDx Speaker,</span>{' '}
                    <span className="whitespace-nowrap">2x Best-Selling Sales Author,</span>{' '}
                    <span className="whitespace-nowrap">Past Resident Mentor for 500 Global</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>
        </div>

        {/* JOURNAL SECTION */}
        <div
          ref={journalAnimation.ref}
          className={`py-20 transition-all duration-700 delay-500 ${
            journalAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="max-w-6xl mx-auto">
            {/* Journal Content Grid */}
            <div className="grid lg:grid-cols-2 gap-20 items-center mb-12">
              {/* LEFT: Text content */}
              <div className="text-left md:pr-8">
                <div className="text-xs text-text-secondary font-corporate font-normal uppercase tracking-widest mb-6">
                  Guided Journey
                </div>
                <h3 className="font-heading text-4xl md:text-5xl font-semibold text-text-primary leading-tight mb-4">
                  Homeward: to my authentic self
                </h3>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-lg mb-6">
                  Turn inward and reconnect with your authentic self. Build self-awareness through the BALANCE framework, cultivate gratitude, reflect on your purpose, and create headspace to stay centered on your north star. A safe space for your growth and self-discovery.
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <StripeCheckoutButton
                    priceId={process.env.REACT_APP_STRIPE_JOURNAL_PRICE_ID || ''}
                    productName="Homeward: to my authentic self - Journal"
                    productType="journal"
                    className="bg-gradient-to-r from-primary-400 to-primary-500 text-white py-3 px-8 rounded-full text-sm font-corporate font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    disabled={!process.env.REACT_APP_STRIPE_JOURNAL_PRICE_ID}
                  >
                    Buy Now — USD 25
                  </StripeCheckoutButton>
                </div>
                {/* Shipping note removed per request */}
              </div>

              {/* RIGHT: Journal Image */}
              <div className="flex justify-center lg:justify-end">
                <img src="/journal.png" alt="Homeward Journal Cover" className="w-80 md:w-96 h-96 md:h-[28rem] object-cover rounded-2xl shadow-2xl border-4 border-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};