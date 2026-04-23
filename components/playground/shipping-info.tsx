"use client";

import { mockShippingInfo } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";

/**
 * Shipping Info Component
 * Displays the mock shipping/billing address details
 */

export function ShippingInfo() {
  const info = mockShippingInfo;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Shipping Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {/* Name */}
        <div>
          <p className="font-medium">
            {info.firstName} {info.lastName}
          </p>
        </div>

        {/* Address */}
        <div className="text-muted-foreground">
          <p>{info.address}</p>
          <p>
            {info.city}, {info.state} {info.zipCode}
          </p>
          <p>{info.country}</p>
        </div>

        {/* Contact */}
        <div className="space-y-1.5 pt-2 border-t border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-3.5 h-3.5" />
            <span>{info.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-3.5 h-3.5" />
            <span>{info.email}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
