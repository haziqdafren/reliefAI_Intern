import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { BookCover } from '../BookCover';
import { PreorderLink } from '../PreorderLink';
import { BOOK_SUBTITLE } from '../../data/book';

export const HeroSection = () => {
  const coverAnimation = useScrollAnimation();
  const titleAnimation = useScrollAnimation();

  return (
    // Top padding clears the newsletter banner plus the header. The banner
    // wraps onto extra rows on narrow screens, so its real height is read from
    // --banner-height rather than assumed.
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/50 via-white to-primary-100/30 pb-20 lg:pb-28 pt-[calc(var(--banner-height,3rem)+6.5rem)] lg:pt-[calc(var(--banner-height,3rem)+8rem)]">
      {/* Soft background wash, consistent with the rest of the site */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary-400/5"></div>
        <div className="absolute -right-48 bottom-10 h-80 w-80 rounded-full bg-primary-500/5"></div>
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Book cover */}
          <div
            ref={coverAnimation.ref}
            className={`flex justify-center lg:justify-end transition-all duration-700 ${
              coverAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-52 sm:w-60 md:w-72 lg:w-full max-w-[min(24rem,52vh)]">
              <BookCover glow className="w-full rounded-md shadow-2xl ring-1 ring-black/5" />
            </div>
          </div>

          {/* Title, subtitle and call to action */}
          <div
            ref={titleAnimation.ref}
            className={`text-center lg:text-left transition-all duration-700 delay-150 ${
              titleAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[0.9] tracking-tight text-text-primary">
              DANCING WITH<br />
              <span className="text-primary-500">WOLVES</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-balance font-corporate text-lg font-medium leading-relaxed text-text-secondary sm:mt-8 md:text-xl lg:mx-0 lg:text-2xl">
              {BOOK_SUBTITLE}
            </p>

            <div className="mt-10 flex justify-center sm:mt-12 lg:justify-start">
              <PreorderLink className="whitespace-nowrap rounded-full bg-gradient-to-r from-primary-400 to-primary-500 px-8 py-5 text-center font-corporate text-lg font-bold uppercase tracking-wider text-white shadow-xl shadow-primary-400/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-400/50 sm:px-12 sm:text-xl md:px-16 md:text-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
