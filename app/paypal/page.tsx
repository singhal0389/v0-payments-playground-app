"use client";

import { PlaygroundLayout } from "@/components/playground/playground-layout";
import { MainContentWrapper } from "@/components/playground/main-content-wrapper";
import { OrderSummary } from "@/components/playground/order-summary";
import { ShippingInfo } from "@/components/playground/shipping-info";
import { PayPalCheckout } from "@/components/playground/paypal-checkout";
import { PayPalConfigPanel } from "@/components/playground/paypal-config-panel";

/**
 * Route 2: PayPal Checkout Page
 * Main UI: Order Summary, Shipping Info, PayPal button
 * Right Panel: User Type, PayPal Intent, Capture Configs
 */

export default function PayPalCheckoutPage() {
  return (
    <PlaygroundLayout rightPanel={<PayPalConfigPanel />}>
      <MainContentWrapper>
        <OrderSummary />
        <ShippingInfo />
        <PayPalCheckout />
      </MainContentWrapper>
    </PlaygroundLayout>
  );
}
