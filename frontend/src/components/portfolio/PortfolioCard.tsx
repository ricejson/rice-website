import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLazyImage } from "@/hooks/useLazyImage";
import type { PortfolioItem } from "@/types";
import { ExternalLink, ImageOff } from "lucide-react";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  const { ref, isLoaded } = useLazyImage();
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <Card className="overflow-hidden transition-all duration-200 ease-out hover:scale-[1.03] hover:shadow-lg hover:shadow-black/40">
        {/* Thumbnail */}
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-800">
          {isLoaded && !imgError ? (
            <img
              ref={ref}
              src={item.thumbnailUrl}
              alt={item.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              {imgError ? (
                <ImageOff className="size-8 text-zinc-600" />
              ) : (
                <div className="size-8 animate-pulse rounded-full bg-zinc-700" />
              )}
            </div>
          )}
        </div>

        <CardContent className="pt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-medium text-white truncate">{item.title}</h3>
            <ExternalLink className="size-4 shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-400" />
          </div>
          {item.description && (
            <p className="mt-1 text-sm text-zinc-500 line-clamp-2">{item.description}</p>
          )}
          {item.tags && item.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </a>
  );
}
