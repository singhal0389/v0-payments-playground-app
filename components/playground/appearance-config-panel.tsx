"use client";

import { useConfig } from "@/lib/config-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Settings2,
  Palette,
  Square,
  Type,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

/**
 * Appearance Config Panel Component
 * Right side panel with Drop-in UI customizer controls:
 * - Primary color picker (hex input)
 * - Border radius slider (0-24px)
 * - Font family select
 */

// Preset color options for quick selection
const presetColors = [
  { name: "Blue", value: "#0066FF" },
  { name: "Green", value: "#10B981" },
  { name: "Purple", value: "#8B5CF6" },
  { name: "Red", value: "#EF4444" },
  { name: "Orange", value: "#F97316" },
  { name: "Teal", value: "#14B8A6" },
];

// Font family options
const fontOptions = [
  { name: "Inter", value: "Inter" },
  { name: "Roboto Mono", value: "Roboto Mono" },
  { name: "Georgia", value: "Georgia" },
  { name: "System UI", value: "system-ui" },
];

export function AppearanceConfigPanel() {
  const { appearance, setAppearance } = useConfig();

  // Reset to defaults
  const resetAppearance = () => {
    setAppearance({
      primaryColor: "#0066FF",
      borderRadius: 8,
      fontFamily: "Inter",
    });
  };

  // Validate hex color
  const isValidHex = (hex: string) => {
    return /^#([0-9A-Fa-f]{6})$/.test(hex);
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Panel Header */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-muted-foreground" />
            <h2 className="font-semibold">Drop-in UI Customizer</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetAppearance}
            className="h-8 text-xs"
          >
            <RefreshCw className="w-3 h-3 mr-1" />
            Reset
          </Button>
        </div>

        {/* Primary Color */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Primary Color
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-3">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="primary-color">Hex Value</FieldLabel>
                <div className="flex gap-2">
                  <div
                    className="w-10 h-10 rounded-lg border border-border shrink-0"
                    style={{ backgroundColor: appearance.primaryColor }}
                  />
                  <Input
                    id="primary-color"
                    value={appearance.primaryColor}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Always update the input, but only apply valid colors
                      if (value.startsWith("#")) {
                        setAppearance({ primaryColor: value });
                      }
                    }}
                    placeholder="#0066FF"
                    className={
                      !isValidHex(appearance.primaryColor)
                        ? "border-destructive"
                        : ""
                    }
                  />
                </div>
              </Field>
            </FieldGroup>

            {/* Color Presets */}
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">
                Quick Select
              </Label>
              <div className="flex flex-wrap gap-2">
                {presetColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setAppearance({ primaryColor: color.value })}
                    className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                      appearance.primaryColor === color.value
                        ? "border-foreground ring-2 ring-ring ring-offset-2"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                    aria-label={`Select ${color.name} color`}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Border Radius */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <Square className="w-4 h-4" />
              Border Radius
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Radius</span>
              <span className="text-sm font-medium">
                {appearance.borderRadius}px
              </span>
            </div>
            <Slider
              value={[appearance.borderRadius]}
              onValueChange={([value]) =>
                setAppearance({ borderRadius: value })
              }
              min={0}
              max={24}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0px (Sharp)</span>
              <span>24px (Round)</span>
            </div>

            {/* Preview */}
            <div className="flex gap-2 pt-2">
              <div
                className="flex-1 h-10 bg-muted border border-border"
                style={{ borderRadius: `${appearance.borderRadius}px` }}
              />
              <div
                className="w-10 h-10"
                style={{
                  backgroundColor: appearance.primaryColor,
                  borderRadius: `${appearance.borderRadius}px`,
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Font Family */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <Type className="w-4 h-4" />
              Font Family
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-3">
            <Select
              value={appearance.fontFamily}
              onValueChange={(value) => setAppearance({ fontFamily: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fontOptions.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    <span style={{ fontFamily: font.value }}>{font.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Font Preview */}
            <div
              className="p-3 bg-muted rounded-lg text-sm"
              style={{ fontFamily: appearance.fontFamily }}
            >
              <p className="font-medium">The quick brown fox</p>
              <p className="text-muted-foreground">
                jumps over the lazy dog. 0123456789
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Live Preview Summary */}
        <Card className="bg-muted/50">
          <CardContent className="px-4 py-3">
            <p className="text-xs font-medium mb-2">Current Configuration</p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>
                <span className="font-mono">primaryColor:</span>{" "}
                {appearance.primaryColor}
              </p>
              <p>
                <span className="font-mono">borderRadius:</span>{" "}
                {appearance.borderRadius}px
              </p>
              <p>
                <span className="font-mono">fontFamily:</span>{" "}
                {appearance.fontFamily}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
