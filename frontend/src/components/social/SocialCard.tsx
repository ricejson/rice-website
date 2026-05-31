import type { SocialAccount } from "@/types";

interface SocialCardProps {
  account: SocialAccount;
}

export function SocialCard({ account }: SocialCardProps) {
  return (
    <a
      href={account.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-80 shrink-0"
    >
      <div className="rounded-2xl border border-zinc-800 bg-surface overflow-hidden transition-all duration-200 hover:border-zinc-700 hover:shadow-lg hover:shadow-black/20">
        {/* Colored accent bar */}
        <div className="h-1 w-full" style={{ backgroundColor: account.color }} />

        <div className="flex flex-col px-6 py-6">
          {/* Username */}
          {account.username && (
            <span className="text-lg font-bold text-white mb-1">
              {account.username}
            </span>
          )}

          {/* Platform name */}
          <span className="text-sm font-medium text-zinc-400 mb-4">
            {account.platform}
          </span>

          {/* Stats */}
          <div className="flex flex-nowrap gap-x-4 gap-y-1 mb-4">
            {account.stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-1.5 shrink-0">
                <span className="text-lg font-bold text-white tabular-nums">
                  {stat.formattedValue}
                </span>
                <span className="text-xs text-zinc-500">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-zinc-400 leading-relaxed">
            {account.description}
          </p>
        </div>
      </div>
    </a>
  );
}
