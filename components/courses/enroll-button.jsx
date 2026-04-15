"use client";

import { toast } from "sonner";
import { Sparkles } from "lucide-react";

/**
 * EnrollButton — Client island inside the Server Component course detail page.
 * Shows a "Coming Soon" toast on click.
 */
export function EnrollButton({ courseTitle }) {
  function handleEnroll() {
    toast("🚀 Coming Soon!", {
      description: `Enrollment for "${courseTitle}" is not yet open. Stay tuned — we're working on it!`,
      duration: 4000,
    });
  }

  return (
    <button
      id="enroll-btn"
      onClick={handleEnroll}
      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white gradient-primary shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
    >
      <Sparkles className="size-4" />
      Enroll Now
    </button>
  );
}
