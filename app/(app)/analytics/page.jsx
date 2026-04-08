"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { getUserAnalytics } from "@/actions/analytics/getAnalytics";
import { updateActivity } from "@/actions/analytics/updateDailyActivity";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { TrendingUp, Flame, Calendar, Activity, AlertCircle, RefreshCw } from "lucide-react";

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) loadAnalytics();
  }, [user]);

  async function loadAnalytics() {
    setLoading(true);
    setError(null);
    try {

      await updateActivity(user.uid);
    } catch (e) {

      console.error("[Analytics] updateActivity failed:", e);
    }
    const result = await getUserAnalytics(user.uid);
    if (result.success) {
      setData(result.data);
    } else {
      setError(result.error);
      toast.error(result.error);
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-10 w-48 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-40 rounded-2xl" />
          <Skeleton className="h-40 rounded-2xl" />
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
            Failed to load analytics
          </h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={loadAnalytics} variant="outline" className="rounded-xl">
            <RefreshCw className="size-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const { streak, dailyActivity } = data;

  const today = new Date();
  const activityMap = new Set(dailyActivity || []);
  const daysArray = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (29 - i));
    const dateStr = d.toISOString().split("T")[0];
    return {
      date: dateStr,
      active: activityMap.has(dateStr),
    };
  });

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-2">
          <TrendingUp className="size-6 text-primary" />
          Analytics
        </h1>
        <p className="text-muted-foreground">
          Monitor your consistency and activity patterns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="glass-card p-8 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-colors" />
          <div className="size-16 rounded-full bg-orange-500/20 flex items-center justify-center mb-4 relative z-10">
            <Flame className="size-8 text-orange-500" />
          </div>
          <p className="text-sm font-medium text-muted-foreground mb-1 relative z-10">
            Current Streak
          </p>
          <div className="flex items-baseline gap-2 relative z-10">
            <h3 className="text-5xl font-bold text-foreground">{streak}</h3>
            <span className="text-muted-foreground">days</span>
          </div>
        </div>

        <div className="glass-card p-8 flex flex-col justify-center">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="size-4 text-primary" />
            Activity Tracking
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your streak increases for every consecutive day you are active on the platform.
            Solving problems, chatting with AI, or viewing topics all count towards your
            daily activity. Keep the momentum going!
          </p>
        </div>
      </div>

      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="size-5 text-primary" />
          <h3 className="font-semibold text-foreground">Last 30 Days Activity</h3>
        </div>

        <div className="flex flex-wrap gap-2 md:gap-3 justify-center sm:justify-start">
          {daysArray.map((day, i) => (
            <div
              key={day.date}
              className="group relative"
            >
              <div
                className={`size-6 md:size-8 rounded-sm transition-colors ${
                  day.active
                    ? "bg-primary border border-primary/50 shadow-[0_0_10px_rgba(var(--primary),0.3)]"
                    : "bg-muted border border-border/50"
                }`}
              />

              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                {new Date(day.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                {day.active ? " (Active)" : " (Inactive)"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
