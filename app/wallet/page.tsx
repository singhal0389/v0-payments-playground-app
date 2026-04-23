"use client";

import { PlaygroundLayout } from "@/components/playground/playground-layout";
import { MainContentWrapper } from "@/components/playground/main-content-wrapper";
import { WalletPaymentMethods } from "@/components/playground/wallet-payment-methods";
import { AddCardForm } from "@/components/playground/add-card-form";
import { AppearanceConfigPanel } from "@/components/playground/appearance-config-panel";

/**
 * Route 3: Wallet & Appearance Page
 * Main UI: Saved Payment Methods list, Add New Card form (styled dynamically)
 * Right Panel: Drop-in UI customizer (color, border radius, font)
 */

export default function WalletAppearancePage() {
  return (
    <PlaygroundLayout rightPanel={<AppearanceConfigPanel />}>
      <MainContentWrapper>
        <WalletPaymentMethods />
        <AddCardForm />
      </MainContentWrapper>
    </PlaygroundLayout>
  );
}
