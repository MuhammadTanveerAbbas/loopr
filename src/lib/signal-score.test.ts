import { describe, expect, it } from "vitest";
import { daysSilent, scoreColor } from "./signal-score";

describe("scoreColor", () => {
  it("is red below 40", () => {
    expect(scoreColor(0)).toBe("red");
    expect(scoreColor(39)).toBe("red");
  });

  it("is amber from 40 to 70 inclusive", () => {
    expect(scoreColor(40)).toBe("amber");
    expect(scoreColor(70)).toBe("amber");
  });

  it("is green above 70", () => {
    expect(scoreColor(71)).toBe("green");
    expect(scoreColor(100)).toBe("green");
  });
});

describe("daysSilent", () => {
  it("returns null without a last contact", () => {
    expect(daysSilent(null)).toBeNull();
  });

  it("counts whole days since the last contact", () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString();
    expect(daysSilent(twoDaysAgo)).toBe(2);
  });

  it("never returns a negative number for a future date", () => {
    const tomorrow = new Date(Date.now() + 86400000).toISOString();
    expect(daysSilent(tomorrow)).toBe(0);
  });
});
