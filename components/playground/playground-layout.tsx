"use client";

import { ReactNode } from "react";
import { LeftSidebar } from "./left-sidebar";
import { Header } from "./header";
import { cn } from "@/lib/utils";

/**
 * Playground Layout Component
 * Main layout structure with left sidebar, header, main content, and right panel
 */

interface PlaygroundLayoutProps {
  children: ReactNode;
  rightPanel: ReactNode;
}

export function PlaygroundLayout({
  children,
  rightPanel,
}: PlaygroundLayoutProps) {
  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Left Sidebar - Fixed */}
      <LeftSidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Content + Right Panel */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Content Area */}
          {children}

          {/* Right Panel - Fixed width */}
          <aside className="w-80 border-l border-border bg-background overflow-hidden">
            {rightPanel}
          </aside>
        </div>
      </div>
    </div>
  );
}
