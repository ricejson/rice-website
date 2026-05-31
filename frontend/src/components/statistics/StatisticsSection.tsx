import statisticsData from "@/data/statistics.json";
import { RadarChart } from "./RadarChart";

interface RadarCardProps {
  title: string;
  description: string;
  genres: { name: string; value: number }[];
  color: string;
}

function RadarCard({ title, description, genres, color }: RadarCardProps) {
  return (
    <div className="w-full rounded-xl border border-zinc-800 bg-surface p-6 lg:w-1/2">
      <h3 className="font-serif text-4xl text-white">{title}</h3>
      <p className="mb-4 text-zinc-500">{description}</p>
      <RadarChart genres={genres} color={color} />
    </div>
  );
}

export function StatisticsSection() {
  return (
    <section id="statistics" className="py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        {/* Title Banner */}
        <div className="rounded-xl border border-zinc-800 bg-surface p-6 text-center">
          <h2 className="text-4xl font-bold text-orange-400">Statistics</h2>
        </div>

        {/* Cards Row */}
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <RadarCard
            title="Languages"
            description="Programming languages proficiency."
            genres={statisticsData.languages.genres}
            color="rgba(179, 226, 205, 1)"
          />
          <RadarCard
            title="DevOps & Tools"
            description="Tools and infrastructure proficiency."
            genres={statisticsData.tools.genres}
            color="rgba(179, 226, 205, 1)"
          />
        </div>

      </div>
    </section>
  );
}
