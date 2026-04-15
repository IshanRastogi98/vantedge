"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Compass, ArrowRight, ArrowLeft, Loader2, LogOut, Menu, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCourses } from "@/actions/courses/courseActions";
import { CourseCard } from "@/components/courses/course-card";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/lib/auth-context";

export default function PublicCoursesPage() {
  const { user, loading, signOut } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses().then(setCourses);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">

      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full gradient-primary opacity-[0.04] blur-[140px]" />
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-accent opacity-[0.03] blur-[120px]" />
      </div>

      <header className="bg-background backdrop-blur-sm z-20 glass-strong sticky top-0 border-b border-b-zinc-200!">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-12 h-14 md:h-16">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Sparkles className="size-4 md:size-5 text-primary" />
            <span className="text-base md:text-lg font-bold gradient-text">VantEdge</span>
          </Link>

          <div className="flex items-center gap-2 md:gap-3">
            {loading ? (
              <div className="gradient-primary text-white px-6 md:px-9 py-1 rounded-xl text-sm">
                <Loader2 className="size-5 animate-spin" />
              </div>
            ) : user ? (
              <>
                <Link href="/">
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex rounded-xl text-xs md:text-sm gap-1.5 focus:outline-none">
                    <ArrowLeft className="size-3.5" />
                    Home
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button size="sm" className="gradient-primary text-white rounded-xl text-xs md:text-sm hover:opacity-90 transition-opacity h-8 md:h-9 px-3 md:px-4">
                    Dashboard
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={async () => { await signOut(); }}
                  className="text-muted-foreground hover:text-destructive rounded-xl size-8 md:size-9"
                >
                  <LogOut className="size-4" />
                </Button>
              </>
            ) : (
              <>
                <Link href="/">
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex rounded-xl text-xs md:text-sm gap-1.5 focus:outline-none">
                    <ArrowLeft className="size-3.5" />
                    Home
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex rounded-xl text-xs md:text-sm focus:outline-none">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" className="gradient-primary text-white rounded-xl text-xs md:text-sm hover:opacity-90 transition-opacity h-8 md:h-9 px-3 md:px-4 focus:outline-none">
                    Get Started
                  </Button>
                </Link>
              </>
            )}

            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              className="sm:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <XCircle className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="sm:hidden border-t border-border/50 glass-strong animate-fade-in">
            <nav className="flex flex-col p-4 gap-1">
              <Link href="/" onClick={() => setMobileNavOpen(false)} className="px-3 py-2.5 flex items-center gap-2 rounded-xl text-sm text-foreground hover:bg-muted/50 transition-colors">
                <ArrowLeft className="size-4" /> Home
              </Link>
              {!user && (
                <Link href="/login" onClick={() => setMobileNavOpen(false)} className="px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      <div className="relative z-10 overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 z-0 opacity-10">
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
          <p className="text-lg text-muted-foreground max-w-2xl">
            Curated, high-intensity modules designed to transform your algorithmic thinking. Hand-crafted by experts, powered by deep visualizations.
          </p>
        </div>
      </div>

      <div className="relative z-10 flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            Featured Tracks
          </h2>
        </div>
        {courses.length === 0 ? (
          <div className="flex justify-center py-20">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.filter((c) => !c.isComingSoon).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
            {courses.filter((c) => c.isComingSoon).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}

        {!user && !loading && (
          <div className="text-center mt-16 pb-8">
            <p className="text-muted-foreground mb-4">Sign up to track your progress and unlock AI-powered learning.</p>
            <Link href="/signup">
              <Button className="h-12 px-8 gradient-primary text-white rounded-xl text-base font-medium hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/20 focus:outline-none">
                Get Started Free
                <ArrowRight className="size-5 ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
