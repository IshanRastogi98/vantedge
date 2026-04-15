"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  BookOpen,
  BarChart3,
  TrendingUp,
  LogOut,
  Sparkles,
  User,
  Compass,
  Menu,
  X,
  Map,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/chat", label: "AI Chat", icon: MessageSquare, isPrimary: true },
  { href: "/courses", label: "Explore Courses", icon: Compass, isPrimary: true },
  { href: "/roadmap", label: "Roadmap", icon: Map, isPrimary: true },
  { href: "/dsa", label: "DSA Problems", icon: BookOpen },
  { href: "/progress", label: "Progress", icon: BarChart3 },
  { href: "/analytics", label: "Analytics", icon: TrendingUp },
];

export default function AppLayout({ children }) {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex bg-background">

        <div className="w-64 border-r border-border/50 p-4 space-y-4 hidden md:block">
          <Skeleton className="h-8 w-32 rounded-lg" />
          <div className="space-y-2 mt-8">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-lg" />
            ))}
          </div>
        </div>

        <div className="flex-1 p-8 space-y-4">
          <Skeleton className="h-8 w-64 rounded-lg" />
          <Skeleton className="h-4 w-96 rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  async function handleSignOut() {
    await signOut();
    router.push("/login");
  }

  return (
    <div className="min-h-screen flex bg-background">

      <aside className="w-64 border-r border-border/50 h-screen flex-col hidden md:flex">

        <div className="p-6 border-b border-border/50">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            <span className="text-lg font-bold gradient-text">VantEdge</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">

          <div className="space-y-2 mb-6">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">Primary</p>
            {navItems.filter(i => i.isPrimary).map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                    ? "gradient-primary text-white shadow-lg shadow-primary/20 scale-[1.02]"
                    : "glass-card text-foreground hover:border-primary/50 hover:bg-muted/50"
                    }`}
                >
                  <Icon className={`size-4 ${isActive ? "text-white" : "text-primary"}`} />
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2 mt-4">Tools & Progress</p>
            {navItems.filter(i => !i.isPrimary).map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                >
                  <Icon className="size-4" />
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3 mb-3 px-3">
            <div className="size-8 rounded-full gradient-primary flex items-center justify-center">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt=""
                  className="size-8 rounded-full object-cover"
                />
              ) : (
                <User className="size-4 text-white" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user.displayName || "User"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>
          <ThemeToggle showText={true} />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive rounded-xl"
          >
            <LogOut className="size-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      <div className="md:hidden bg-white/95 backdrop-blur-xs fixed bottom-0 left-0 right-0 z-50 glass-strong border-t border-border/50 safe-area-bottom">
        <div className="flex items-center justify-around h-14 px-1">
          {navItems.filter(i => i.isPrimary).map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-0 ${isActive
                  ? "text-primary"
                  : "text-muted-foreground"
                  }`}
              >
                <div className={`p-1.5 rounded-lg ${isActive ? "gradient-primary text-white shadow-md" : ""}`}>
                  <Icon className="size-4" />
                </div>
                <span className="text-[10px] font-medium truncate">{label.split(' ')[0]}</span>
              </Link>
            );
          })}

          {navItems.filter(i => !i.isPrimary).map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-colors min-w-0 ${isActive
                  ? "text-primary"
                  : "text-muted-foreground"
                  }`}
              >
                <Icon className="size-4" />
                <span className="text-[10px] font-medium truncate">{label.split(' ')[0]}</span>
              </Link>
            );
          })}

          <button
            onClick={() => setMobileMenuOpen(v => !v)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-colors min-w-0 ${mobileMenuOpen ? "text-primary" : "text-muted-foreground"}`}
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <>
          <div className="md:hidden fixed inset-0 bg-white/95  z-40" onClick={() => setMobileMenuOpen(false)} />
          <div className="md:hidden fixed bottom-14 left-0 right-0 z-40 glass-strong border-t border-border/50 animate-fade-in">
            <div className="p-4 space-y-3">

              <div className="flex items-center gap-3 px-2">
                <div className="size-9 rounded-full gradient-primary flex items-center justify-center shrink-0">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="size-9 rounded-full object-cover" />
                  ) : (
                    <User className="size-4 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{user.displayName || "User"}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
              </div>

              <div className="border-t border-border/50" />

              <div className="flex items-center justify-between px-2">
                <ThemeToggle showText={true} />
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => { setMobileMenuOpen(false); handleSignOut(); }}
                className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive rounded-xl"
              >
                <LogOut className="size-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </>
      )}

      <main className="flex-1 h-screen overflow-y-auto md:pt-0 pb-16 md:pb-0">
        {children}
      </main>
    </div>
  );
}
