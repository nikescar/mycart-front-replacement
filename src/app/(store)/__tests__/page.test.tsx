import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import StorePage from "../page";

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

import { apiGet } from "@/lib/api/mycart-client";

const mockApiGet = vi.mocked(apiGet);

beforeEach(() => {
  mockApiGet.mockReset();
});

const makeProducts = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: `p${i}`,
    name: `Product ${i}`,
    slug: `product-${i}`,
    amount: 1000,
  }));

describe("StorePage", () => {
  it("shows loading state initially", () => {
    mockApiGet.mockReturnValue(new Promise<never>((_r) => undefined));
    render(<StorePage />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("renders product grid when products load", async () => {
    mockApiGet.mockResolvedValueOnce({
      success: true,
      result: { products: makeProducts(3), total: 3, currency: "USD" },
    });
    render(<StorePage />);
    await waitFor(() => expect(screen.getByText("PRODUCTS")).toBeInTheDocument());
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("shows empty state when no products", async () => {
    mockApiGet.mockResolvedValueOnce({
      success: true,
      result: { products: [], total: 0, currency: "USD" },
    });
    render(<StorePage />);
    await waitFor(() => expect(screen.getByText(/no products/i)).toBeInTheDocument());
  });

  it("shows error state on fetch failure", async () => {
    mockApiGet.mockResolvedValueOnce({ success: false, message: "Server error" });
    render(<StorePage />);
    await waitFor(() => expect(screen.getByText(/failed/i)).toBeInTheDocument());
  });
});
