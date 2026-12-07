import { describe, expect, it } from "vitest";
import { isFresh, isStaleQuote, quoteAge, secondsUntilStale } from "./stale";

describe("quote age", () => {
  it("is fresh at the limit and stale one second later", () => {
    expect(quoteAge(100, 130, 30)).toEqual({ ageSec: 30, fresh: true });
    expect(isFresh(100, 130, 30)).toBe(true);
    expect(isStaleQuote(100, 130, 30)).toBe(false);
    expect(quoteAge(100, 131, 30)).toEqual({ ageSec: 31, fresh: false });
    expect(isFresh(100, 131, 30)).toBe(false);
    expect(isStaleQuote(100, 131, 30)).toBe(true);
    expect(() => quoteAge(100, 90, 30)).toThrow(/before/);
  });

  it("refuses maxAge outside 1..86400 and non-integers", () => {
    expect(() => quoteAge(100, 100, 0)).toThrow(/maxAgeSec/);
    expect(() => quoteAge(100, 100, 86_401)).toThrow(/maxAgeSec/);
    expect(() => quoteAge(100.5, 101, 30)).toThrow(/quotedAt/);
  });

  it("zero age is fresh for any valid maxAge", () => {
    expect(quoteAge(100, 100, 1)).toEqual({ ageSec: 0, fresh: true });
  });

  it("secondsUntilStale is 5 at age 25 of max 30, then 0 when stale", () => {
    expect(secondsUntilStale(100, 125, 30)).toBe(5);
    expect(secondsUntilStale(100, 130, 30)).toBe(0);
    expect(secondsUntilStale(100, 131, 30)).toBe(0);
  });
});
