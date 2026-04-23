/**
 * Mock data for the payments orchestration testing playground
 * Contains sample order summaries, shipping details, and payment methods
 */

export const mockOrderSummary = {
  orderId: "ORD-2024-78542",
  items: [
    {
      id: "item-1",
      name: "Premium Wireless Headphones",
      quantity: 1,
      price: 299.99,
      image: "/placeholder-headphones.svg",
    },
    {
      id: "item-2",
      name: "USB-C Charging Cable (2-Pack)",
      quantity: 2,
      price: 24.99,
      image: "/placeholder-cable.svg",
    },
    {
      id: "item-3",
      name: "Laptop Stand - Aluminum",
      quantity: 1,
      price: 79.99,
      image: "/placeholder-stand.svg",
    },
  ],
  subtotal: 429.96,
  shipping: 9.99,
  tax: 38.70,
  total: 478.65,
  currency: "USD",
};

export const mockShippingInfo = {
  firstName: "John",
  lastName: "Doe",
  address: "123 Developer Lane",
  city: "San Francisco",
  state: "CA",
  zipCode: "94102",
  country: "United States",
  phone: "+1 (555) 123-4567",
  email: "john.doe@example.com",
};

export const mockSavedPaymentMethods = [
  {
    id: "pm-1",
    type: "visa",
    last4: "4242",
    expiryMonth: "12",
    expiryYear: "2027",
    cardholderName: "John Doe",
    isDefault: true,
  },
  {
    id: "pm-2",
    type: "mastercard",
    last4: "5555",
    expiryMonth: "08",
    expiryYear: "2026",
    cardholderName: "John Doe",
    isDefault: false,
  },
  {
    id: "pm-3",
    type: "visa",
    last4: "1881",
    expiryMonth: "03",
    expiryYear: "2025",
    cardholderName: "John D",
    isDefault: false,
  },
];

// Mock card data for simulation buttons
export const mockVaultedCard = {
  cardNumber: "4111 1111 1111 1111",
  expiryDate: "12/27",
  cvv: "123",
  cardholderName: "John Doe",
  vaultToken: "vault_tok_xxxxxxxxxxxx",
};

export const mockExpiredCard = {
  cardNumber: "4000 0000 0000 0069",
  expiryDate: "01/20",
  cvv: "999",
  cardholderName: "Jane Expired",
  vaultToken: null,
};
