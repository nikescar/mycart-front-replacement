import { beforeEach, describe, expect, it, vi } from "vitest";

import { apiGet, apiPost } from "../mycart-client";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

function makeResponse(body: unknown, status = 200) {
  const text = body === null ? "" : JSON.stringify(body);
  const parsed = body === null ? {} : body;
  return {
    ok: status >= 200 && status < 300,
    status,
    text: () => Promise.resolve(text),
    json: () => Promise.resolve(parsed),
  } as Response;
}

beforeEach(() => {
  mockFetch.mockReset();
  vi.unstubAllGlobals();
  vi.stubGlobal("fetch", mockFetch);
});

describe("apiGet", () => {
  it("returns success response", async () => {
    mockFetch.mockResolvedValueOnce(makeResponse({ success: true, result: { id: "1" } }));
    const res = await apiGet("/api/products");
    expect(res.success).toBe(true);
    expect(res.result).toEqual({ id: "1" });
  });

  it("returns failure on non-ok response", async () => {
    mockFetch.mockResolvedValueOnce(makeResponse({ success: false, message: "Not found" }, 404));
    const res = await apiGet("/api/products/missing");
    expect(res.success).toBe(false);
    expect(res.status).toBe(404);
  });

  it("returns success true on 204", async () => {
    mockFetch.mockResolvedValueOnce(makeResponse(null, 204));
    const res = await apiGet("/api/ping");
    expect(res.success).toBe(true);
  });

  it("returns network error", async () => {
    mockFetch.mockRejectedValueOnce(new Error("Network error"));
    const res = await apiGet("/api/products");
    expect(res.success).toBe(false);
    expect(res.message).toContain("Network error");
  });

  it("retries once on 401 when refresh succeeds", async () => {
    // First call: 401
    mockFetch.mockResolvedValueOnce(makeResponse({ success: false, message: "Unauthorized" }, 401));
    // Refresh call: success
    mockFetch.mockResolvedValueOnce(makeResponse({ success: true, result: { access_token: "new-token" } }));
    // Retry: success
    mockFetch.mockResolvedValueOnce(makeResponse({ success: true, result: { id: "1" } }));

    const res = await apiGet("/api/customer/me");
    expect(mockFetch).toHaveBeenCalledTimes(3);
    expect(res.success).toBe(true);
  });
});

describe("apiPost", () => {
  it("sends JSON body", async () => {
    mockFetch.mockResolvedValueOnce(makeResponse({ success: true, result: {} }));
    await apiPost("/api/checkout", { email: "a@b.com" });
    const [, options] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(options.method).toBe("POST");
    expect(options.body).toBe(JSON.stringify({ email: "a@b.com" }));
  });
});
