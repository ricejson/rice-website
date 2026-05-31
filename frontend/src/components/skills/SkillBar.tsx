import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

interface SkillBarProps {
  skill: Skill;
}

export function SkillBar({ skill }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
      {/* Skill name */}
      <span className="min-w-[140px] font-mono text-sm font-medium text-zinc-300">
        {skill.name}
      </span>

      {/* Progress bar - 10 blocks */}
      <div className="flex gap-1">
        {Array.from({ length: 10 }, (_, i) => {
          const isFilled = i < skill.level;
          return (
            <div
              key={i}
              className={cn(
                "h-2 w-5 rounded-sm transition-all duration-500",
                isFilled
                  ? cn("bg-white", isVisible ? "opacity-100" : "opacity-70")
                  : "bg-zinc-800 opacity-40",
              )}
              style={{
                transitionDelay: isVisible && isFilled ? `${i * 80}ms` : "0ms",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
