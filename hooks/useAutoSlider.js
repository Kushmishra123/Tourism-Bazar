'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * Reusable auto-advancing horizontal slider hook with pause-on-interaction and dot/arrow sync.
 * @param {number} itemCount - Total number of items in the slider track
 * @param {number} [intervalMs=3200] - Auto-advance delay in milliseconds
 * @param {number} [gapPx=20] - Flex gap between cards in pixels
 */
export function useAutoSlider(itemCount, intervalMs = 3200, gapPx = 20) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(itemCount > 1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [manualTick, setManualTick] = useState(0);
  const sliderRef = useRef(null);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && scrollLeft < maxScroll - 4);

    if (maxScroll <= 4 || itemCount <= 1) {
      setActiveIndex(0);
    } else {
      const progress = Math.min(1, Math.max(0, scrollLeft / maxScroll));
      setActiveIndex(Math.round(progress * (itemCount - 1)));
    }
  }, [itemCount]);

  useEffect(() => {
    const frameId = requestAnimationFrame(updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      const el = sliderRef.current;
      if (!el) return;

      const { scrollLeft, scrollWidth, clientWidth } = el;
      if (scrollWidth <= clientWidth + 4) return;

      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const firstCard = el.firstElementChild;
        const cardStepWidth = firstCard
          ? firstCard.getBoundingClientRect().width + gapPx
          : Math.max(280, clientWidth * 0.75);
        el.scrollBy({ left: cardStepWidth, behavior: 'smooth' });
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPaused, intervalMs, gapPx, manualTick]);

  const scrollSlider = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    setManualTick((prev) => prev + 1);
    const firstCard = el.firstElementChild;
    const cardStepWidth = firstCard
      ? firstCard.getBoundingClientRect().width + gapPx
      : Math.max(280, el.clientWidth * 0.75);

    el.scrollBy({
      left: direction === 'left' ? -cardStepWidth : cardStepWidth,
      behavior: 'smooth',
    });
  };

  const scrollToDot = (index) => {
    const el = sliderRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 0 || itemCount <= 1) return;

    setManualTick((prev) => prev + 1);
    const targetLeft = (index / (itemCount - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const containerEvents = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onTouchStart: () => setIsPaused(true),
    onTouchEnd: () => setIsPaused(false),
  };

  const trackEvents = {
    onScroll: updateScrollState,
    onFocusCapture: () => setIsPaused(true),
    onBlurCapture: () => setIsPaused(false),
  };

  return {
    sliderRef,
    canScrollLeft,
    canScrollRight,
    activeIndex,
    scrollSlider,
    scrollToDot,
    containerEvents,
    trackEvents,
  };
}
