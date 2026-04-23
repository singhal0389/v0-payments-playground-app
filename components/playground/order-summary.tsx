"use client";

import { mockOrderSummary } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Package } from "lucide-react";
import { ReactNode } from "react";

/**
 * Order Summary Component
 * Displays the mock order details including items, quantities, and totals
 * Accepts an optional actionButton prop to render below the total
 */

interface OrderSummaryProps {
  actionButton?: ReactNode;
}

export function OrderSummary({ actionButton }: OrderSummaryProps) {
  const order = mockOrderSummary;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Package className="w-4 h-4" />
          Order Summary
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Order ID: {order.orderId}
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Order Items */}
        <div className="space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-start text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  Qty: {item.quantity}
                </p>
              </div>
              <span className="font-medium ml-2">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <Separator />

        {/* Totals */}
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>${order.shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tax</span>
            <span>${order.tax.toFixed(2)}</span>
          </div>
        </div>

        <Separator />

        {/* Grand Total */}
        <div className="flex justify-between items-center font-semibold">
          <span>Total</span>
          <span className="text-lg">
            ${order.total.toFixed(2)} {order.currency}
          </span>
        </div>

        {/* Optional Action Button */}
        {actionButton && (
          <>
            <Separator />
            {actionButton}
          </>
        )}
      </CardContent>
    </Card>
  );
}
