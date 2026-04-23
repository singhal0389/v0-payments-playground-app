"use client";

import { useConfig } from "@/lib/config-context";
import { mockOrderSummary } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDollarSign, Shield } from "lucide-react";
import { toast } from "sonner";

/**
 * PayPal Checkout Component
 * Renders the PayPal payment button and handles checkout flow
 * Shows toast notification with current config on click
 */

export function PayPalCheckout() {
  const { paypalIntent, userType, captureConfig } = useConfig();

  // Handle PayPal button click - show toast with payload details
  const handlePayPalClick = () => {
    const payload = {
      paypal: {
        intent: paypalIntent,
        flow: paypalIntent === "pay_now" ? "instant_capture" : "review_order",
        returnUrl: "https://merchant.com/return",
        cancelUrl: "https://merchant.com/cancel",
      },
      configuration: {
        userType: userType,
        captureEnabled: captureConfig.captureEnabled,
        captureType: captureConfig.captureType,
        ...(captureConfig.captureType === "manual" && {
          lineItems: captureConfig.lineItems,
        }),
      },
      order: {
        id: mockOrderSummary.orderId,
        total: mockOrderSummary.total,
        currency: mockOrderSummary.currency,
        items: mockOrderSummary.items.length,
      },
    };

    toast.success("PayPal Checkout Initiated", {
      description: (
        <pre className="mt-2 w-full rounded-md bg-muted p-2 text-xs overflow-auto max-h-64">
          {JSON.stringify(payload, null, 2)}
        </pre>
      ),
      duration: 8000,
    });
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <CircleDollarSign className="w-4 h-4" />
          PayPal Checkout
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Pay securely with your PayPal account
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* PayPal Intent Info */}
        <div className="bg-muted/50 rounded-lg p-3 text-sm">
          <p className="font-medium mb-1">
            {paypalIntent === "pay_now" ? "Pay Now Mode" : "Review at Merchant"}
          </p>
          <p className="text-xs text-muted-foreground">
            {paypalIntent === "pay_now"
              ? "Payment will be captured immediately upon approval"
              : "You will review the order on our site before final payment"}
          </p>
        </div>

        {/* Security Notice */}
        <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          PayPal Buyer Protection included
        </p>
      </CardContent>
    </Card>
  );
}
