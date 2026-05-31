import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export interface IdentityTag {
  label: string;
  sectionId: string;
}

interface IdentitySwitcherProps {
  tags: IdentityTag[];
  interval?: number;
}

export function IdentitySwitcher({ tags, interval = 3000 }: IdentitySwitcherProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const { scrollToElement } = useSmoothScroll();

  const switchTo = useCallback(
    (index: number) => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setIsAnimating(false);
      }, 150);
    },
    [],
  );

  useEffect(() => {
    if (tags.length <= 1) return;
    const timer = setInterval(() => {
      switchTo((currentIndex + 1) % tags.length);
    }, interval);
    return () => clearInterval(timer);
  }, [currentIndex, tags.length, interval, switchTo]);

  const handleTagClick = (index: number, sectionId: string) => {
    switchTo(index);
    scrollToElement(sectionId);
  };

  if (tags.length === 0) return null;

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="mb-2 text-lg text-zinc-500">I'm a:</span>
      <div className="flex flex-col items-center gap-0.5">
        {tags.map((tag, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={tag.sectionId}
              type="button"
              onClick={() => handleTagClick(index, tag.sectionId)}
              className={cn(
                "cursor-pointer select-none transition-all duration-300 ease-out",
                isActive
                  ? "text-white text-xl md:text-2xl font-medium scale-100 opacity-100"
                  : "text-zinc-500 text-sm md:text-base opacity-40 hover:opacity-60 hover:text-zinc-400",
                isAnimating && isActive && "opacity-0 scale-95",
                isAnimating && index === ((currentIndex + 1) % tags.length) && "opacity-100 scale-100",
              )}
            >
              {tag.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
