"use client";

import { useConfig } from "@/lib/config-context";
import { mockOrderSummary } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CircleDollarSign, ExternalLink, Shield } from "lucide-react";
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
        autoCapture: captureConfig.autoCapture,
        captureType: captureConfig.captureType,
        numberOfCaptures: captureConfig.numberOfCaptures,
        amountPerCapture: captureConfig.amountPerCapture,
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

        {/* PayPal Button */}
        <Button
          onClick={handlePayPalClick}
          className="w-full bg-[#0070BA] hover:bg-[#005EA6] text-white"
          size="lg"
        >
          <svg
            className="w-5 h-5 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.77.77 0 0 1 .76-.65h6.153c2.036 0 3.63.475 4.738 1.413 1.108.937 1.594 2.29 1.443 4.023-.155 1.805-.879 3.27-2.15 4.356-1.27 1.085-2.944 1.638-4.974 1.638H8.91a.641.641 0 0 0-.633.54l-.801 5.19a.641.641 0 0 1-.633.54l.233.567zM19.79 8.27c-.209 2.403-1.312 4.084-3.273 4.995-1.106.513-2.412.77-3.894.77H11.05l-1.14 7.308h3.048a.563.563 0 0 0 .556-.474l.023-.118.44-2.796.028-.155a.563.563 0 0 1 .556-.474h.35c2.268 0 4.043-.925 4.562-3.6.217-1.119.105-2.054-.471-2.712a2.262 2.262 0 0 0-.65-.528l-.562-.216z" />
          </svg>
          Pay with PayPal
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>

        {/* Alternative Payment */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        {/* Debit/Credit via PayPal */}
        <Button variant="outline" className="w-full" size="lg">
          <svg
            className="w-5 h-5 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.77.77 0 0 1 .76-.65h6.153c2.036 0 3.63.475 4.738 1.413 1.108.937 1.594 2.29 1.443 4.023-.155 1.805-.879 3.27-2.15 4.356-1.27 1.085-2.944 1.638-4.974 1.638H8.91a.641.641 0 0 0-.633.54l-.801 5.19a.641.641 0 0 1-.633.54l.233.567z" />
          </svg>
          Debit or Credit Card via PayPal
        </Button>

        {/* Security Notice */}
        <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          PayPal Buyer Protection included
        </p>
      </CardContent>
    </Card>
  );
}
