import { describe, expect, it } from "vitest";
import { isExactFresh, isFresh, isStaleQuote } from "./stale";

describe("isExactFresh", () => {
  it("is true only when age equals maxAgeSec", () => {
    expect(isExactFresh(100, 110, 10)).toBe(true);
    expect(isFresh(100, 110, 10)).toBe(true);
    expect(isExactFresh(100, 109, 10)).toBe(false);
    expect(isStaleQuote(100, 111, 10)).toBe(true);
    expect(isExactFresh(100, 111, 10)).toBe(false);
  });
});
