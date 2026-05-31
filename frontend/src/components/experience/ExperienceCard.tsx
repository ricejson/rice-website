import { Card, CardContent } from "@/components/ui/card";
import type { Experience } from "@/types";
import { Building2 } from "lucide-react";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const dateRange = experience.endDate
    ? `${experience.startDate} — ${experience.endDate}`
    : `${experience.startDate} — Present`;

  return (
    <Card>
      <CardContent>
        <div className="flex gap-4">
          {/* Logo */}
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 overflow-hidden">
            {experience.logoUrl ? (
              <img
                src={experience.logoUrl}
                alt={experience.company}
                className="size-12 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            ) : (
              <Building2 className="size-5 text-zinc-500" />
            )}
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-white">
              {experience.role} <span className="text-zinc-400 font-normal ml-4">at {experience.company}</span>
            </h3>
            <p className="mt-1 text-sm text-zinc-500">{dateRange}</p>
            {experience.description && (
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                {experience.description}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
