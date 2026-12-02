import { describe, expect, it } from "vitest";

import { customerErrorKey } from "./customer-errors";

describe("customerErrorKey", () => {
  it("maps wrong credentials message", () => {
    expect(customerErrorKey("wrong email or password")).toBe("account.wrongCredentials");
  });

  it("maps email taken message", () => {
    expect(customerErrorKey("this email is already registered")).toBe("account.emailTaken");
  });

  it("falls back to requestFailed for unknown messages", () => {
    expect(customerErrorKey("Internal Server Error")).toBe("account.requestFailed");
  });

  it("falls back to requestFailed for undefined", () => {
    expect(customerErrorKey(undefined)).toBe("account.requestFailed");
  });
});
