"use client";

import { useConfig } from "@/lib/config-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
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
  User,
  Zap,
  CircleDollarSign,
} from "lucide-react";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

/**
 * PayPal Config Panel Component
 * Right side panel with configuration controls for PayPal checkout:
 * - User type (Guest/Registered)
 * - PayPal Intent (Review at Merchant / Pay Now)
 * - Capture configurations (same as card checkout)
 */

export function PayPalConfigPanel() {
  const {
    userType,
    setUserType,
    paypalIntent,
    setPayPalIntent,
    captureConfig,
    setCaptureConfig,
  } = useConfig();

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Panel Header */}
        <div className="flex items-center gap-2 pb-2">
          <Settings2 className="w-5 h-5 text-muted-foreground" />
          <h2 className="font-semibold">Configuration</h2>
        </div>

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
                <RadioGroupItem value="guest" id="paypal-user-guest" />
                <Label htmlFor="paypal-user-guest" className="text-sm font-normal">
                  Guest Checkout
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="registered" id="paypal-user-registered" />
                <Label htmlFor="paypal-user-registered" className="text-sm font-normal">
                  Registered User
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* PayPal Intent Configuration */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <CircleDollarSign className="w-4 h-4" />
              PayPal Intent
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <RadioGroup
              value={paypalIntent}
              onValueChange={(v) =>
                setPayPalIntent(v as "review_at_merchant" | "pay_now")
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="review_at_merchant" id="intent-review" />
                <Label htmlFor="intent-review" className="text-sm font-normal">
                  Review at Merchant
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pay_now" id="intent-pay-now" />
                <Label htmlFor="intent-pay-now" className="text-sm font-normal">
                  Pay Now
                </Label>
              </div>
            </RadioGroup>
            <p className="text-xs text-muted-foreground mt-2">
              {paypalIntent === "pay_now"
                ? "Payment captured immediately on PayPal approval"
                : "User returns to merchant site to review before payment"}
            </p>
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
              <Label htmlFor="paypal-auto-capture" className="text-sm">
                Auto-Capture
              </Label>
              <Switch
                id="paypal-auto-capture"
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
                <FieldLabel htmlFor="paypal-num-captures"># of Captures</FieldLabel>
                <Input
                  id="paypal-num-captures"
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
                <FieldLabel htmlFor="paypal-amount-capture">
                  Amount per Capture ($)
                </FieldLabel>
                <Input
                  id="paypal-amount-capture"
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

        {/* PayPal Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="px-4 py-3">
            <p className="text-xs text-blue-800">
              <strong>Note:</strong> PayPal sandbox mode is enabled. Transactions
              will not be processed through the live PayPal network.
            </p>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
