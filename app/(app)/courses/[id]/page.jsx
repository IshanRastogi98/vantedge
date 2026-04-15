import { notFound } from "next/navigation";
import { getCourseById } from "@/actions/courses/courseActions";
import { CurriculumAccordion } from "@/components/courses/curriculum-accordion";
import { FaqAccordion } from "@/components/courses/faq-accordion";
import {
  Clock,
  Layers,
  BookOpen,
  User2,
  CheckCircle2,
  Zap,
  HelpCircle,
  ArrowLeft,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EnrollButton } from "@/components/courses/enroll-button";

/**
 * Generate dynamic metadata per course
 */
export async function generateMetadata({ params }) {
  const { id } = await params;
  const course = await getCourseById(id);
  if (!course) return { title: "Course Not Found — VantEdge" };

  return {
    title: `${course.title} — VantEdge`,
    description: course.description,
  };
}

/** Level badge colour */
function levelBadgeClass(level) {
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
 * /courses/[id] — Course detail page (Server Component)
 *
 * Fetches a single course via getCourseById() server action.
 * Client-component children (accordion) handle interactive UI.
 */
export default async function CourseDetailPage({ params }) {
  const { id } = await params;
  const course = await getCourseById(id);

  if (!course || course.isComingSoon) {
    notFound();
  }

  const totalLessons = course.curriculum.reduce(
    (acc, mod) => acc + mod.lessons.length,
    0
  );

  return (
    <div className="flex flex-col min-h-full bg-background overflow-y-auto w-full">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden border-b border-border/50">
        {/* Gradient background blobs */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <div className={`absolute inset-0 bg-gradient-to-br ${course.thumbnail} blur-[80px] scale-110`} />
        </div>
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm z-0" />

        <div className="relative z-10 p-6 md:px-10 md:py-12 lg:px-16 max-w-5xl">

          {/* Back link */}
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="size-3.5 group-hover:-translate-x-0.5 transition-transform" />
            All Courses
          </Link>

          {/* Category + Level */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20">
              {course.category}
            </span>
            <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full ${levelBadgeClass(course.level)}`}>
              {course.level}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-3">
            {course.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-6">
            {course.subtitle}
          </p>

          {/* Meta pills */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1.5">
              <Clock className="size-4 text-primary" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="size-4 text-primary" />
              {course.curriculum.length} modules
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="size-4 text-primary" />
              {totalLessons} lessons
            </span>
            <span className="flex items-center gap-1.5">
              <User2 className="size-4 text-primary" />
              {course.instructor.name}
            </span>
          </div>

          {/* Enroll CTA */}
          <EnrollButton courseTitle={course.title} />
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-6 md:px-10 lg:px-16 py-10 space-y-12">

        {/* ── Description ── */}
        <section aria-labelledby="desc-heading">
          <p className="text-muted-foreground leading-relaxed text-base">
            {course.description}
          </p>
        </section>

        {/* ── Instructor ── */}
        <section
          aria-labelledby="instructor-heading"
          className="glass-card p-6 flex items-center gap-4"
        >
          <div className="size-14 rounded-2xl gradient-primary flex items-center justify-center shrink-0">
            <GraduationCap className="size-7 text-white" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">
              Your Instructor
            </p>
            <p className="text-base font-bold text-foreground">{course.instructor.name}</p>
            {course.instructor.experience && (
              <p className="text-sm text-muted-foreground">{course.instructor.experience}</p>
            )}
          </div>
        </section>

        {/* ── Highlights ── */}
        {course.highlights.length > 0 && (
          <section aria-labelledby="highlights-heading">
            <h2
              id="highlights-heading"
              className="text-xl font-bold text-foreground mb-5 flex items-center gap-2"
            >
              <CheckCircle2 className="size-5 text-primary" />
              What You&apos;ll Learn
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {course.highlights.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10"
                >
                  <CheckCircle2 className="size-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground leading-snug">{point}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Features ── */}
        {course.features.length > 0 && (
          <section aria-labelledby="features-heading">
            <h2
              id="features-heading"
              className="text-xl font-bold text-foreground mb-5 flex items-center gap-2"
            >
              <Zap className="size-5 text-primary" />
              Course Features
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {course.features.map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl glass-card border border-border/50"
                >
                  <Zap className="size-4 text-accent mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Curriculum (client accordion) ── */}
        {course.curriculum.length > 0 && (
          <section aria-labelledby="curriculum-heading">
            <h2
              id="curriculum-heading"
              className="text-xl font-bold text-foreground mb-5 flex items-center gap-2"
            >
              <Layers className="size-5 text-primary" />
              Course Curriculum
            </h2>
            <CurriculumAccordion curriculum={course.curriculum} />
          </section>
        )}

        {/* ── FAQs (client accordion) ── */}
        {course.faqs.length > 0 && (
          <section aria-labelledby="faq-heading" className="pb-8">
            <h2
              id="faq-heading"
              className="text-xl font-bold text-foreground mb-5 flex items-center gap-2"
            >
              <HelpCircle className="size-5 text-primary" />
              Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={course.faqs} />
          </section>
        )}

      </div>
    </div>
  );
}
