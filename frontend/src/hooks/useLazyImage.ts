import { useEffect, useRef, useState } from "react";

interface UseLazyImageOptions {
  rootMargin?: string;
  threshold?: number;
}

export function useLazyImage({ rootMargin = "200px", threshold = 0.01 }: UseLazyImageOptions = {}) {
  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  const onError = () => setHasError(true);

  return { ref, isLoaded, hasError, onError };
}
