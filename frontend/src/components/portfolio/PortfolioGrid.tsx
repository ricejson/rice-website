import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import type { PortfolioCategory, PortfolioItem } from "@/types";

interface PortfolioGridProps {
  title: string;
  category: PortfolioCategory;
  items: PortfolioItem[];
}

export function PortfolioGrid({ category, items }: PortfolioGridProps) {
  const filtered = items.filter((item) => item.category === category);

  if (filtered.length === 0) return null;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((item) => (
        <PortfolioCard key={item.id} item={item} />
      ))}
    </div>
  );
}
