"use client";

import { PlaygroundLayout } from "@/components/playground/playground-layout";
import { MainContentWrapper } from "@/components/playground/main-content-wrapper";
import { OrderSummary } from "@/components/playground/order-summary";
import { ShippingInfo } from "@/components/playground/shipping-info";
import { CardPaymentForm } from "@/components/playground/card-payment-form";
import { CardConfigPanel } from "@/components/playground/card-config-panel";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import { useConfig } from "@/lib/config-context";
import { mockOrderSummary } from "@/lib/mock-data";
import { toast } from "sonner";

/**
 * Route 1: Card Checkout Page
 * Main UI: Order Summary with Submit button, Shipping Info, Card Payment Form
 * Right Panel: Vaulting, User Type, Capture Configs, Simulation buttons
 */

export default function CardCheckoutPage() {
  const {
    cardFormData,
    vaultingMode,
    userType,
    captureConfig,
    saveForFuture,
  } = useConfig();

  // Handle payment submission
  const handleSubmitPayment = () => {
    const payload = {
      card: {
        number: cardFormData.cardNumber.replace(/\s/g, ""),
        expiry: cardFormData.expiryDate,
        cvv: "***",
        name: cardFormData.cardholderName,
      },
      configuration: {
        vaulting: vaultingMode,
        userType: userType,
        saveForFuture: userType === "registered" ? saveForFuture : false,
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
      },
    };

    toast.success("Payment Submitted", {
      description: (
        <pre className="mt-2 w-full rounded-md bg-muted p-2 text-xs overflow-auto max-h-64">
          {JSON.stringify(payload, null, 2)}
        </pre>
      ),
      duration: 8000,
    });
  };

  return (
    <PlaygroundLayout rightPanel={<CardConfigPanel />}>
      <MainContentWrapper>
        {/* Two-column layout: Shipping & Payment on left, Order Summary on right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column - Shipping Info & Card Payment stacked */}
          <div className="lg:col-span-3 space-y-4">
            <ShippingInfo />
            <CardPaymentForm />
          </div>
          {/* Right Column - Order Summary with Submit Button */}
          <div className="lg:col-span-2">
            <OrderSummary
              actionButton={
                <Button
                  onClick={handleSubmitPayment}
                  className="w-full"
                  size="lg"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Submit Payment - ${mockOrderSummary.total.toFixed(2)}
                </Button>
              }
            />
          </div>
        </div>
      </MainContentWrapper>
    </PlaygroundLayout>
  );
}
