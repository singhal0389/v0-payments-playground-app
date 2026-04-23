"use client";

import { PlaygroundLayout } from "@/components/playground/playground-layout";
import { MainContentWrapper } from "@/components/playground/main-content-wrapper";
import { OrderSummary } from "@/components/playground/order-summary";
import { ShippingInfo } from "@/components/playground/shipping-info";
import { CardPaymentForm } from "@/components/playground/card-payment-form";
import { CardConfigPanel } from "@/components/playground/card-config-panel";

/**
 * Route 1: Card Checkout Page
 * Main UI: Order Summary, Shipping Info, Card Payment Form
 * Right Panel: Vaulting, User Type, Capture Configs, Simulation buttons
 */

export default function CardCheckoutPage() {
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
          {/* Right Column - Order Summary */}
          <div className="lg:col-span-2">
            <OrderSummary />
          </div>
        </div>
      </MainContentWrapper>
    </PlaygroundLayout>
  );
}
