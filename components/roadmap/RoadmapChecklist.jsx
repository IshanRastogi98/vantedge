"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import {
  Loader2,
  CheckCircle2,
  Circle,
  ExternalLink,
  Filter,
  Search,
  X,
  ChevronDown,
  ChevronsUpDown,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "incomplete", label: "Incomplete" },
  { key: "completed", label: "Completed" },
];

/**
 * RoadmapChecklist
 *
 * Topic-grouped checklist with:
 *  - Live search across all problem titles
 *  - Accordion expand/collapse per topic (all collapsed by default)
 *  - Auto-expand matching topics when searching
 *  - Completion filters
 *  - Optimistic checkbox toggles
 */
export function RoadmapChecklist({
  groupedItems,
  items,
  displayItems,
  filter,
  setFilter,
  toggling,
  toggleItem,
  loading,
}) {
  const [search, setSearch] = useState("");
  const [openTopics, setOpenTopics] = useState(new Set());

  // ── Search filtering ──────────────────────────────────────────────────────
  const searchedGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return groupedItems;
    return groupedItems
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.title.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [groupedItems, search]);

  // Auto-expand groups that have matching results when searching
  useEffect(() => {
    if (search.trim()) {
      setOpenTopics(new Set(searchedGroups.map((g) => g.id)));
    }
  }, [search, searchedGroups.length]);

  // ── Accordion helpers ─────────────────────────────────────────────────────
  const toggleTopic = useCallback((topicId) => {
    setOpenTopics((prev) => {
      const next = new Set(prev);
      next.has(topicId) ? next.delete(topicId) : next.add(topicId);
      return next;
    });
  }, []);

  const allOpen = searchedGroups.length > 0 && openTopics.size >= searchedGroups.length;

  function toggleAll() {
    if (allOpen) {
      setOpenTopics(new Set());
    } else {
      setOpenTopics(new Set(searchedGroups.map((g) => g.id)));
    }
  }

  // ── Filter counts ─────────────────────────────────────────────────────────
  const completedCount = items.filter((i) => i.isCompleted).length;
  const incompleteCount = items.length - completedCount;

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading && items.length === 0) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
            <div className="px-5 py-4 flex items-center gap-3">
              <div className="h-4 w-40 bg-muted rounded-lg" />
              <div className="ml-auto h-3 w-10 bg-muted rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* ── Search + Filters row ─────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <Input
            id="roadmap-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems…"
            className="pl-9 pr-9 h-10 bg-muted/30 border-border/50 rounded-xl focus:border-primary"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 shrink-0">
          <Filter className="size-4 text-muted-foreground shrink-0" />
          {FILTER_TABS.map((tab) => {
            const count =
              tab.key === "all"
                ? items.length
                : tab.key === "completed"
                ? completedCount
                : incompleteCount;
            return (
              <button
                key={tab.key}
                id={`filter-${tab.key}`}
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 border whitespace-nowrap",
                  filter === tab.key
                    ? "gradient-primary text-white border-transparent shadow-md"
                    : "border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30"
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    "ml-1.5 px-1.5 py-0.5 rounded-full text-[10px]",
                    filter === tab.key ? "bg-white/20" : "bg-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Expand / Collapse all ─────────────────────────────────────────── */}
      {searchedGroups.length > 0 && (
        <div className="flex items-center justify-between">
          {search.trim() && (
            <p className="text-xs text-muted-foreground">
              {searchedGroups.reduce((acc, g) => acc + g.items.length, 0)} result
              {searchedGroups.reduce((acc, g) => acc + g.items.length, 0) !== 1 ? "s" : ""}{" "}
              across {searchedGroups.length} topic
              {searchedGroups.length !== 1 ? "s" : ""}
            </p>
          )}
          <button
            onClick={toggleAll}
            className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronsUpDown className="size-3.5" />
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      )}

      {/* ── Empty states ──────────────────────────────────────────────────── */}
      {searchedGroups.length === 0 && (
        <div className="glass-card p-10 text-center">
          <p className="text-muted-foreground text-sm">
            {search.trim()
              ? `No problems found matching "${search}"`
              : filter === "completed"
              ? "No completed problems yet — start checking them off!"
              : filter === "incomplete"
              ? "All problems are completed 🎉"
              : "No problems in this roadmap."}
          </p>
          {search.trim() && (
            <button
              onClick={() => setSearch("")}
              className="mt-3 text-xs text-primary hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      )}

      {/* ── Accordion topic groups ────────────────────────────────────────── */}
      <div className="space-y-2">
        {searchedGroups.map((group) => (
          <TopicAccordion
            key={group.id}
            group={group}
            isOpen={openTopics.has(group.id)}
            onToggle={() => toggleTopic(group.id)}
            toggling={toggling}
            onItemToggle={toggleItem}
            searchQuery={search.trim().toLowerCase()}
          />
        ))}
      </div>

      {/* Loading refresh indicator */}
      {loading && items.length > 0 && (
        <div className="flex justify-center py-4">
          <Loader2 className="size-5 animate-spin text-primary" />
        </div>
      )}
    </div>
  );
}

// ─── TopicAccordion ───────────────────────────────────────────────────────────

function TopicAccordion({ group, isOpen, onToggle, toggling, onItemToggle, searchQuery }) {
  const completedInGroup = group.items.filter((i) => i.isCompleted).length;
  const pct =
    group.items.length > 0
      ? Math.round((completedInGroup / group.items.length) * 100)
      : 0;

  return (
    <div
      className={cn(
        "rounded-2xl border overflow-hidden transition-all duration-200",
        isOpen
          ? "border-primary/20 bg-gradient-to-b from-primary/5 to-transparent"
          : "border-border/50 glass-card hover:border-border"
      )}
    >
      {/* ── Header (clickable) ─────────────────────────────────────────── */}
      <button
        id={`topic-${group.id}`}
        aria-expanded={isOpen}
        aria-controls={`topic-panel-${group.id}`}
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-5 py-3.5 text-left"
      >
        {/* Topic name */}
        <span className="font-semibold text-foreground text-sm flex-1 truncate">
          {group.topicName}
        </span>

        {/* Stats */}
        <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">
          {completedInGroup}/{group.items.length}
        </span>

        {/* Mini progress bar */}
        <div className="hidden sm:block w-16 h-1.5 bg-muted/50 rounded-full overflow-hidden shrink-0">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              pct === 100 ? "bg-emerald-500" : "gradient-primary"
            )}
            style={{ width: `${Math.max(pct, pct > 0 ? 4 : 0)}%` }}
          />
        </div>

        {/* Percentage */}
        <span
          className={cn(
            "text-xs font-bold shrink-0 w-8 text-right",
            pct === 100 ? "text-emerald-500" : "text-primary"
          )}
        >
          {pct}%
        </span>

        {/* Chevron */}
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform duration-200 shrink-0",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* ── Problem list ───────────────────────────────────────────────── */}
      {isOpen && (
        <div
          id={`topic-panel-${group.id}`}
          role="region"
          aria-labelledby={`topic-${group.id}`}
          className="border-t border-border/40 divide-y divide-border/20"
        >
          {group.items.map((item) => (
            <ProblemRow
              key={item.id}
              item={item}
              isToggling={toggling.has(item.id)}
              onToggle={onItemToggle}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── ProblemRow ───────────────────────────────────────────────────────────────

function ProblemRow({ item, isToggling, onToggle, searchQuery }) {
  // Highlight matching portion of title
  const highlightedTitle = useMemo(() => {
    if (!searchQuery) return null;
    const idx = item.title.toLowerCase().indexOf(searchQuery);
    if (idx === -1) return null;
    return {
      before: item.title.slice(0, idx),
      match: item.title.slice(idx, idx + searchQuery.length),
      after: item.title.slice(idx + searchQuery.length),
    };
  }, [item.title, searchQuery]);

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-5 py-3 hover:bg-muted/20 transition-colors group",
        item.isCompleted && "bg-primary/[0.02]"
      )}
    >
      {/* Checkbox */}
      <button
        id={`item-${item.id}`}
        aria-label={`Mark "${item.title}" as ${item.isCompleted ? "incomplete" : "complete"}`}
        onClick={() => onToggle(item.id)}
        disabled={isToggling}
        className="shrink-0 transition-transform active:scale-90 disabled:opacity-50"
      >
        {isToggling ? (
          <Loader2 className="size-5 animate-spin text-primary" />
        ) : item.isCompleted ? (
          <CheckCircle2 className="size-5 text-primary" />
        ) : (
          <Circle className="size-5 text-border group-hover:text-primary/50 transition-colors" />
        )}
      </button>

      {/* Title with optional highlight */}
      <span
        className={cn(
          "text-sm flex-1 min-w-0 leading-snug",
          item.isCompleted ? "line-through text-muted-foreground" : "text-foreground"
        )}
      >
        {highlightedTitle ? (
          <>
            {highlightedTitle.before}
            <mark className="bg-primary/20 text-primary rounded px-0.5 not-italic">
              {highlightedTitle.match}
            </mark>
            {highlightedTitle.after}
          </>
        ) : (
          item.title
        )}
      </span>

      {/* External link — shown on hover if available */}
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
          aria-label={`Open "${item.title}" on practice platform`}
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink className="size-3.5" />
        </a>
      )}
    </div>
  );
}
