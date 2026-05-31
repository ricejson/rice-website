import { Section } from "@/components/layout/Section";
import booksData from "@/data/books.json";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

type ReadingStatus = "read" | "reading" | "want-to-read";

const statusConfig: Record<ReadingStatus, { label: string; className: string }> = {
  read: {
    label: "Read",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  reading: {
    label: "Reading",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  "want-to-read": {
    label: "Want to Read",
    className: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  },
};

function StarRating({ rating }: { rating: number }) {
  if (rating === 0) return null;
  return (
    <div className="flex gap-0.5 mt-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "text-xs",
            i < rating ? "text-amber-400" : "text-zinc-700",
          )}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function BookList() {
  return (
    <Section id="books" title="Books" surface className="pb-12 md:pb-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {booksData.map((book) => {
          const status = statusConfig[book.status as ReadingStatus];
          const isLink = !!(book as any).url;
          const Tag = isLink ? "a" : "div";
          return (
            <Tag
              key={book.title}
              {...(isLink
                ? { href: (book as any).url, target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={cn(
                "bg-surface rounded-xl border border-zinc-800 p-5 transition-all duration-200 hover:border-zinc-700 hover:shadow-lg hover:shadow-black/20",
                isLink && "cursor-pointer",
              )}
            >
              {/* Cover */}
              <div className="mb-4 aspect-[3/4] bg-zinc-800 rounded-lg flex items-center justify-center overflow-hidden">
                {book.coverUrl ? (
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <BookOpen className="size-10 text-zinc-600" />
                )}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2">
                {book.title}
              </h3>

              {/* Author */}
              <p className="mt-1 text-xs text-zinc-500">{book.author}</p>

              {/* Rating */}
              <StarRating rating={book.rating} />

              {/* Status badge */}
              <span
                className={cn(
                  "inline-block mt-3 text-xs font-medium px-2 py-0.5 rounded-full border",
                  status.className,
                )}
              >
                {status.label}
              </span>
            </Tag>
          );
        })}
      </div>
    </Section>
  );
}
