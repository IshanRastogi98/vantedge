"use client";

import { useState, useEffect, use } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { getProblemsByTopic } from "@/actions/search/getProblemsByTopic";
import { toggleProblemStatus } from "@/actions/progress/toggleProblemStatus";
import { getSolvedProblems } from "@/services/progressService";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Search,
  ExternalLink,
  Check,
  Circle,
  AlertCircle,
  RefreshCw,
  Loader2,
  BookOpen,
} from "lucide-react";
import { devLog } from "@/utils/helpers";

export default function TopicPage({ params }) {
  const resolvedParams = use(params);
  const topicSlug = resolvedParams.topic;
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [totalProblems, setTotalProblems] = useState(0);
  const [solvedIds, setSolvedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");
  const [togglingId, setTogglingId] = useState(null);
  const [skip, setSkip] = useState(0);
  const limit = 50;

  useEffect(() => {
    loadProblems();
  }, [topicSlug, skip]);

  useEffect(() => {
    if (user) loadSolvedProblems();
  }, [user]);

  async function loadProblems() {
    setLoading(true);
    setError(null);
    const result = await getProblemsByTopic(topicSlug, limit, skip);
    if (result.success) {
      setProblems(Array.isArray(result.data.problems) ? result.data.problems : []);
      setTotalProblems(result.data.total);
    } else {
      setError(result.error);
      toast.error(result.error);
    }
    setLoading(false);
  }

  async function loadSolvedProblems() {
    try {
      const solved = await getSolvedProblems(user.uid);
      setSolvedIds(new Set(solved.map((p) => String(p.problemId))));
    } catch {

    }
  }

  async function handleToggle(problem) {
    if (!user) return;
    const problemId = String(problem.frontend_id || problem.id);
    setTogglingId(problemId);
    devLog("toggleProblemStatus", {
      userId: user.uid,
      problemId,
      title: problem.title,
      difficulty: problem.difficulty,
    });
    const result = await toggleProblemStatus({
      userId: user.uid,
      problemId,
      title: problem.title,
      difficulty: problem.difficulty,
      title_slug: problem.title_slug,
    });

    if (result.success) {
      setSolvedIds((prev) => {
        const next = new Set(prev);
        if (result.data.solved) {
          next.add(problemId);
          toast.success("Problem marked as solved!");
        } else {
          next.delete(problemId);
          toast.info("Problem marked as unsolved.");
        }
        return next;
      });
    } else {
      toast.error(result.error);
    }

    setTogglingId(null);
  }

  const topicName = topicSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const filteredProblems = problems.filter((p) =>
    p.title?.toLowerCase().includes(filter.toLowerCase())
  );

  const solvedCount = problems.filter((p) =>
    solvedIds.has(String(p.frontend_id || p.id))
  ).length;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">

      <div className="mb-6">
        <Link
          href="/dsa"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
        >
          <ArrowLeft className="size-3.5" />
          Back to Topics
        </Link>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
              <div className="size-9 rounded-xl gradient-primary-soft flex items-center justify-center">
                <BookOpen className="size-4 text-primary" />
              </div>
              {topicName}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {totalProblems} problems • {solvedCount} solved
            </p>
          </div>

          {totalProblems > 0 && (
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-32 h-2 bg-muted/50 rounded-full overflow-hidden">
                <div
                  className="h-full gradient-primary rounded-full transition-all duration-500"
                  style={{
                    width: `${(solvedCount / totalProblems) * 100}%`,
                  }}
                />
              </div>
              <span className="text-sm text-muted-foreground font-mono">
                {Math.round((solvedCount / totalProblems) * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          id="topic-search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter problems..."
          className="pl-10 h-10 bg-muted/30 border-border/50 rounded-xl focus:border-primary"
        />
      </div>

      {loading && (
        <div className="space-y-2">
          {[...Array(10)].map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-xl" />
          ))}
        </div>
      )}

      {error && !loading && (
        <div className="glass-card p-12 text-center">
          <AlertCircle className="size-10 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Failed to load problems
          </h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button
            onClick={loadProblems}
            variant="outline"
            className="rounded-xl"
          >
            <RefreshCw className="size-4 mr-2" />
            Retry
          </Button>
        </div>
      )}

      {!loading && !error && filteredProblems.length === 0 && (
        <div className="glass-card p-12 text-center">
          <BookOpen className="size-10 text-muted-foreground/50 mx-auto mb-4" />
          <p className="text-muted-foreground">
            {filter
              ? "No problems match your search."
              : "No problems found for this topic."}
          </p>
        </div>
      )}

      {!loading && !error && filteredProblems.length > 0 && (
        <>

          {totalProblems > limit && !filter && (
            <div className="flex items-center justify-between border-t border-border/50 pt-6 mb-6">
              <Button
                variant="outline"
                disabled={skip === 0 || loading}
                onClick={() => setSkip((prev) => Math.max(0, prev - limit))}
                className="rounded-xl"
              >
                Previous
              </Button>
              <div className="text-sm text-muted-foreground">
                Showing {skip + 1} to {Math.min(skip + limit, totalProblems)} of {totalProblems}
              </div>
              <Button
                variant="outline"
                disabled={skip + limit >= totalProblems || loading}
                onClick={() => setSkip((prev) => prev + limit)}
                className="rounded-xl"
              >
                Next
              </Button>
            </div>
          )}
          <div className="space-y-2 mb-6">
            {filteredProblems.map((problem) => {
              const pid = String(problem.frontend_id || problem.id);
              const isSolved = solvedIds.has(pid);
              const isToggling = togglingId === pid;

              return (
                <div
                  key={pid}
                  className={`glass p-4 rounded-xl flex items-center gap-4 hover:border-primary/20 transition-all group ${isSolved ? "border-green-500/20" : ""
                    }`}
                >

                  <button
                    onClick={() => handleToggle(problem)}
                    disabled={isToggling}
                    className={`size-7 rounded-lg border flex items-center justify-center transition-all shrink-0 ${isSolved
                      ? "bg-green-500/20 border-green-500/40 text-green-500"
                      : "border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary"
                      }`}
                  >
                    {isToggling ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : isSolved ? (
                      <Check className="size-3.5" />
                    ) : (
                      <Circle className="size-3.5" />
                    )}
                  </button>

                  <span className="text-xs text-muted-foreground font-mono w-10 shrink-0">
                    #{problem.frontend_id || problem.id}
                  </span>

                  <span
                    className={`flex-1 text-sm font-medium truncate ${isSolved ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                  >
                    {problem.title}
                  </span>

                  <DifficultyBadge difficulty={problem.difficulty} />

                  <a
                    href={`https://leetcode.com/problems/${problem.title_slug}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors p-1"
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

        </>
      )}
    </div>
  );
}

function DifficultyBadge({ difficulty }) {
  if (!difficulty) return null;
  const styles = {
    Easy: "bg-easy text-easy",
    Medium: "bg-medium text-medium",
    Hard: "bg-hard text-hard",
  };

  return (
    <span
      className={`px-2 py-0.5 rounded-md text-xs font-medium shrink-0 ${styles[difficulty] || "bg-muted text-muted-foreground"
        }`}
    >
      {difficulty}
    </span>
  );
}
