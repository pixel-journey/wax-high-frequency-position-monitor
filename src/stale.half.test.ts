import { describe, expect, it } from "vitest";
import { ageProgressBps, isHalfAge } from "./stale";

describe("isHalfAge", () => {
  it("is true at half of maxAgeSec", () => {
    expect(ageProgressBps(100, 110, 20)).toBe(5_000);
    expect(isHalfAge(100, 110, 20)).toBe(true);
    expect(isHalfAge(100, 109, 20)).toBe(false);
    expect(isHalfAge(100, 120, 20)).toBe(false);
  });
});
