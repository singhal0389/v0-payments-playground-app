"use client";

import { useState } from "react";
import { useConfig } from "@/lib/config-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

/**
 * Add Card Form Component
 * Form styled dynamically based on appearance config from right panel
 * Demonstrates the Drop-in UI customizer functionality
 */

export function AddCardForm() {
  const { appearance } = useConfig();
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  });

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

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Card Added", {
      description: `Card ending in ${formData.cardNumber.slice(-4)} has been saved`,
    });
    setFormData({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardholderName: "",
    });
  };

  // Dynamic styles based on appearance config
  const dynamicStyles = {
    "--primary-color": appearance.primaryColor,
    "--border-radius": `${appearance.borderRadius}px`,
    "--font-family": appearance.fontFamily,
  } as React.CSSProperties;

  // Font family class mapping
  const getFontClass = () => {
    switch (appearance.fontFamily) {
      case "Inter":
        return "font-sans";
      case "Roboto Mono":
        return "font-mono";
      case "Georgia":
        return "font-serif";
      default:
        return "font-sans";
    }
  };

  return (
    <Card
      style={dynamicStyles}
      className={getFontClass()}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add New Card
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          This form updates based on the Appearance settings
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FieldGroup>
            {/* Cardholder Name */}
            <Field>
              <FieldLabel htmlFor="new-cardholderName">Cardholder Name</FieldLabel>
              <Input
                id="new-cardholderName"
                placeholder="John Doe"
                value={formData.cardholderName}
                onChange={(e) =>
                  setFormData({ ...formData, cardholderName: e.target.value })
                }
                style={{
                  borderRadius: `${appearance.borderRadius}px`,
                }}
                className={getFontClass()}
              />
            </Field>

            {/* Card Number */}
            <Field>
              <FieldLabel htmlFor="new-cardNumber">Card Number</FieldLabel>
              <div className="relative">
                <Input
                  id="new-cardNumber"
                  placeholder="4111 1111 1111 1111"
                  value={formData.cardNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cardNumber: formatCardNumber(e.target.value),
                    })
                  }
                  className={`pr-10 ${getFontClass()}`}
                  style={{
                    borderRadius: `${appearance.borderRadius}px`,
                  }}
                />
                <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </Field>

            {/* Expiry and CVV Row */}
            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor="new-expiryDate">Expiry (MM/YY)</FieldLabel>
                <Input
                  id="new-expiryDate"
                  placeholder="MM/YY"
                  value={formData.expiryDate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      expiryDate: formatExpiryDate(e.target.value),
                    })
                  }
                  style={{
                    borderRadius: `${appearance.borderRadius}px`,
                  }}
                  className={getFontClass()}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="new-cvv">CVV</FieldLabel>
                <Input
                  id="new-cvv"
                  placeholder="123"
                  type="password"
                  maxLength={4}
                  value={formData.cvv}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                    })
                  }
                  style={{
                    borderRadius: `${appearance.borderRadius}px`,
                  }}
                  className={getFontClass()}
                />
              </Field>
            </div>
          </FieldGroup>

          {/* Submit Button - Styled with primary color */}
          <Button
            type="submit"
            className="w-full text-white"
            size="lg"
            style={{
              backgroundColor: appearance.primaryColor,
              borderRadius: `${appearance.borderRadius}px`,
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Card
          </Button>

          {/* Style Info Badge */}
          <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-2 text-center">
            <p>
              <strong>Current Styles:</strong> Color: {appearance.primaryColor} |
              Radius: {appearance.borderRadius}px | Font: {appearance.fontFamily}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
