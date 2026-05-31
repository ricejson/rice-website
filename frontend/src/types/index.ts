// ============================================================
// Entity type definitions for the personal website
// ============================================================

export interface IdentityTag {
  label: string;
  sectionId: string;
}

export interface Profile {
  name: string;
  avatarUrl: string;
  identityTags: IdentityTag[];
  bio: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  isExternal: boolean;
}

export interface SocialIcon {
  platform: string;
  icon: string; // Lucide icon name
  url: string;
}

export interface SocialStats {
  label: string;
  value: number;
  formattedValue: string;
}

export interface SocialAccount {
  username?: string;
  platform: string;
  subtitle?: string;
  icon?: string;
  description: string;
  longDescription?: string;
  stats: SocialStats[];
  url: string;
  color: string;
}

export interface Skill {
  name: string;
  level: number; // 0-10
  category?: string;
}

export type PortfolioCategory = "game" | "video" | "music";

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  thumbnailUrl: string;
  description?: string;
  url: string;
  tags?: string[];
}

export interface Experience {
  company: string;
  logoUrl: string;
  role: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface SiteConfig {
  profile: Profile;
  navigation: {
    navItems: NavigationItem[];
    socialIcons: SocialIcon[];
  };
  socialAccounts: SocialAccount[];
  skills: Skill[];
  portfolio: PortfolioItem[];
  experiences: Experience[];
}
