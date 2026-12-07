import { describe, expect, it } from "vitest";
import { ageProgressBps, isExactFresh, isFresh } from "./stale";

describe("ageProgressBps", () => {
  it("is 5000 at half age and 10000 on the exact boundary", () => {
    expect(ageProgressBps(100, 105, 10)).toBe(5000);
    expect(isFresh(100, 110, 10)).toBe(true);
    expect(isExactFresh(100, 110, 10)).toBe(true);
    expect(ageProgressBps(100, 110, 10)).toBe(10_000);
  });
});
