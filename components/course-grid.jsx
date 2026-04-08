import { Clock, Users, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dummyCourses = [
  {
    id: "c1",
    title: "Mastering Dynamic Programming",
    description: "Conquer the most feared interview topic with step-by-step visualizations and pattern recognition.",
    level: "Advanced",
    duration: "12 Hours",
    students: "1,204",
    color: "from-[#FF6B6B] to-[#FFE66D]",
  },
  {
    id: "c2",
    title: "Graph Algorithms Demystified",
    description: "From BFS/DFS to Dijkstra's and spanning trees. Everything you need for pathfinding and network problems.",
    level: "Intermediate",
    duration: "8 Hours",
    students: "853",
    color: "from-[#4facfe] to-[#00f2fe]",
  },
  {
    id: "c3",
    title: "Two Pointers & Sliding Window",
    description: "Learn the secrets to optimizing O(N^2) array and string problems down to O(N).",
    level: "Beginner",
    duration: "4 Hours",
    students: "3,420",
    color: "from-[#a18cd1] to-[#fbc2eb]",
  },
  {
    id: "c4",
    title: "System Design for Interviews",
    description: "Scale from 0 to 1 million users. Load balancers, databases, caching, and sharding fundamentals.",
    level: "Expert",
    duration: "15 Hours",
    students: "5,112",
    color: "from-[#84fab0] to-[#8fd3f4]",
  },
];

export function CourseGrid({ courses = dummyCourses }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
      {courses.map((course) => (
        <div
          key={course.id}
          className="glass-card rounded-3xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300 group flex flex-col"
        >

          <div
            className={`h-40 w-full relative overflow-hidden bg-gradient-to-br ${course.color} opacity-80 group-hover:opacity-100 transition-opacity`}
          >
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs font-semibold text-white/90">
                {course.level}
              </span>
            </div>
            <PlayCircle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-12 text-white/70 opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 duration-300" />
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {course.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-6 flex-1">
              {course.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <div className="flex items-center gap-4 text-xs text-muted-foreground/80 font-medium">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" /> {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-3.5" /> {course.students} enrolled
                </span>
              </div>
              <Button size="sm" className="gradient-primary text-white rounded-xl shadow-md transition-transform active:scale-95">
                Start
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
