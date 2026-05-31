import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { SocialCard } from "@/components/social/SocialCard";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { SkillBar } from "@/components/skills/SkillBar";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { StatisticsSection } from "@/components/statistics/StatisticsSection";
import { IconCloud } from "@/components/ui/icon-cloud";
import { Marquee } from "@/components/ui/marquee";
import { BookList } from "@/components/books/BookList";

import profileData from "@/data/profile.json";
import navigationData from "@/data/navigation.json";
import socialData from "@/data/social.json";
import skillsData from "@/data/skills.json";
import portfolioRaw from "@/data/portfolio.json";
import experienceData from "@/data/experience.json";
import type { PortfolioItem } from "@/types";

const portfolio = portfolioRaw as PortfolioItem[];

function App() {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Navbar
        brandName={profileData.name}
        items={navigationData.navItems}
        socialIcons={navigationData.socialIcons}
      />

      <HeroSection profile={profileData} />

      {/* US2: Social Proof */}
      <Section id="influencer" title="Influencer" surface>
        <p className="text-center text-lg text-zinc-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          I share stories about #programing, #life-experience on the internet.
          My stories have attracted 1,080 followers.{" "}
          <span className="relative inline-block">
            <span className="absolute inset-0 bg-amber-400/30 skew-y-1 rounded-sm -mx-1" />
            <span className="relative">talk is cheap, show you my account</span>
          </span>
          .
        </p>
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee reverse pauseOnHover className="[--duration:30s]">
            {socialData.slice(0, 2).map((account, i) => (
              <SocialCard key={`top-${account.platform}-${i}`} account={account} />
            ))}
          </Marquee>
          <Marquee pauseOnHover className="[--duration:30s] mt-4">
            {socialData.slice(2).map((account, i) => (
              <SocialCard key={`bottom-${account.platform}-${i}`} account={account} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-surface to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-surface to-transparent" />
        </div>
      </Section>

      {/* US4: Skills */}
      <Section id="code" title="Code">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="lg:-ml-20 shrink-0">
            <IconCloud
            images={[
              "go", "openjdk", "typescript", "javascript", "python",
              "react", "docker", "git", "mysql", "redis",
              "apachekafka",
            ].map((slug) => `https://cdn.simpleicons.org/${slug}/${slug}`)}
            />
          </div>
          <div className="flex-1 space-y-5">
            {skillsData.map((skill) => (
              <SkillBar key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </Section>

      {/* Statistics */}
      <StatisticsSection />

      {/* US4: Experience */}
      <Section id="experience" title="Experience">
        <div className="space-y-4">
          {experienceData.map((exp) => (
            <ExperienceCard key={`${exp.company}-${exp.startDate}`} experience={exp} />
          ))}
        </div>
      </Section>

      {/* Books */}
      <BookList />

      {/* US3: Music Portfolio */}
      <Section id="music" title="Music" surface className="pt-0 md:pt-0">
        <PortfolioGrid title="Music" category="music" items={portfolio} />
      </Section>

      <Footer
        socialIcons={navigationData.socialIcons}
        copyright={`© ${new Date().getFullYear()} ${profileData.name}. All rights reserved.`}
      />
    </div>
  );
}

export default App;
