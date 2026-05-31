import type { SocialIcon } from "@/types";
import { Code, AtSign, Video, Camera, MessageCircle, Bookmark, Music, Link } from "lucide-react";

interface FooterProps {
  socialIcons: SocialIcon[];
  copyright: string;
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

export function Footer({ socialIcons, copyright }: FooterProps) {
  return (
    <footer className="border-t border-zinc-800 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6">
        {/* Social links */}
        <div className="flex items-center gap-6">
          {socialIcons.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              title={s.platform}
            >
              {getIcon(s.icon)}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px w-16 bg-zinc-800" />

        {/* Copyright */}
        <p className="text-sm text-zinc-600">{copyright}</p>
      </div>
    </footer>
  );
}
