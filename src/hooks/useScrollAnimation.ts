'use client';

import { useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  _threshold?: number;
  _rootMargin?: string;
  _triggerOnce?: boolean;
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(_options: UseScrollAnimationOptions = {}) {
  const [isVisible] = useState(true);
  const ref = useRef<T>(null);

  return { ref, isVisible };
}

export function useStaggeredAnimation<T extends HTMLElement = HTMLDivElement>(itemCount: number, _delay: number = 100) {
  const visibleItems = Array.from({ length: itemCount }, (_, i) => i);
  const { ref, isVisible } = useScrollAnimation<T>();

  return { ref, isVisible, visibleItems };
}
