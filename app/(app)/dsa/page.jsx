"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { getTopics } from "@/actions/search/getProblemsByTopic";
import { getGlobalStats } from "@/actions/search/getStats";
import { searchContent } from "@/actions/search/searchContent";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Search,
  AlertCircle,
  Hash,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DSAPage() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [globalStats, setGlobalStats] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError(null);

    const [topicsResult, statsResult] = await Promise.all([
      getTopics(),
      getGlobalStats()
    ]);

    if (topicsResult.success) {
      setTopics(topicsResult.data);
    } else {
      setError(topicsResult.error);
      toast.error(topicsResult.error);
    }

    if (statsResult.success) {
      setGlobalStats(statsResult.data);
    }

    setLoading(false);
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!searchQuery.trim() || searchQuery.trim().length < 2) return;

    setSearching(true);
    const result = await searchContent(searchQuery.trim());
    if (result.success) {
      setSearchResults(result.data);
    } else {
      toast.error(result.error);
    }
    setSearching(false);
  }

  function clearSearch() {
    setSearchQuery("");
    setSearchResults(null);
  }

  const featuredTopics = topics.slice(0, 20);
  const otherTopics = topics.slice(20);

  const totalProblems = globalStats?.total || 0;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          DSA Problems
        </h1>
        <p className="text-muted-foreground">
          Browse {totalProblems.toLocaleString()} problems across{" "}
          {topics.length} topics from LeetCode.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            id="dsa-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search problems by name..."
            className="pl-10 pr-24 h-11 bg-muted/30 border-border/50 rounded-xl focus:border-primary"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            {searchResults && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearSearch}
                className="h-7 text-xs"
              >
                Clear
              </Button>
            )}
            <Button
              type="submit"
              disabled={searching || !searchQuery.trim()}
              size="sm"
              className="h-7 gradient-primary text-white rounded-lg text-xs hover:opacity-90"
            >
              {searching ? "..." : "Search"}
            </Button>
          </div>
        </div>
      </form>

      {searchResults && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            Search Results ({Array.isArray(searchResults) ? searchResults.length : 0})
          </h2>
          {Array.isArray(searchResults) && searchResults.length > 0 ? (
            <div className="space-y-2">
              {searchResults.slice(0, 20).map((problem) => (
                <div
                  key={problem.id || problem.frontend_id || problem.title_slug}
                  className="glass-card p-4 flex items-center justify-between hover:border-primary/20 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground font-mono">
                      #{problem.frontend_id || problem.id}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {problem.title}
                    </span>
                    {problem.difficulty && (
                      <DifficultyBadge difficulty={problem.difficulty} />
                    )}
                  </div>
                  <a
                    href={`https://leetcode.com/problems/${problem.title_slug}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    Open ↗
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <p className="text-muted-foreground">No problems found.</p>
            </div>
          )}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(9)].map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      )}

      {error && !loading && (
        <div className="glass-card p-12 text-center">
          <AlertCircle className="size-10 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Failed to load topics
          </h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={loadData} variant="outline" className="rounded-xl">
            <RefreshCw className="size-4 mr-2" />
            Retry
          </Button>
        </div>
      )}

      {!loading && !error && (
        <>

          <h2 className="text-lg font-semibold mb-4 text-foreground">
            Popular Topics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {featuredTopics.map((topic) => (
              <Link key={topic.slug} href={`/dsa/${topic.slug}`}>
                <div className="glass-card p-5 hover:border-primary/20 transition-all duration-200 group cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className="size-9 rounded-xl gradient-primary-soft flex items-center justify-center">
                      <BookOpen className="size-4 text-primary" />
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm mb-1 group-hover:text-primary transition-colors">
                    {topic.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Hash className="size-3" />
                    {topic.problem_count} problems
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {otherTopics.length > 0 && (
            <>
              <h2 className="text-lg font-semibold mb-4 text-foreground">
                More Topics
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {otherTopics.map((topic) => (
                  <Link key={topic.slug} href={`/dsa/${topic.slug}`}>
                    <div className="glass p-3 rounded-xl hover:border-primary/20 transition-colors flex items-center justify-between group cursor-pointer">
                      <span className="text-sm text-foreground truncate group-hover:text-primary transition-colors">
                        {topic.name}
                      </span>
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {topic.problem_count}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

function DifficultyBadge({ difficulty }) {
  const styles = {
    Easy: "bg-easy text-easy",
    Medium: "bg-medium text-medium",
    Hard: "bg-hard text-hard",
  };

  return (
    <span
      className={`px-2 py-0.5 rounded-md text-xs font-medium ${styles[difficulty] || "bg-muted text-muted-foreground"
        }`}
    >
      {difficulty}
    </span>
  );
}
