"use client";

import { useEffect, useRef, useState, Fragment } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import {
  Sparkles,
  MessageSquare,
  BookOpen,
  BarChart3,
  ArrowRight,
  Loader2,
  Compass,
  TrendingUp,
  Brain,
  Search,
  Target,
  Zap,
  Users,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Bot,
  LineChart,
  GraduationCap,
  Shield,
  Layers,
  StickyNote,
  ClipboardCheck,
  LogOut,
  Menu,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

function AnimatedCounter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          let start = 0;
          const increment = target / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function LandingPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const coreFeatures = [
    {
      icon: Bot,
      title: "AI Chat System",
      desc: "Two modes — Study & Motivation. Concept explanation, doubt solving, code help, and morale boosts.",
      color: "from-blue-500 to-indigo-600",
      tag: "Central Engine",
    },
    {
      icon: Compass,
      title: "Explore Courses",
      desc: "Curated modules on DP, Graphs, System Design & more. Structured roadmaps, not random videos.",
      color: "from-violet-500 to-purple-600",
      tag: "Guided Learning",
    },
    {
      icon: BookOpen,
      title: "DSA Practice",
      desc: "Topic-wise LeetCode integration with difficulty filtering, pagination, and real-time progress sync.",
      color: "from-emerald-500 to-teal-600",
      tag: "Structured Practice",
    },
    {
      icon: LineChart,
      title: "Progress Tracking",
      desc: "Problems solved, difficulty split, topic-wise completion. What gets tracked gets improved.",
      color: "from-amber-500 to-orange-600",
      tag: "Visual Growth",
    },
    {
      icon: TrendingUp,
      title: "Analytics & Streaks",
      desc: "Daily activity tracking, streak system, and last-active insights that create a powerful habit loop.",
      color: "from-pink-500 to-rose-600",
      tag: "Consistency Driver",
    },
    {
      icon: Search,
      title: "Smart Search",
      desc: "Instantly search across problems, topics, and your solved history. Zero friction access.",
      color: "from-cyan-500 to-blue-600",
      tag: "Quick Access",
    },
  ];

  const painPoints = [
    { icon: XCircle, text: "Scattered resources (YouTube, blogs, PDFs)" },
    { icon: XCircle, text: "No structured roadmap or learning path" },
    { icon: XCircle, text: "No consistent progress tracking system" },
    { icon: XCircle, text: "Loss of motivation & inconsistency" },
    { icon: XCircle, text: "No personalized guidance or mentorship" },
  ];

  const solutions = [
    { icon: CheckCircle2, text: "AI mentor that adapts to your level" },
    { icon: CheckCircle2, text: "Structured roadmaps, not random videos" },
    { icon: CheckCircle2, text: "Real-time progress & streak tracking" },
    { icon: CheckCircle2, text: "Motivation mode for tough days" },
    { icon: CheckCircle2, text: "Everything in one unified platform" },
  ];

  const competitors = [
    { name: "LeetCode", does: "Practice only", missing: "No learning, no AI guidance" },
    { name: "YouTube", does: "Learning only", missing: "No tracking, no structure" },
    { name: "Notion", does: "Note-taking only", missing: "No practice, no AI" },
  ];

  const futureFeatures = [
    { icon: StickyNote, title: "AI Notes & Summarization", desc: "YouTube summarization, AI-generated short notes — \"life savior\" notes." },
    { icon: Users, title: "Parent Support System", desc: "Track student progress, performance analytics, AI recommendations." },
    { icon: ClipboardCheck, title: "Exam System", desc: "Sample paper generation, prediction system, topic-based test creation." },
    { icon: GraduationCap, title: "1-on-1 Doubt Solving", desc: "Connect with tutors, premium AI features, personalized mentoring." },
  ];

  const stats = [
    { value: 3893, suffix: "+", label: "LeetCode Problems" },
    { value: 50, suffix: "+", label: "DSA Topics" },
    { value: 2, suffix: "", label: "AI Chat Modes" },
    { value: 100, suffix: "%", label: "Free to Start" },
  ];

  const archLayers = [
    { label: "Next.js App (UI)", icon: Layers },
    { label: "Server Actions", icon: Shield },
    { label: "Services Layer", icon: Zap },
    { label: "Firebase + AI + LeetCode API", icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">

      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full gradient-primary opacity-[0.04] blur-[140px]" />
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-accent opacity-[0.03] blur-[120px]" />
        <div className="absolute top-3/4 -left-40 w-[500px] h-[500px] rounded-full gradient-primary opacity-[0.025] blur-[100px]" />
      </div>

      <header className="fixed top-0 backdrop-blur-md left-0 w-full z-50 glass-strong border-b border-border/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-12 h-14 md:h-16">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Sparkles className="size-4 md:size-5 text-primary" />
            <span className="text-base md:text-lg font-bold gradient-text">VantEdge</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <Link href="/explore" className="hover:text-foreground transition-colors font-medium text-primary">Explore Courses</Link>
            <a href="#problem" className="hover:text-foreground transition-colors">Problem</a>
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">Architecture</a>
            <a href="#comparison" className="hover:text-foreground transition-colors">Why Us</a>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            {loading ? (
              <div className="gradient-primary text-white px-6 md:px-9 py-1 rounded-xl text-sm">
                <Loader2 className="size-5 animate-spin" />
              </div>
            ) : user ? (
              <>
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
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="rounded-xl text-xs md:text-sm hidden sm:inline-flex">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" className="gradient-primary text-white rounded-xl text-xs md:text-sm hover:opacity-90 transition-opacity h-8 md:h-9 px-3 md:px-4">
                    Get Started
                  </Button>
                </Link>
              </>
            )}

            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              className="md:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <XCircle className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-border/50 glass-strong animate-fade-in">
            <nav className="flex flex-col p-4 gap-1">
              <Link href="/explore" onClick={() => setMobileNavOpen(false)} className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-primary bg-primary/5">
                <Compass className="size-4" /> Explore Courses
              </Link>
              {[
                { href: "#problem", label: "Problem" },
                { href: "#features", label: "Features" },
                { href: "#how-it-works", label: "Architecture" },
                { href: "#comparison", label: "Why Us" },
              ].map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMobileNavOpen(false)} className="px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                  {item.label}
                </a>
              ))}
              {!user && (
                <Link href="/login" onClick={() => setMobileNavOpen(false)} className="px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors sm:hidden">
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      <section className="relative z-10 flex flex-col items-center justify-center px-6 text-center pt-20 pb-24 md:pt-32 md:pb-32">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-muted-foreground mb-8 animate-fade-in">
          <Sparkles className="size-3.5 text-primary" />
          AI-Powered Learning & Practice Platform
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl leading-[1.1]">
          From Chaos to{" "}
          <span className="gradient-text">Clarity</span>
          <br />
          <span className="text-muted-foreground/70 text-4xl md:text-5xl font-semibold">
            Clarity → Consistency → Mastery
          </span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Stop switching between YouTube, LeetCode, and Notion.
          <br className="hidden md:block" />
          One platform. AI mentor + structured roadmap + progress tracker.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
          <Link href="/signup">
            <Button className="h-12 px-8 gradient-primary text-white rounded-xl text-base font-medium hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/20">
              Start Learning — It's Free
              <ArrowRight className="size-5 ml-2" />
            </Button>
          </Link>
          <Link href="/explore">
            <Button
              variant="outline"
              className="h-12 px-8 rounded-xl text-base border-primary/30 text-primary hover:bg-primary/10"
            >
              <Compass className="size-4 mr-2" />
              Explore Courses
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 mt-20 max-w-3xl w-full">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="problem" className="relative z-10 py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-destructive uppercase tracking-wider mb-3">The Problem</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Learning today is <span className="text-destructive">broken</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              YouTube + Google + Guesswork = confusion, inconsistency, burnout.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

            <div className="glass-card p-8">
              <h3 className="text-lg font-bold text-destructive mb-6 flex items-center gap-2">
                <XCircle className="size-5" /> Today's Reality
              </h3>
              <ul className="space-y-4">
                {painPoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <p.icon className="size-4 text-destructive shrink-0 mt-0.5" />
                    {p.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-8 border-primary/20">
              <h3 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                <CheckCircle2 className="size-5" /> With VantEdge
              </h3>
              <ul className="space-y-4">
                {solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                    <s.icon className="size-4 text-primary shrink-0 mt-0.5" />
                    {s.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative z-10 py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Core Features</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Everything you need. <span className="gradient-text">All in one.</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Six powerful modules designed to transform your algorithmic thinking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((f) => (
              <div
                key={f.title}
                className="glass-card p-7 group hover:border-primary/30 transition-all duration-300"
              >
                <div className={`size-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <f.icon className="size-6 text-white" />
                </div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-primary/70 mb-2">{f.tag}</span>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="comparison" className="relative z-10 py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Why VantEdge?</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Existing tools are <span className="gradient-text">fragmented</span>
            </h2>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="grid grid-cols-4 gap-px bg-border/20">

              <div className="p-4 md:p-6 bg-background font-bold text-sm text-muted-foreground">Platform</div>
              <div className="p-4 md:p-6 bg-background font-bold text-sm text-muted-foreground">What it does</div>
              <div className="p-4 md:p-6 bg-background font-bold text-sm text-muted-foreground">What's missing</div>
              <div className="p-4 md:p-6 bg-background font-bold text-sm text-muted-foreground text-center">VantEdge</div>

              {competitors.map((c) => (
                <Fragment key={c.name}>
                  <div className="p-4 md:p-6 bg-card/50 text-sm font-semibold text-foreground">{c.name}</div>
                  <div className="p-4 md:p-6 bg-card/50 text-sm text-muted-foreground">{c.does}</div>
                  <div className="p-4 md:p-6 bg-card/50 text-sm text-destructive/80">{c.missing}</div>
                  <div className="p-4 md:p-6 bg-card/50 flex items-center justify-center">
                    <CheckCircle2 className="size-5 text-primary" />
                  </div>
                </Fragment>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Learning + Practice + Tracking + AI → <span className="font-bold text-primary">All in One</span>
          </p>
        </div>
      </section>

      <section id="how-it-works" className="relative z-10 py-20 md:py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Architecture</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              How it <span className="gradient-text">works</span>
            </h2>
          </div>

          <div className="flex flex-col items-center gap-3">

            <div className="glass-card px-8 py-4 flex items-center gap-3 border-primary/30">
              <div className="size-10 rounded-full gradient-primary flex items-center justify-center">
                <Users className="size-5 text-white" />
              </div>
              <span className="text-sm font-bold text-foreground">You (The User)</span>
            </div>

            {archLayers.map((layer, i) => (
              <div key={layer.label} className="flex flex-col items-center">

                <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-primary/10" />
                <ChevronRight className="size-4 text-primary rotate-90 -my-1" />

                <div className={`glass-card px-8 py-4 flex items-center gap-3 w-full max-w-md ${i === archLayers.length - 1 ? "border-primary/30 gradient-primary-soft" : ""}`}>
                  <div className={`size-10 rounded-xl ${i === archLayers.length - 1 ? "gradient-primary" : "bg-muted"} flex items-center justify-center`}>
                    <layer.icon className={`size-5 ${i === archLayers.length - 1 ? "text-white" : "text-primary"}`} />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{layer.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Roadmap</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              What's <span className="gradient-text">coming next</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              We're building the future of learning. These features are on our roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {futureFeatures.map((f) => (
              <div key={f.title} className="glass-card p-6 relative overflow-hidden group">
                <div className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 bg-muted/50 px-2 py-0.5 rounded-full">
                  Coming Soon
                </div>
                <div className="size-10 rounded-xl gradient-primary-soft flex items-center justify-center mb-4">
                  <f.icon className="size-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Who is it for?</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-12">
            Built for <span className="gradient-text">every learner</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Target, title: "SE Students", desc: "DSA-focused interview preparation", primary: true },
              { icon: GraduationCap, title: "JEE / NEET", desc: "Structured exam prep & tracking", primary: false },
              { icon: BookOpen, title: "School Students", desc: "Subject-wise guided learning", primary: false },
              { icon: Brain, title: "General Learners", desc: "Self-paced AI-powered education", primary: false },
            ].map((u) => (
              <div key={u.title} className={`glass-card p-6 text-center ${u.primary ? "border-primary/30 gradient-primary-soft" : ""}`}>
                <div className={`size-12 rounded-2xl mx-auto mb-4 flex items-center justify-center ${u.primary ? "gradient-primary" : "bg-muted"}`}>
                  <u.icon className={`size-6 ${u.primary ? "text-white" : "text-primary"}`} />
                </div>
                <h3 className="font-bold text-foreground mb-1">{u.title}</h3>
                <p className="text-xs text-muted-foreground">{u.desc}</p>
                {u.primary && <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-widest text-primary">Primary Focus</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-card p-12 md:p-16 border-primary/20 relative overflow-hidden">

            <div className="absolute inset-0 gradient-primary opacity-[0.06] blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                Stop switching tools.
                <br />
                <span className="gradient-text">Everything is here.</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                From chaos to structured growth. Start your journey with an AI mentor that adapts to you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button className="h-12 px-8 gradient-primary text-white rounded-xl text-base font-medium hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/20">
                    Get Started Free
                    <ArrowRight className="size-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" className="h-12 px-8 rounded-xl text-base">
                    I have an account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}