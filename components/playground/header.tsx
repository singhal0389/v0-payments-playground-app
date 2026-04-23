"use client";

import { useConfig } from "@/lib/config-context";
import { Monitor, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Header Component
 * Contains the global view mode toggle (Desktop/Mobile)
 */

export function Header() {
  const { viewMode, setViewMode } = useConfig();

  return (
    <header className="h-14 border-b border-border bg-background flex items-center justify-between px-4">
      {/* Page Title Area */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-foreground">
          Payment Testing Playground
        </span>
        <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-full">
          v1.0.0
        </span>
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground mr-2">Preview Mode:</span>
        <div className="flex items-center bg-muted rounded-lg p-1">
          <button
            onClick={() => setViewMode("desktop")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors",
              viewMode === "desktop"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            aria-label="Desktop view"
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            onClick={() => setViewMode("mobile")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors",
              viewMode === "mobile"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            aria-label="Mobile view"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>
      </div>
    </header>
  );
}
