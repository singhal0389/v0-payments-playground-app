"use client";

import { useConfig } from "@/lib/config-context";
import { mockOrderSummary } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CreditCard, Lock } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

/**
 * Card Payment Form Component
 * Renders the card payment form with fields connected to global config state
 * Submitting triggers a toast notification with the current config payload
 */

export function CardPaymentForm() {
  const {
    cardFormData,
    setCardFormData,
    vaultingMode,
    userType,
    captureConfig,
    saveForFuture,
    setSaveForFuture,
  } = useConfig();

  // Handle form submission - show toast with payload details
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Build the payload summary
    const payload = {
      card: {
        number: cardFormData.cardNumber.replace(/\s/g, ""),
        expiry: cardFormData.expiryDate,
        cvv: "***", // Masked for security
        name: cardFormData.cardholderName,
      },
      configuration: {
        vaulting: vaultingMode,
        userType: userType,
        saveForFuture: userType === "registered" ? saveForFuture : false,
        autoCapture: captureConfig.autoCapture,
        captureType: captureConfig.captureType,
        numberOfCaptures: captureConfig.numberOfCaptures,
        amountPerCapture: captureConfig.amountPerCapture,
      },
      order: {
        id: mockOrderSummary.orderId,
        total: mockOrderSummary.total,
        currency: mockOrderSummary.currency,
      },
    };

    // Show toast notification with payload
    toast.success("Payment Submitted", {
      description: (
        <pre className="mt-2 w-full rounded-md bg-muted p-2 text-xs overflow-auto max-h-64">
          {JSON.stringify(payload, null, 2)}
        </pre>
      ),
      duration: 8000,
    });
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  // Format expiry date as MM/YY
  const formatExpiryDate = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <CreditCard className="w-4 h-4" />
          Card Payment
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Enter your card details to complete the payment
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FieldGroup>
            {/* Cardholder Name */}
            <Field>
              <FieldLabel htmlFor="cardholderName">Cardholder Name</FieldLabel>
              <Input
                id="cardholderName"
                placeholder="John Doe"
                value={cardFormData.cardholderName}
                onChange={(e) =>
                  setCardFormData({ cardholderName: e.target.value })
                }
              />
            </Field>

            {/* Card Number */}
            <Field>
              <FieldLabel htmlFor="cardNumber">Card Number</FieldLabel>
              <div className="relative">
                <Input
                  id="cardNumber"
                  placeholder="4111 1111 1111 1111"
                  value={cardFormData.cardNumber}
                  onChange={(e) =>
                    setCardFormData({
                      cardNumber: formatCardNumber(e.target.value),
                    })
                  }
                  className="pr-10"
                />
                <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </Field>

            {/* Expiry and CVV Row */}
            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor="expiryDate">Expiry (MM/YY)</FieldLabel>
                <Input
                  id="expiryDate"
                  placeholder="MM/YY"
                  value={cardFormData.expiryDate}
                  onChange={(e) =>
                    setCardFormData({
                      expiryDate: formatExpiryDate(e.target.value),
                    })
                  }
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="cvv">CVV</FieldLabel>
                <Input
                  id="cvv"
                  placeholder="123"
                  type="password"
                  maxLength={4}
                  value={cardFormData.cvv}
                  onChange={(e) =>
                    setCardFormData({
                      cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                    })
                  }
                />
              </Field>
            </div>

            {/* Save for Future Use - Only visible for Registered users */}
            {userType === "registered" && (
              <div className="flex items-center gap-2 pt-2">
                <Checkbox
                  id="saveForFuture"
                  checked={saveForFuture}
                  onCheckedChange={(checked) => setSaveForFuture(checked === true)}
                />
                <label
                  htmlFor="saveForFuture"
                  className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Save card for future purchases
                </label>
              </div>
            )}
          </FieldGroup>

          {/* Submit Button */}
          <Button type="submit" className="w-full" size="lg">
            <Lock className="w-4 h-4 mr-2" />
            Submit Payment - ${mockOrderSummary.total.toFixed(2)}
          </Button>

          {/* Security Notice */}
          <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" />
            Secured with 256-bit encryption
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
