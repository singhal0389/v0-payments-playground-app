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
        <OrderSummary />
        <ShippingInfo />
        <CardPaymentForm />
      </MainContentWrapper>
    </PlaygroundLayout>
  );
}
