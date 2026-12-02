import { describe, expect, it } from "vitest";

import { chargesStock } from "../digital-mycart";

describe("chargesStock", () => {
  it("returns true for physical product", () => {
    expect(chargesStock({})).toBe(true);
  });

  it("returns false for digital product", () => {
    expect(chargesStock({ digital: { type: "file" } })).toBe(false);
  });
});
