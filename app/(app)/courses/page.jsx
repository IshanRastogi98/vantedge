import { getCourses } from "@/actions/courses/courseActions";
import { CourseCard } from "@/components/courses/course-card";
import { Compass, Sparkles, BookOpen, Layers } from "lucide-react";

export const metadata = {
  title: "Explore Courses — VantEdge",
  description:
    "Browse all VantEdge CS courses — Operating Systems, DBMS, Computer Networks, System Design, and more. Structured curricula powered by expert instructors.",
};

/**
 * /courses — Course listing page (Server Component)
 *
 * Auth is enforced by the (app) layout — this page is only reachable when authenticated.
 * Fetches all courses via Server Action (never imports the data layer directly).
 */
export default async function CoursesPage() {
  const courses = await getCourses();

  const mainCourses = courses.filter((c) => !c.isComingSoon);
  const comingSoon = courses.filter((c) => c.isComingSoon);

  const totalLessons = mainCourses.reduce(
    (acc, c) => acc + c.curriculum.reduce((a, m) => a + m.lessons.length, 0),
    0
  );

  return (
    <div className="flex flex-col min-h-full bg-background overflow-y-auto w-full">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 -left-1/4 w-1/2 h-full bg-primary blur-[120px] rounded-full" />
          <div className="absolute bottom-0 -right-1/4 w-1/2 h-full bg-accent blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 p-6 md:p-12 lg:p-16 flex flex-col items-center text-center">
          <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-2xl mb-6">
            <Compass className="size-8 text-primary" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Explore <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">
            Structured, expert-crafted CS fundamentals. Every course is thoughtfully designed
            for interviews, GATE, and long-term mastery.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <BookOpen className="size-4 text-primary" />
              <span>
                <strong className="text-foreground">{mainCourses.length}</strong> courses
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Layers className="size-4 text-primary" />
              <span>
                <strong className="text-foreground">{totalLessons}+</strong> lessons
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="size-4 text-primary" />
              <span>
                <strong className="text-foreground">Expert</strong> instructors
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Course Grid ── */}
      <div className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">

        {/* Section header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            All Courses
          </h2>
          <span className="text-sm text-muted-foreground">
            {mainCourses.length} available
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {mainCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
          {comingSoon.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </div>
  );
}
