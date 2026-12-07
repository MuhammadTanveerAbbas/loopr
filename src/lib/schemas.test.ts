import { describe, expect, it } from "vitest";
import { sanitizeString, stageSchema, updateLeadSchema } from "./schemas";

describe("sanitizeString", () => {
  it("preserves newlines in notes and drafts", () => {
    expect(sanitizeString("line one\nline two")).toBe("line one\nline two");
  });

  it("collapses repeated spaces and tabs", () => {
    expect(sanitizeString("a   b\t\tc")).toBe("a b c");
  });

  it("strips script tags and their content", () => {
    expect(sanitizeString('hello<script>alert("x")</script> world')).toBe("hello world");
  });

  it("strips javascript: payloads", () => {
    expect(sanitizeString("javascript:alert(1)")).not.toContain("javascript:");
  });

  it("trims surrounding whitespace", () => {
    expect(sanitizeString("  padded  ")).toBe("padded");
  });
});

describe("stageSchema", () => {
  it("accepts every configured stage", () => {
    expect(stageSchema.parse("Contacted")).toBe("Contacted");
    expect(stageSchema.parse("Won")).toBe("Won");
  });

  it("rejects an unknown stage", () => {
    expect(stageSchema.safeParse("Bogus").success).toBe(false);
  });
});

describe("updateLeadSchema", () => {
  it("keeps email and owner instead of stripping them", () => {
    const parsed = updateLeadSchema.parse({ email: "a@b.co", owner: "Ana" });
    expect(parsed).toEqual({ email: "a@b.co", owner: "Ana" });
  });

  it("rejects a malformed email", () => {
    expect(updateLeadSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
  });

  it("allows clearing email with null", () => {
    expect(updateLeadSchema.parse({ email: null }).email).toBeNull();
  });
});
