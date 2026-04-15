import Link from "next/link";
import { Clock, BookOpen, Layers, ArrowRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

/** Maps level string to a colour pair [bg, text] using existing CSS utilities */
function levelStyle(level) {
  switch (level) {
    case "Beginner":
      return "bg-easy/20 text-easy";
    case "Intermediate":
      return "bg-medium/20 text-medium";
    case "Advanced":
    case "Expert":
      return "bg-hard/20 text-hard";
    default:
      return "bg-primary/10 text-primary";
  }
}

/**
 * CourseCard
 *
 * Displays a single course in the listing grid.
 * Handles the "coming soon" variant separately.
 *
 * @param {{ course: import('@/lib/data/courses').Course }} props
 */
export function CourseCard({ course }) {
  if (course.isComingSoon) {
    return <ComingSoonCard course={course} />;
  }

  const lessonCount = course.curriculum.reduce(
    (acc, mod) => acc + mod.lessons.length,
    0
  );

  return (
    <Link href={`/courses/${course.id}`} className="group block h-full">
      <div className="glass-card h-full flex flex-col overflow-hidden rounded-3xl border border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">

        {/* Thumbnail */}
        <div
          className={`relative h-44 w-full overflow-hidden bg-gradient-to-br ${course.thumbnail}`}
        >
          <div className="absolute inset-0 bg-black/20" />

          {/* Category pill */}
          <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold bg-black/40 backdrop-blur-sm rounded-full text-white/90 border border-white/10">
            {course.category}
          </span>

          {/* Level badge */}
          <span
            className={`absolute bottom-4 left-4 px-2.5 py-0.5 text-[11px] font-bold rounded-full ${levelStyle(course.level)}`}
          >
            {course.level}
          </span>

          {/* Hover arrow */}
          <div className="absolute bottom-4 right-4 size-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            <ArrowRight className="size-4 text-white" />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors leading-snug">
            {course.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-5 flex-1 line-clamp-2">
            {course.subtitle}
          </p>

          {/* Meta row */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground/80 font-medium pt-4 border-t border-border/50">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 shrink-0" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="size-3.5 shrink-0" />
              {lessonCount} lessons
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="size-3.5 shrink-0" />
              {course.curriculum.length} modules
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function ComingSoonCard({ course }) {
  return (
    <div className="h-full flex flex-col overflow-hidden rounded-3xl border border-dashed border-border/70 bg-muted/30 backdrop-blur-sm">

      {/* Thumbnail */}
      <div
        className={`relative h-44 w-full overflow-hidden bg-gradient-to-br ${course.thumbnail} opacity-40`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Lock className="size-10 text-white/60" />
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <span className="inline-flex mb-3 px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-primary/10 text-primary w-fit">
          Coming Soon
        </span>
        <h3 className="text-lg font-bold text-foreground mb-1 leading-snug">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground flex-1 line-clamp-3">
          {course.subtitle}
        </p>
      </div>
    </div>
  );
}
