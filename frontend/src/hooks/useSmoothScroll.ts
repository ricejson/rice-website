import { useCallback } from "react";

export function useSmoothScroll() {
  const scrollToElement = useCallback((elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    const id = hash.replace("#", "");
    scrollToElement(id);
    // Update URL without reload
    window.history.pushState(null, "", hash);
  }, [scrollToElement]);

  return { scrollToElement, scrollToHash };
}
