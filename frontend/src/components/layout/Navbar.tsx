import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/lib/utils";
import type { NavigationItem, SocialIcon } from "@/types";
import { Code, AtSign, Video, Camera, MessageCircle, Bookmark, Music, Link } from "lucide-react";

interface NavbarProps {
  brandName: string;
  items: NavigationItem[];
  socialIcons: SocialIcon[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Code,
  twitter: AtSign,
  video: Video,
  instagram: Camera,
  "message-circle": MessageCircle,
  bookmark: Bookmark,
  music: Music,
};

function getIcon(iconName: string) {
  const Icon = iconMap[iconName] ?? Link;
  return <Icon className="size-4" />;
}

export function Navbar({ brandName, items, socialIcons }: NavbarProps) {
  const { scrollToHash } = useSmoothScroll();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavigationItem) => {
    if (!item.isExternal && item.href.startsWith("#")) {
      e.preventDefault();
      scrollToHash(item.href);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <a
          href="#"
          className="text-lg font-bold text-white hover:text-zinc-300 transition-colors shrink-0"
          onClick={(e) => {
            e.preventDefault();
            scrollToHash("#hero");
          }}
        >
          {brandName}
        </a>

        {/* Nav items - horizontal scrollable on mobile */}
        <div className="flex items-center gap-6 overflow-x-auto px-2 scrollbar-none">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.isExternal ? "_blank" : undefined}
              rel={item.isExternal ? "noopener noreferrer" : undefined}
              onClick={(e) => handleNavClick(e, item)}
              className={cn(
                "text-sm font-medium whitespace-nowrap transition-colors",
                "text-zinc-400 hover:text-white",
              )}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Social icons */}
        <div className="hidden items-center gap-3 sm:flex shrink-0">
          {socialIcons.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              title={s.platform}
            >
              {getIcon(s.icon)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
