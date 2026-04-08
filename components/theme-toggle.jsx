"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle({ className, showText = false }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className={`rounded-xl px-3 opacity-50 ${className}`}>
        <div className="size-4 shrink-0" />
      </Button>
    );
  }

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size={showText ? "default" : "icon"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all font-medium h-10 ${
        showText ? "w-full justify-start gap-3 py-2.5 h-auto px-3" : "w-10 px-0"
      } ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="size-4 shrink-0 text-amber-500" />
          {showText && "Light Mode"}
        </>
      ) : (
        <>
          <Moon className="size-4 shrink-0 text-blue-500" />
          {showText && "Dark Mode"}
        </>
      )}
    </Button>
  );
}
