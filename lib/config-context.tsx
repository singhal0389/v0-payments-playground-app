"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

/**
 * Configuration state types for the payments orchestration playground
 */

// Vaulting configuration
export type VaultingMode = "active" | "passive";

// User type configuration
export type UserType = "guest" | "registered";

// Capture configuration
export type CaptureType = "sale" | "manual";

// PayPal intent configuration
export type PayPalIntent = "review_at_merchant" | "pay_now";

// Appearance configuration for wallet customization
export interface AppearanceConfig {
  primaryColor: string;
  borderRadius: number;
  fontFamily: string;
}

// Card form data
export interface CardFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

// Capture line item for manual capture
export interface CaptureLineItem {
  id: string;
  reference: string;
  amount: number;
}

// Capture configuration
export interface CaptureConfig {
  captureEnabled: boolean;
  captureType: CaptureType;
  lineItems: CaptureLineItem[];
}

// Main configuration state
export interface ConfigState {
  // View mode
  viewMode: "desktop" | "mobile";
  
  // Card checkout config
  vaultingMode: VaultingMode;
  userType: UserType;
  captureConfig: CaptureConfig;
  cardFormData: CardFormData;
  saveForFuture: boolean;
  
  // PayPal config
  paypalIntent: PayPalIntent;
  
  // Appearance config
  appearance: AppearanceConfig;
}

// Actions for updating config
interface ConfigActions {
  setViewMode: (mode: "desktop" | "mobile") => void;
  setVaultingMode: (mode: VaultingMode) => void;
  setUserType: (type: UserType) => void;
  setCaptureConfig: (config: Partial<CaptureConfig>) => void;
  setCardFormData: (data: Partial<CardFormData>) => void;
  setSaveForFuture: (save: boolean) => void;
  setPayPalIntent: (intent: PayPalIntent) => void;
  setAppearance: (config: Partial<AppearanceConfig>) => void;
  simulateVaultedCard: () => void;
  simulateExpiredCard: () => void;
  resetCardForm: () => void;
}

// Combined context type
interface ConfigContextType extends ConfigState, ConfigActions {}

// Default values
const defaultCaptureConfig: CaptureConfig = {
  captureEnabled: true,
  captureType: "sale",
  lineItems: [],
};

const defaultCardFormData: CardFormData = {
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  cardholderName: "",
};

const defaultAppearance: AppearanceConfig = {
  primaryColor: "#0066FF",
  borderRadius: 8,
  fontFamily: "Inter",
};

const defaultConfigState: ConfigState = {
  viewMode: "desktop",
  vaultingMode: "active",
  userType: "guest",
  captureConfig: defaultCaptureConfig,
  cardFormData: defaultCardFormData,
  saveForFuture: false,
  paypalIntent: "review_at_merchant",
  appearance: defaultAppearance,
};

// Create context
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

// Provider component
export function ConfigProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");
  const [vaultingMode, setVaultingMode] = useState<VaultingMode>("active");
  const [userType, setUserType] = useState<UserType>("guest");
  const [captureConfig, setCaptureConfigState] = useState<CaptureConfig>(defaultCaptureConfig);
  const [cardFormData, setCardFormDataState] = useState<CardFormData>(defaultCardFormData);
  const [saveForFuture, setSaveForFuture] = useState<boolean>(false);
  const [paypalIntent, setPayPalIntent] = useState<PayPalIntent>("review_at_merchant");
  const [appearance, setAppearanceState] = useState<AppearanceConfig>(defaultAppearance);

  // Update capture config partially
  const setCaptureConfig = (config: Partial<CaptureConfig>) => {
    setCaptureConfigState((prev) => ({ ...prev, ...config }));
  };

  // Update card form data partially
  const setCardFormData = (data: Partial<CardFormData>) => {
    setCardFormDataState((prev) => ({ ...prev, ...data }));
  };

  // Update appearance config partially
  const setAppearance = (config: Partial<AppearanceConfig>) => {
    setAppearanceState((prev) => ({ ...prev, ...config }));
  };

  // Simulate vaulted card - populates form with mock data
  const simulateVaultedCard = () => {
    setCardFormDataState({
      cardNumber: "4111 1111 1111 1111",
      expiryDate: "12/27",
      cvv: "123",
      cardholderName: "John Doe",
    });
  };

  // Simulate expired card - populates form with expired card data
  const simulateExpiredCard = () => {
    setCardFormDataState({
      cardNumber: "4000 0000 0000 0069",
      expiryDate: "01/20",
      cvv: "999",
      cardholderName: "Jane Expired",
    });
  };

  // Reset card form to empty state
  const resetCardForm = () => {
    setCardFormDataState(defaultCardFormData);
  };

  const value: ConfigContextType = {
    // State
    viewMode,
    vaultingMode,
    userType,
    captureConfig,
    cardFormData,
    saveForFuture,
    paypalIntent,
    appearance,
    
    // Actions
    setViewMode,
    setVaultingMode,
    setUserType,
    setCaptureConfig,
    setCardFormData,
    setSaveForFuture,
    setPayPalIntent,
    setAppearance,
    simulateVaultedCard,
    simulateExpiredCard,
    resetCardForm,
  };

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
}

// Hook to use config context
export function useConfig() {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
}
