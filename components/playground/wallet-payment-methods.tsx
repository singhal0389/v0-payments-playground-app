"use client";

import { useState } from "react";
import { mockSavedPaymentMethods } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Pencil,
  Trash2,
  Star,
} from "lucide-react";
import { toast } from "sonner";

/**
 * Wallet Payment Methods Component
 * Displays saved payment methods with edit and delete actions
 */

export function WalletPaymentMethods() {
  const [paymentMethods, setPaymentMethods] = useState(mockSavedPaymentMethods);

  // Get card brand icon/color
  const getCardBrandStyles = (type: string) => {
    switch (type.toLowerCase()) {
      case "visa":
        return { color: "text-blue-600", bg: "bg-blue-50" };
      case "mastercard":
        return { color: "text-orange-600", bg: "bg-orange-50" };
      case "amex":
        return { color: "text-blue-800", bg: "bg-blue-100" };
      default:
        return { color: "text-gray-600", bg: "bg-gray-50" };
    }
  };

  // Handle edit action
  const handleEdit = (id: string) => {
    toast.info("Edit Mode", {
      description: `Editing payment method ${id}`,
    });
  };

  // Handle delete action
  const handleDelete = (id: string) => {
    setPaymentMethods((prev) => prev.filter((pm) => pm.id !== id));
    toast.success("Payment Method Removed", {
      description: `Payment method ${id} has been deleted`,
    });
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <CreditCard className="w-4 h-4" />
          Saved Payment Methods
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Manage your saved cards and payment methods
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {paymentMethods.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground text-sm">
            No saved payment methods
          </div>
        ) : (
          paymentMethods.map((method) => {
            const styles = getCardBrandStyles(method.type);
            return (
              <div
                key={method.id}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                {/* Card Info */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg ${styles.bg} flex items-center justify-center`}
                  >
                    <CreditCard className={`w-5 h-5 ${styles.color}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm capitalize">
                        {method.type}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        •••• {method.last4}
                      </span>
                      {method.isDefault && (
                        <Badge variant="secondary" className="text-xs">
                          <Star className="w-3 h-3 mr-1 fill-current" />
                          Default
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Expires {method.expiryMonth}/{method.expiryYear}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleEdit(method.id)}
                  >
                    <Pencil className="w-4 h-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => handleDelete(method.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
