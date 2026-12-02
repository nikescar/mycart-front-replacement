import { beforeEach, describe, expect, it } from "vitest";

import { useCartStore } from "../cart-store";

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

const item1 = {
  id: "p1",
  name: "Widget",
  slug: "widget",
  amount: 1000,
  quantity: 1,
};

const digitalItem = {
  id: "p2",
  name: "E-book",
  slug: "ebook",
  amount: 500,
  quantity: 1,
  digital: { type: "file" },
};

describe("add", () => {
  it("adds item", () => {
    useCartStore.getState().add(item1);
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("accumulates quantity for duplicate physical item", () => {
    useCartStore.getState().add(item1);
    useCartStore.getState().add({ ...item1, quantity: 2 });
    expect(useCartStore.getState().items[0].quantity).toBe(3);
  });

  it("caps digital item quantity at 1", () => {
    useCartStore.getState().add(digitalItem);
    useCartStore.getState().add({ ...digitalItem, quantity: 5 });
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it("distinguishes by variant_id", () => {
    useCartStore.getState().add({ ...item1, variant_id: "v1" });
    useCartStore.getState().add({ ...item1, variant_id: "v2" });
    expect(useCartStore.getState().items).toHaveLength(2);
  });
});

describe("remove", () => {
  it("removes item by id", () => {
    useCartStore.getState().add(item1);
    useCartStore.getState().remove("p1");
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("removes variant", () => {
    useCartStore.getState().add({ ...item1, variant_id: "v1" });
    useCartStore.getState().add({ ...item1, variant_id: "v2" });
    useCartStore.getState().removeVariant("p1", "v1");
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].variant_id).toBe("v2");
  });
});

describe("updateQuantity", () => {
  it("updates quantity", () => {
    useCartStore.getState().add(item1);
    useCartStore.getState().updateQuantity("p1", undefined, 5);
    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it("caps digital at 1", () => {
    useCartStore.getState().add(digitalItem);
    useCartStore.getState().updateQuantity("p2", undefined, 10);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it("minimum is 1", () => {
    useCartStore.getState().add(item1);
    useCartStore.getState().updateQuantity("p1", undefined, 0);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });
});

describe("clear", () => {
  it("empties cart", () => {
    useCartStore.getState().add(item1);
    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});

describe("localStorage persistence", () => {
  it("persists to localStorage on add", () => {
    useCartStore.getState().add(item1);
    const stored = localStorage.getItem("mycart-cart");
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed.state.items).toHaveLength(1);
  });
});
