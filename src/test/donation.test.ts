import { describe, expect, it } from "vitest";

import { paypalDonateUrl, PRESET_AMOUNTS, resolveAmount } from "@/lib/donation";

describe("donation amount", () => {
  it("offers the preset amounts 5, 10, 25, 50 and 100", () => {
    expect([...PRESET_AMOUNTS]).toEqual([5, 10, 25, 50, 100]);
  });

  it("uses the selected preset amount", () => {
    expect(resolveAmount(25, "")).toBe(25);
  });

  it("uses a valid custom amount when no preset is selected", () => {
    expect(resolveAmount(null, "37.5")).toBe(37.5);
  });

  it("rejects an empty, non-numeric or below-1 custom amount", () => {
    expect(resolveAmount(null, "")).toBeNull();
    expect(resolveAmount(null, "abc")).toBeNull();
    expect(resolveAmount(null, "0")).toBeNull();
    expect(resolveAmount(null, "-5")).toBeNull();
  });

  it("passes the amount to the PayPal donate link only when there is one", () => {
    const base = "https://www.paypal.com/donate/?hosted_button_id=LKVWDLZ7WPM8W";
    expect(paypalDonateUrl(base, 37.5)).toBe(`${base}&amount=37.5`);
    expect(paypalDonateUrl(base, null)).toBe(base);
  });
});
