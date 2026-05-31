import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IdentitySwitcher } from "@/components/hero/IdentitySwitcher";
import { Card3D } from "@/components/ui/3d-card";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { MorphingText } from "@/components/ui/morphing-text";
import { Code2, Globe, Cpu, Sparkles, Music, Gamepad2 } from "lucide-react";
import type { Profile } from "@/types";

interface HeroSectionProps {
  profile: Profile;
}

const orbitIcons = [
  { Icon: Code2, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { Icon: Globe, color: "text-blue-400", bg: "bg-blue-400/10" },
  { Icon: Cpu, color: "text-amber-400", bg: "bg-amber-400/10" },
  { Icon: Sparkles, color: "text-purple-400", bg: "bg-purple-400/10" },
  { Icon: Music, color: "text-rose-400", bg: "bg-rose-400/10" },
  { Icon: Gamepad2, color: "text-cyan-400", bg: "bg-cyan-400/10" },
];

export function HeroSection({ profile }: HeroSectionProps) {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="relative flex items-center justify-center">
        {/* Orbiting Circles - desktop only */}
        <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
          <OrbitingCircles className="pointer-events-none" radius={190} duration={25} iconSize={44}>
            {orbitIcons.map(({ Icon, color, bg }, i) => (
              <div
                key={i}
                className={`flex size-full items-center justify-center rounded-full ${bg} ring-1 ring-white/10`}
              >
                <Icon className={`size-5 ${color}`} />
              </div>
            ))}
          </OrbitingCircles>

          <OrbitingCircles className="pointer-events-none" radius={250} duration={40} reverse speed={0.8} iconSize={32}>
            {orbitIcons.map(({ Icon, color, bg }, i) => (
              <div
                key={i}
                className={`flex size-full items-center justify-center rounded-full ${bg} ring-1 ring-white/5`}
              >
                <Icon className={`size-4 ${color}`} />
              </div>
            ))}
          </OrbitingCircles>

          <OrbitingCircles className="pointer-events-none" radius={300} duration={50} speed={0.6} iconSize={20} path={false}>
            {orbitIcons.map((_, i) => (
              <div
                key={i}
                className={`size-full rounded-full bg-white/10`}
              />
            ))}
          </OrbitingCircles>
        </div>

        {/* Center Card */}
        <Card3D containerClassName="w-full max-w-lg">
          <div className="rounded-2xl border border-zinc-800 bg-surface px-8 py-12">
            {/* Avatar */}
            <Avatar className="mb-8 size-28 ring-2 ring-zinc-700 ring-offset-4 ring-offset-black mx-auto md:size-36">
              <AvatarImage src={profile.avatarUrl} alt={profile.name} />
              <AvatarFallback className="text-3xl bg-zinc-800 text-zinc-400">
                {initials}
              </AvatarFallback>
            </Avatar>

            {/* Name */}
            <MorphingText
              className="text-white !text-4xl md:!text-6xl !h-14 md:!h-20"
              texts={["王佳杰", "米饭好好吃", "codeywang"]}
            />

            {/* Identity Tag List */}
            <div className="mb-6">
              <IdentitySwitcher tags={profile.identityTags} />
            </div>

            {/* Bio */}
            <p className="max-w-lg mx-auto text-lg text-zinc-400 leading-relaxed mt-4">
              {profile.bio}
            </p>
          </div>
        </Card3D>
      </div>

      {/* Mobile desktop-hint */}
      <p className="mt-8 text-sm text-zinc-600 md:hidden">
        View on desktop for better experience
      </p>
    </section>
  );
}
