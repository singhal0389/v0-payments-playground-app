"use client";

import { useConfig } from "@/lib/config-context";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

/**
 * Main Content Wrapper Component
 * Handles the responsive view mode (Desktop/Mobile) toggle
 * When mobile mode is active, constrains width to simulate phone screen
 */

interface MainContentWrapperProps {
  children: ReactNode;
}

export function MainContentWrapper({ children }: MainContentWrapperProps) {
  const { viewMode } = useConfig();

  return (
    <div className="flex-1 flex items-start justify-center overflow-auto bg-muted/30 p-4 md:p-6">
      <div
        className={cn(
          "w-full transition-all duration-300",
          viewMode === "mobile" && [
            "max-w-[375px]", // iPhone width
            "border border-border",
            "rounded-[2rem]", // Device-like rounded corners
            "shadow-xl",
            "bg-background",
            "overflow-hidden",
            "min-h-[667px]", // iPhone height
          ]
        )}
      >
        {/* Mobile Device Frame Header (when in mobile mode) */}
        {viewMode === "mobile" && (
          <div className="h-8 bg-foreground/5 flex items-center justify-center">
            <div className="w-20 h-1 bg-foreground/20 rounded-full" />
          </div>
        )}

        {/* Content Area */}
        <div
          className={cn(
            "p-4 space-y-4",
            viewMode === "mobile" && "max-h-[620px] overflow-y-auto"
          )}
        >
          {children}
        </div>

        {/* Mobile Device Frame Footer (when in mobile mode) */}
        {viewMode === "mobile" && (
          <div className="h-6 bg-foreground/5 flex items-center justify-center">
            <div className="w-24 h-1 bg-foreground/20 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
}
