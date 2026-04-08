"use client";

import { Compass, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseGrid } from "@/components/course-grid";

export default function CoursesPage() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto w-full">

      <div className="relative overflow-hidden border-b border-border/50">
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

      <div className="flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            Featured Tracks
          </h2>
          <Button variant="ghost" className="hidden sm:flex text-primary hover:text-primary/80">
            View All <ArrowRight className="size-4 ml-2" />
          </Button>
        </div>

        <CourseGrid />
      </div>
    </div>
  );
}
