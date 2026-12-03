import { FocusEvent, KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { HeroSlide, Language, translations } from '../data/portalData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { localizeDigits } from '../i18n';
import { PortalImage } from './PortalImage';

interface HeroCarouselProps {
  slides: HeroSlide[];
  language: Language;
  intervalMs?: number;
  initialSlideId?: string;
}

export function HeroCarousel({
  slides,
  language,
  intervalMs = 5000,
  initialSlideId,
}: HeroCarouselProps) {
  const t = translations[language];
  const reducedMotion = useReducedMotion();
  const resolveSlideIndex = useCallback(
    (slideId?: string) => {
      if (!slideId) return 0;
      const found = slides.findIndex((slide) => slide.id === slideId);
      return found >= 0 ? found : 0;
    },
    [slides]
  );

  const [activeIndex, setActiveIndex] = useState(() => resolveSlideIndex(initialSlideId));
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [manualInteractionTick, setManualInteractionTick] = useState(0);
  const [announceSlide, setAnnounceSlide] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveIndex(resolveSlideIndex(initialSlideId));
  }, [initialSlideId, resolveSlideIndex]);

  const totalSlides = slides.length;
  const isPaused = isHovered || isFocused || reducedMotion;

  const goToSlide = useCallback(
    (nextIndex: number, dir: 'next' | 'prev', isManual: boolean) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setDirection(dir);
      setActiveIndex(normalized);
      if (isManual) {
        setManualInteractionTick((tick) => tick + 1);
        setAnnounceSlide(true);
      }
    },
    [totalSlides]
  );

  const handleNext = useCallback(
    (isManual = true) => {
      goToSlide(activeIndex + 1, 'next', isManual);
    },
    [activeIndex, goToSlide]
  );

  const handlePrev = useCallback(
    (isManual = true) => {
      goToSlide(activeIndex - 1, 'prev', isManual);
    },
    [activeIndex, goToSlide]
  );

  // Preload adjacent slides to prevent blank frames or flickering
  useEffect(() => {
    if (totalSlides <= 1) return;
    const nextIdx = (activeIndex + 1) % totalSlides;
    const prevIdx = (activeIndex - 1 + totalSlides) % totalSlides;
    const preloadUrls = [slides[nextIdx].image, slides[prevIdx].image];
    preloadUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, [activeIndex, slides, totalSlides]);

  // Autoplay timer — pauses on hover/focus/reduced motion and resets on manual interaction
  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setTimeout(() => {
      setAnnounceSlide(false);
      setDirection('next');
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, intervalMs, isPaused, manualInteractionTick, totalSlides]);

  const handleFocusCapture = () => {
    setIsFocused(true);
  };

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext(true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev(true);
    }
  };

  const currentSlide = slides[activeIndex];

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.carousel_region_label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
      className="relative rounded-md overflow-hidden border border-outline bg-primary/5 select-none"
    >
      {/* Fixed aspect/height viewport to prevent any layout jump */}
      <div className="relative w-full h-[270px] sm:h-[330px] lg:h-[370px] overflow-hidden bg-surface-low">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const inactiveTransform =
            direction === 'next' ? 'translate-x-2' : '-translate-x-2';

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 carousel-slide ${
                isActive
                  ? 'opacity-100 translate-x-0 z-10'
                  : `opacity-0 ${inactiveTransform} z-0 pointer-events-none`
              }`}
            >
              <PortalImage
                src={slide.image}
                alt={slide.alt[language]}
                className="w-full h-full object-cover"
                fallbackIcon={slide.fallbackIcon}
                fallbackLabel={slide.title[language]}
              />
            </div>
          );
        })}

        {/* Subtle bottom scrim for dot legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent z-20 pointer-events-none"
          aria-hidden="true"
        />

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={() => handlePrev(true)}
          aria-label={t.carousel_prev}
          className="portal-btn absolute left-3 top-1/2 -translate-y-1/2 z-30 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface/90 text-primary border border-outline/80 hover:bg-surface hover:border-primary shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            chevron_left
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleNext(true)}
          aria-label={t.carousel_next}
          className="portal-btn absolute right-3 top-1/2 -translate-y-1/2 z-30 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface/90 text-primary border border-outline/80 hover:bg-surface hover:border-primary shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            chevron_right
          </span>
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-3.5 flex items-center justify-center">
          <div className="flex items-center gap-1.5" role="tablist" aria-label={t.carousel_region_label}>
            {slides.map((slide, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${t.carousel_goto_prefix} ${localizeDigits(
                    index + 1,
                    language
                  )} ${t.carousel_of} ${localizeDigits(totalSlides, language)}: ${
                    slide.title[language]
                  }`}
                  onClick={() =>
                    goToSlide(index, index >= activeIndex ? 'next' : 'prev', true)
                  }
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron ${
                    isSelected
                      ? 'w-6 bg-saffron'
                      : 'w-2.5 bg-white/75 hover:bg-white'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Screen-reader live announcement on manual navigation */}
      <div className="sr-only" aria-live={announceSlide ? 'polite' : 'off'} aria-atomic="true">
        {`${currentSlide.title[language]} — ${localizeDigits(activeIndex + 1, language)} ${
          t.carousel_of
        } ${localizeDigits(totalSlides, language)}`}
      </div>
    </div>
  );
}
