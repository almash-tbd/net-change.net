"use client";

import { useEffect } from 'react';

export default function ScrollObserver() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          
          // Handle Counter Animation
          const counterElement = entry.target.querySelector('[data-counter]');
          if (counterElement) {
            const target = parseInt(counterElement.getAttribute('data-counter') || '0');
            animateValue(counterElement as HTMLElement, 0, target, 2000);
          } else if (entry.target.hasAttribute('data-counter')) {
            const target = parseInt(entry.target.getAttribute('data-counter') || '0');
            animateValue(entry.target as HTMLElement, 0, target, 2000);
          }
        }
      });
    };

    const animateValue = (obj: HTMLElement, start: number, end: number, duration: number) => {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        obj.innerHTML = value.toString() + (end > 100 ? '+' : '%');
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    const animatedElements = document.querySelectorAll('[data-animate], [data-counter]');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
