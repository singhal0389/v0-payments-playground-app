"use client";

import { useConfig, CaptureLineItem } from "@/lib/config-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Settings2,
  User,
  Zap,
  CircleDollarSign,
  Plus,
  Trash2,
} from "lucide-react";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

/**
 * PayPal Config Panel Component
 * Right side panel with configuration controls for PayPal checkout:
 * - User type (Guest/Registered)
 * - PayPal Intent (Review at Merchant / Pay Now)
 * - Capture configurations with line items for manual capture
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

  // Add a new capture line item
  const addLineItem = () => {
    const newItem: CaptureLineItem = {
      id: crypto.randomUUID(),
      reference: "",
      amount: 0,
    };
    setCaptureConfig({
      lineItems: [...captureConfig.lineItems, newItem],
    });
  };

  // Update a line item
  const updateLineItem = (id: string, updates: Partial<CaptureLineItem>) => {
    setCaptureConfig({
      lineItems: captureConfig.lineItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    });
  };

  // Remove a line item
  const removeLineItem = (id: string) => {
    setCaptureConfig({
      lineItems: captureConfig.lineItems.filter((item) => item.id !== id),
    });
  };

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
            {/* Capture Toggle */}
            <div className="flex items-center justify-between">
              <Label htmlFor="paypal-capture-enabled" className="text-sm">
                Capture
              </Label>
              <Switch
                id="paypal-capture-enabled"
                checked={captureConfig.captureEnabled}
                onCheckedChange={(checked) =>
                  setCaptureConfig({ captureEnabled: checked })
                }
              />
            </div>

            {/* Show capture type options when capture is enabled */}
            {captureConfig.captureEnabled && (
              <>
                <Separator />

                {/* Capture Type Toggle */}
                <div className="space-y-2">
                  <Label className="text-sm">Capture Mode</Label>
                  <div className="flex rounded-lg border p-1 bg-muted/30">
                    <button
                      type="button"
                      onClick={() => setCaptureConfig({ captureType: "sale" })}
                      className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        captureConfig.captureType === "sale"
                          ? "bg-background shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Sale
                    </button>
                    <button
                      type="button"
                      onClick={() => setCaptureConfig({ captureType: "manual" })}
                      className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        captureConfig.captureType === "manual"
                          ? "bg-background shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Manual Capture
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {captureConfig.captureType === "sale"
                      ? "Payment is captured immediately upon authorization"
                      : "Payment is authorized now, captured later"}
                  </p>
                </div>

                {/* Manual Capture Line Items */}
                {captureConfig.captureType === "manual" && (
                  <>
                    <Separator />
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Capture Line Items</Label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={addLineItem}
                          className="h-7 text-xs"
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add Item
                        </Button>
                      </div>

                      {captureConfig.lineItems.length === 0 ? (
                        <p className="text-xs text-muted-foreground italic">
                          No capture line items defined. Click &quot;Add Item&quot; to add
                          one.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {captureConfig.lineItems.map((item, index) => (
                            <div
                              key={item.id}
                              className="flex items-start gap-2 p-2 bg-muted/30 rounded-md"
                            >
                              <div className="flex-1 space-y-2">
                                <Field>
                                  <FieldLabel className="text-xs">
                                    Reference #{index + 1}
                                  </FieldLabel>
                                  <Input
                                    placeholder="e.g., SHIP-001"
                                    value={item.reference}
                                    onChange={(e) =>
                                      updateLineItem(item.id, {
                                        reference: e.target.value,
                                      })
                                    }
                                    className="h-8 text-sm"
                                  />
                                </Field>
                                <Field>
                                  <FieldLabel className="text-xs">
                                    Amount ($)
                                  </FieldLabel>
                                  <Input
                                    type="number"
                                    min={0}
                                    step={0.01}
                                    placeholder="0.00"
                                    value={item.amount || ""}
                                    onChange={(e) =>
                                      updateLineItem(item.id, {
                                        amount: parseFloat(e.target.value) || 0,
                                      })
                                    }
                                    className="h-8 text-sm"
                                  />
                                </Field>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                onClick={() => removeLineItem(item.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </>
            )}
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
