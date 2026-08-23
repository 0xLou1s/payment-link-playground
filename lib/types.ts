export type Currency = "USD" | "EUR" | "VND";

export type PaymentMethod = "Visa" | "Mastercard" | "Apple Pay" | "Google Pay";

export interface Merchant {
  name: string;
  logo: string;
  description: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  currency: Currency;
}

export interface PaymentLink {
  id: string;
  merchant: Merchant;
  order: Order;
  paymentMethods: PaymentMethod[];
}

export type PaymentResult =
  | { status: "succeeded"; reference: string; amount: number; currency: Currency }
  | { status: "failed"; message: string };
