import { describe, expect, it } from "vitest";
import { isFresh, isStaleQuote, secondsPastStale } from "./stale";

describe("secondsPastStale", () => {
  it("is 0 while fresh and 1 one second past the window", () => {
    expect(secondsPastStale(100, 105, 10)).toBe(0);
    expect(isFresh(100, 105, 10)).toBe(true);
    expect(secondsPastStale(100, 111, 10)).toBe(1);
    expect(isStaleQuote(100, 111, 10)).toBe(true);
  });
});
