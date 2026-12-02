import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useCartStore } from "@/lib/store/cart-store";

import CartPage from "../page";

vi.mock("@/lib/api/mycart-client", () => ({
  apiGet: vi.fn(),
  apiPost: vi.fn(),
  setAccessToken: vi.fn(),
  getAccessToken: vi.fn(() => null),
}));

vi.mock("@/lib/store/settings-store", () => ({
  useSettingsStore: vi.fn((selector) =>
    selector({
      settings: { main: { currency: "USD", site_name: "Test", domain: "localhost" }, pages: [], socials: {} },
    }),
  ),
}));

vi.mock("@/lib/utils/checkout-mycart", () => ({
  fetchPaymentMethods: vi.fn(() => Promise.resolve({ payments: {} })),
  postStandardCheckout: vi.fn(),
  hasPaymentProviders: vi.fn(() => false),
}));

beforeEach(() => {
  useCartStore.setState({ items: [] });
});

describe("CartPage", () => {
  it("shows empty cart state when cart is empty", () => {
    render(<CartPage />);
    expect(screen.getByText(/empty/i)).toBeInTheDocument();
  });

  it("shows cart items when cart has items", () => {
    useCartStore.setState({
      items: [{ id: "p1", name: "Widget", slug: "widget", amount: 1000, quantity: 2 }],
    });
    render(<CartPage />);
    expect(screen.getByText("Widget")).toBeInTheDocument();
  });

  it("shows email field for free items", () => {
    useCartStore.setState({
      items: [{ id: "p1", name: "Free Item", slug: "free", amount: 0, quantity: 1 }],
    });
    render(<CartPage />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });
});
