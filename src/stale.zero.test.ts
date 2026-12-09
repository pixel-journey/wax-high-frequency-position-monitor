import { describe, expect, it } from "vitest";
import { ageProgressBps, isFresh, isZeroAge, secondsUntilStale } from "./stale";

describe("isZeroAge", () => {
  it("is true only when the quote is the current second", () => {
    expect(isZeroAge(100, 100, 30)).toBe(true);
    expect(isFresh(100, 100, 30)).toBe(true);
    expect(ageProgressBps(100, 100, 30)).toBe(0);
    expect(secondsUntilStale(100, 100, 30)).toBe(30);
    expect(isZeroAge(100, 101, 30)).toBe(false);
  });
});
