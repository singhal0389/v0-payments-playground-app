"use client";

import { useConfig } from "@/lib/config-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Settings2,
  Vault,
  User,
  CreditCard,
  Zap,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

/**
 * Card Config Panel Component
 * Right side panel with all configuration controls for card checkout:
 * - Vaulting mode (Active/Passive)
 * - User type (Guest/Registered)
 * - Capture configurations
 * - Simulation buttons
 */

export function CardConfigPanel() {
  const {
    vaultingMode,
    setVaultingMode,
    userType,
    setUserType,
    captureConfig,
    setCaptureConfig,
    simulateVaultedCard,
    simulateExpiredCard,
    resetCardForm,
  } = useConfig();

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Panel Header */}
        <div className="flex items-center gap-2 pb-2">
          <Settings2 className="w-5 h-5 text-muted-foreground" />
          <h2 className="font-semibold">Configuration</h2>
        </div>

        {/* Vaulting Configuration */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <Vault className="w-4 h-4" />
              Vaulting
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <RadioGroup
              value={vaultingMode}
              onValueChange={(v) => setVaultingMode(v as "active" | "passive")}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="active" id="vault-active" />
                <Label htmlFor="vault-active" className="text-sm font-normal">
                  Active Vaulting
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="passive" id="vault-passive" />
                <Label htmlFor="vault-passive" className="text-sm font-normal">
                  Passive Vaulting
                </Label>
              </div>
            </RadioGroup>
            <p className="text-xs text-muted-foreground mt-2">
              {vaultingMode === "active"
                ? "Card will be saved to vault automatically"
                : "User must opt-in to save card"}
            </p>
          </CardContent>
        </Card>

        {/* User Type Configuration */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <User className="w-4 h-4" />
              User Type
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <RadioGroup
              value={userType}
              onValueChange={(v) => setUserType(v as "guest" | "registered")}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="guest" id="user-guest" />
                <Label htmlFor="user-guest" className="text-sm font-normal">
                  Guest Checkout
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="registered" id="user-registered" />
                <Label htmlFor="user-registered" className="text-sm font-normal">
                  Registered User
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Capture Configuration */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Capture Config
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-4">
            {/* Auto Capture Toggle */}
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-capture" className="text-sm">
                Auto-Capture
              </Label>
              <Switch
                id="auto-capture"
                checked={captureConfig.autoCapture}
                onCheckedChange={(checked) =>
                  setCaptureConfig({ autoCapture: checked })
                }
              />
            </div>

            <Separator />

            <FieldGroup>
              {/* Capture Type */}
              <Field>
                <FieldLabel>Capture Type</FieldLabel>
                <Select
                  value={captureConfig.captureType}
                  onValueChange={(v) =>
                    setCaptureConfig({ captureType: v as "sale" | "manual" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">Sale (Immediate)</SelectItem>
                    <SelectItem value="manual">Manual Capture</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              {/* Number of Captures */}
              <Field>
                <FieldLabel htmlFor="num-captures"># of Captures</FieldLabel>
                <Input
                  id="num-captures"
                  type="number"
                  min={1}
                  max={10}
                  value={captureConfig.numberOfCaptures}
                  onChange={(e) =>
                    setCaptureConfig({
                      numberOfCaptures: parseInt(e.target.value) || 1,
                    })
                  }
                />
              </Field>

              {/* Amount per Capture */}
              <Field>
                <FieldLabel htmlFor="amount-capture">
                  Amount per Capture ($)
                </FieldLabel>
                <Input
                  id="amount-capture"
                  type="number"
                  min={0}
                  step={0.01}
                  value={captureConfig.amountPerCapture}
                  onChange={(e) =>
                    setCaptureConfig({
                      amountPerCapture: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Simulation Buttons */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Card Simulation
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={simulateVaultedCard}
            >
              <Vault className="w-4 h-4 mr-2" />
              Simulate Vaulted Card
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start text-destructive hover:text-destructive"
              onClick={simulateExpiredCard}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Simulate Expired Card
            </Button>
            <Separator className="my-2" />
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={resetCardForm}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset Card Form
            </Button>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
