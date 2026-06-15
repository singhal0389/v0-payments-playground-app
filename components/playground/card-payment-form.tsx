"use client";

import { useState } from "react";
import { useConfig } from "@/lib/config-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Lock, Plus, Check, Star } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { mockSavedPaymentMethods } from "@/lib/mock-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/**
 * Card Payment Form Component
 * Shows the user's existing saved cards with the ability to select one,
 * plus an option to add a new card. Selecting "Add new card" reveals the
 * card detail fields with Save card / Cancel actions.
 */

interface SavedCard {
  id: string;
  type: string;
  last4: string;
  expiryMonth: string;
  expiryYear: string;
  cardholderName: string;
  isDefault: boolean;
}

export function CardPaymentForm() {
  const {
    cardFormData,
    setCardFormData,
    userType,
    saveForFuture,
    setSaveForFuture,
    resetCardForm,
  } = useConfig();

  // Saved cards list
  const [savedCards, setSavedCards] = useState<SavedCard[]>(
    mockSavedPaymentMethods
  );
  // Currently selected saved card id
  const [selectedCardId, setSelectedCardId] = useState<string>(
    mockSavedPaymentMethods.find((c) => c.isDefault)?.id ??
      mockSavedPaymentMethods[0]?.id ??
      ""
  );
  // Whether the add-new-card form is visible
  const [isAddingCard, setIsAddingCard] = useState(false);

  // Card brand styles
  const getCardBrandStyles = (type: string) => {
    switch (type.toLowerCase()) {
      case "visa":
        return { color: "text-blue-600", bg: "bg-blue-50" };
      case "mastercard":
        return { color: "text-orange-600", bg: "bg-orange-50" };
      case "amex":
        return { color: "text-blue-800", bg: "bg-blue-100" };
      default:
        return { color: "text-muted-foreground", bg: "bg-muted" };
    }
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

  // Open the add-new-card form
  const handleOpenAddCard = () => {
    resetCardForm();
    setIsAddingCard(true);
  };

  // Cancel adding a new card - go back to the saved cards view
  const handleCancel = () => {
    resetCardForm();
    setIsAddingCard(false);
  };

  // Save the newly entered card
  const handleSaveCard = () => {
    const digits = cardFormData.cardNumber.replace(/\D/g, "");
    if (digits.length < 15 || !cardFormData.expiryDate || !cardFormData.cvv) {
      toast.error("Incomplete card details", {
        description: "Please fill in all the card fields before saving.",
      });
      return;
    }

    const [expMonth, expYear] = cardFormData.expiryDate.split("/");
    const newCard: SavedCard = {
      id: `pm-${Date.now()}`,
      type: digits.startsWith("4") ? "visa" : "mastercard",
      last4: digits.slice(-4),
      expiryMonth: expMonth ?? "",
      expiryYear: expYear ? `20${expYear}` : "",
      cardholderName: cardFormData.cardholderName,
      isDefault: false,
    };

    setSavedCards((prev) => [...prev, newCard]);
    setSelectedCardId(newCard.id);
    resetCardForm();
    setIsAddingCard(false);
    toast.success("Card Added", {
      description: `Card ending in ${newCard.last4} has been saved.`,
    });
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <CreditCard className="w-4 h-4" />
          Card Payment
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          {isAddingCard
            ? "Enter your card details to add a new card"
            : "Select a saved card or add a new one to complete the payment"}
        </p>
      </CardHeader>
      <CardContent>
        {!isAddingCard ? (
          /* ---------------- Saved cards view ---------------- */
          <div className="space-y-3">
            {savedCards.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">
                No saved cards yet
              </div>
            ) : (
              savedCards.map((card) => {
                const styles = getCardBrandStyles(card.type);
                const isSelected = selectedCardId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "w-full flex items-center justify-between p-3 border rounded-lg text-left transition-colors",
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:bg-muted/50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg ${styles.bg} flex items-center justify-center`}
                      >
                        <CreditCard className={`w-5 h-5 ${styles.color}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm capitalize">
                            {card.type}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            •••• {card.last4}
                          </span>
                          {card.isDefault && (
                            <Badge variant="secondary" className="text-xs">
                              <Star className="w-3 h-3 mr-1 fill-current" />
                              Default
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Expires {card.expiryMonth}/{card.expiryYear}
                        </p>
                      </div>
                    </div>
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center shrink-0",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/40"
                      )}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })
            )}

            {/* Add new card option */}
            <Button
              type="button"
              variant="outline"
              className="w-full justify-center border-dashed"
              onClick={handleOpenAddCard}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add new card
            </Button>
          </div>
        ) : (
          /* ---------------- Add new card form ---------------- */
          <div className="space-y-4">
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
                    onCheckedChange={(checked) =>
                      setSaveForFuture(checked === true)
                    }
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

            {/* Save / Cancel actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button type="button" onClick={handleSaveCard}>
                <Plus className="w-4 h-4 mr-2" />
                Save card
              </Button>
            </div>
          </div>
        )}

        {/* Security Notice */}
        <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1 pt-4">
          <Lock className="w-3 h-3" />
          Secured with 256-bit encryption
        </p>
      </CardContent>
    </Card>
  );
}
