'use client';

import { useEffect, useState, type RefObject } from 'react';

export const useElementHeight = (
  ref: RefObject<HTMLElement | null>,
): number => {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = (): void => setHeight(element.clientHeight);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [ref]);

  return height;
};

export const useViewportWidth = (): number => {
  const [width, setWidth] = useState<number>(() => window.innerWidth);

  useEffect(() => {
    let frame = 0;
    const update = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setWidth(window.innerWidth));
    };

    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', update);
    };
  }, []);

  return width;
};

export const useViewportHeight = (): number => {
  const [height, setHeight] = useState<number>(() => window.innerHeight);

  useEffect(() => {
    let frame = 0;
    const update = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setHeight(window.innerHeight));
    };

    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', update);
    };
  }, []);

  return height;
};
