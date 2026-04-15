"use client";

import { useState } from "react";
import { ChevronDown, Video, FileText, Code2, HelpCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const LESSON_ICON = {
  video: Video,
  text: FileText,
  problem: Code2,
  quiz: HelpCircle,
};

const LESSON_LABEL = {
  video: "Video",
  text: "Reading",
  problem: "Problem",
  quiz: "Quiz",
};

/**
 * CurriculumAccordion
 *
 * Client component — handles accordion open/close state for curriculum modules.
 *
 * @param {{ curriculum: Array<{ moduleTitle: string, lessons: Array<{ title: string, type: string, duration?: string }> }> }} props
 */
export function CurriculumAccordion({ curriculum }) {
  const [openIndex, setOpenIndex] = useState(0); // first module open by default

  const totalLessons = curriculum.reduce((a, m) => a + m.lessons.length, 0);

  return (
    <div className="space-y-3">
      {/* Summary bar */}
      <p className="text-xs text-muted-foreground mb-4">
        {curriculum.length} modules · {totalLessons} lessons
      </p>

      {curriculum.map((mod, idx) => {
        const isOpen = openIndex === idx;
        const videoCount = mod.lessons.filter((l) => l.type === "video").length;

        return (
          <div
            key={idx}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden",
              isOpen
                ? "border-primary/30 bg-primary/5"
                : "border-border/50 bg-background/50 hover:border-border"
            )}
          >
            {/* Module header */}
            <button
              id={`module-btn-${idx}`}
              aria-expanded={isOpen}
              aria-controls={`module-panel-${idx}`}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={cn(
                    "shrink-0 size-7 rounded-xl flex items-center justify-center text-xs font-bold",
                    isOpen
                      ? "gradient-primary text-white"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {idx + 1}
                </span>
                <span className="font-semibold text-foreground text-sm leading-snug truncate">
                  {mod.moduleTitle}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-muted-foreground hidden sm:block">
                  {videoCount} video{videoCount !== 1 ? "s" : ""} · {mod.lessons.length} lessons
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 text-muted-foreground transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </div>
            </button>

            {/* Lesson list */}
            {isOpen && (
              <div
                id={`module-panel-${idx}`}
                role="region"
                aria-labelledby={`module-btn-${idx}`}
                className="border-t border-border/50 divide-y divide-border/30"
              >
                {mod.lessons.map((lesson, li) => {
                  const Icon = LESSON_ICON[lesson.type] ?? FileText;
                  return (
                    <div
                      key={li}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-primary/5 transition-colors"
                    >
                      {/* Lesson number */}
                      <span className="text-xs text-muted-foreground/60 w-5 shrink-0 text-right">
                        {li + 1}
                      </span>

                      {/* Icon */}
                      <span
                        className={cn(
                          "shrink-0 size-6 rounded-md flex items-center justify-center",
                          lesson.type === "quiz"
                            ? "bg-amber-500/15 text-amber-400"
                            : lesson.type === "problem"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : lesson.type === "text"
                            ? "bg-blue-500/15 text-blue-400"
                            : "bg-primary/15 text-primary"
                        )}
                      >
                        <Icon className="size-3.5" />
                      </span>

                      {/* Title */}
                      <span className="text-sm text-foreground flex-1 leading-snug">
                        {lesson.title}
                      </span>

                      {/* Duration */}
                      <div className="flex items-center gap-1 shrink-0">
                        {lesson.type === "video" && lesson.duration && (
                          <>
                            <Clock className="size-3 text-muted-foreground/60" />
                            <span className="text-xs text-muted-foreground/60">
                              {lesson.duration}
                            </span>
                          </>
                        )}
                        {lesson.type !== "video" && (
                          <span
                            className={cn(
                              "text-[10px] font-semibold px-2 py-0.5 rounded-full",
                              lesson.type === "quiz"
                                ? "bg-amber-500/15 text-amber-400"
                                : lesson.type === "problem"
                                ? "bg-emerald-500/15 text-emerald-400"
                                : "bg-blue-500/15 text-blue-400"
                            )}
                          >
                            {LESSON_LABEL[lesson.type] ?? lesson.type}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
