"use client";

import { cn } from "@/lib/utils";

/**
 * RoadmapProgressBar
 *
 * Shows overall completion + per-topic breakdown bars.
 *
 * @param {{
 *   roadmap: { title: string, totalProblems: number, completedProblems: number, completionPercentage: number },
 *   topics: Array<{ id: string, topicName: string, total: number, completed: number, completionPercentage: number }>,
 *   expanded?: boolean
 * }} props
 */
export function RoadmapProgressBar({ roadmap, topics = [], expanded = false }) {
  if (!roadmap) return null;

  const { totalProblems, completedProblems, completionPercentage } = roadmap;

  return (
    <div className="space-y-4">
      {/* ── Overall bar ─────────────────────────────────────────────────── */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
              Overall Progress
            </p>
            <p className="text-2xl font-bold text-foreground">
              {completedProblems}
              <span className="text-lg font-normal text-muted-foreground">
                /{totalProblems}
              </span>
            </p>
          </div>
          <div className="size-16 rounded-full relative flex items-center justify-center">
            {/* Circular progress approximation */}
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                className="text-muted/40"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - completionPercentage / 100)}`}
                strokeLinecap="round"
                className="text-primary transition-all duration-500"
              />
            </svg>
            <span className="text-sm font-bold text-foreground z-10">
              {completionPercentage}%
            </span>
          </div>
        </div>

        {/* Bar */}
        <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
          <div
            className="h-full gradient-primary rounded-full transition-all duration-500"
            style={{ width: `${Math.max(completionPercentage, completionPercentage > 0 ? 2 : 0)}%` }}
          />
        </div>
      </div>

      {/* ── Per-topic bars ───────────────────────────────────────────────── */}
      {expanded && topics.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {topics
            .slice()
            .sort((a, b) => b.completionPercentage - a.completionPercentage)
            .map((topic) => (
              <div
                key={topic.id}
                className="glass p-4 rounded-2xl border border-border/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground capitalize truncate flex-1 mr-2">
                    {topic.topicName}
                  </span>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {topic.completed}/{topic.total}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      topic.completionPercentage === 100
                        ? "bg-emerald-500"
                        : topic.completionPercentage >= 50
                        ? "bg-amber-400"
                        : "gradient-primary"
                    )}
                    style={{
                      width: `${Math.max(topic.completionPercentage, topic.completionPercentage > 0 ? 4 : 0)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
