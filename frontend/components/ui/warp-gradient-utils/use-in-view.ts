"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Whether an element is on screen. Returns a callback ref to put on the
 * element and the current answer; the observer is created once the element
 * exists and removed when it goes away.
 */
export function useInView<T extends Element>(
  options?: IntersectionObserverInit,
): [(node: T | null) => void, boolean] {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  const observe = useCallback((next: T | null) => setNode(next), []);
  const rootMargin = options?.rootMargin;
  const threshold = options?.threshold;

  useEffect(() => {
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { rootMargin, threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, rootMargin, threshold]);

  return [observe, inView];
}
