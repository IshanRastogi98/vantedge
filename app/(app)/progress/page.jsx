"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { getUserProgress } from "@/actions/progress/getProgress";
import { getUserAnalytics } from "@/actions/analytics/getAnalytics";
import { generateSummary } from "@/actions/ai/generateSummary";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  BarChart3,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  AlertCircle,
  Loader2,
  TrendingUp,
} from "lucide-react";

export default function ProgressPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  async function loadData() {
    setLoading(true);
    setError(null);
    const result = await getUserProgress(user.uid);
    if (result.success) {
      setData(result.data);
    } else {
      setError(result.error);
      toast.error(result.error);
    }
    setLoading(false);
  }

  async function handleGenerateSummary() {
    if (!user || !data) return;
    setLoadingSummary(true);

    let streak = 0;
    try {
      const analyticsRes = await getUserAnalytics(user.uid);
      if (analyticsRes.success) streak = analyticsRes.data.streak || 0;
    } catch (e) {
      console.error(e);
    }

    const payload = { ...data, streak };

    const result = await generateSummary(payload);
    if (result.success) {
      setSummary(result.data.summary);
      toast.success("AI Summary generated!");
    } else {
      toast.error(result.error);
    }
    setLoadingSummary(false);
  }

  if (loading) {
    return (
      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-10 w-48 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 md:p-8 max-w-5xl mx-auto flex items-center justify-center min-h-[50vh]">
        <div className="glass-card p-12 text-center">
          <AlertCircle className="size-10 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Failed to load progress
          </h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={loadData} variant="outline" className="rounded-xl">
            <RefreshCw className="size-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (!data || data.totalSolved === 0) {
    return (
      <div className="p-6 md:p-8 max-w-5xl mx-auto flex items-center justify-center min-h-[70vh]">
        <div className="text-center">
          <div className="size-20 rounded-full gradient-primary-soft flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="size-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            No problems solved yet
          </h2>
          <p className="text-muted-foreground max-w-sm mx-auto mb-8">
            Start your DSA journey by heading over to the problems section. Your
            progress will appear here.
          </p>
          <Button
            onClick={() => (window.location.href = "/dsa")}
            className="gradient-primary text-white rounded-xl h-11 px-8"
          >
            Browse Problems
          </Button>
        </div>
      </div>
    );
  }

  const { easyCount, mediumCount, hardCount, totalSolved, topicProgress } = data;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-2">
          <BarChart3 className="size-6 text-primary" />
          Your Progress
        </h1>
        <p className="text-muted-foreground">
          Track your problem-solving journey and get AI-powered insights.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="glass-card p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingUp className="size-16 text-primary" />
          </div>
          <p className="text-sm font-medium text-muted-foreground mb-4">Total Solved</p>
          <div>
            <h3 className="text-4xl font-bold text-foreground">{totalSolved}</h3>
            <p className="text-xs text-primary font-medium mt-1">problems</p>
          </div>
        </div>

        <div className="glass-card p-6 border-b-4 border-b-green-500/50 flex flex-col justify-between">
          <p className="text-sm font-medium text-muted-foreground mb-4">Easy</p>
          <div>
            <h3 className="text-3xl font-bold text-foreground">{easyCount}</h3>
          </div>
        </div>

        <div className="glass-card p-6 border-b-4 border-b-amber-500/50 flex flex-col justify-between">
          <p className="text-sm font-medium text-muted-foreground mb-4">Medium</p>
          <div>
            <h3 className="text-3xl font-bold text-foreground">{mediumCount}</h3>
          </div>
        </div>

        <div className="glass-card p-6 border-b-4 border-b-red-500/50 flex flex-col justify-between">
          <p className="text-sm font-medium text-muted-foreground mb-4">Hard</p>
          <div>
            <h3 className="text-3xl font-bold text-foreground">{hardCount}</h3>
          </div>
        </div>
      </div>

      <div className="glass-card p-1">
        <div className="bg-background/50 backdrop-blur-md rounded-[calc(var(--radius)*1.8-4px)] p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl gradient-primary-soft flex items-center justify-center">
                <Sparkles className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">AI Progress Summary</h3>
                <p className="text-sm text-muted-foreground">Personalized feedback on your journey</p>
              </div>
            </div>
            <Button
              onClick={handleGenerateSummary}
              disabled={loadingSummary}
              className="gradient-primary text-white rounded-xl shadow-lg border border-white/10 shrink-0"
            >
              {loadingSummary ? (
                <Loader2 className="size-4 animate-spin mr-2" />
              ) : (
                <Sparkles className="size-4 mr-2" />
              )}
              {summary ? "Regenerate Summary" : "Generate Summary"}
            </Button>
          </div>

          {summary ? (
            <div className="prose prose-invert max-w-none text-sm leading-relaxed text-muted-foreground">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{summary}</ReactMarkdown>
            </div>
          ) : (
            <div className="bg-muted/30 border border-border/50 rounded-xl p-6 text-center">
              <p className="text-muted-foreground/70 mb-3 whitespace-pre-line">
                Ready to see how you're doing? Generate your first AI summary to get
                insights tailored to your problem-solving patterns.
              </p>
            </div>
          )}
        </div>
      </div>

      {topicProgress && topicProgress.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Topic Mastery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topicProgress.map((topic) => (
              <div key={topic.id} className="glass p-4 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-foreground capitalize">
                    {topic.id.replace(/-/g, " ")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {topic.count} solved
                  </span>
                </div>
                <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-primary rounded-full"
                    style={{ width: `${Math.max(topic.completionPercentage, 2)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
