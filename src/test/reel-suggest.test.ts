import { describe, expect, it } from "vitest";

import {
  REEL_CATEGORY_OPTIONS,
  REEL_REGION_OPTIONS,
  SUGGESTION_JSON_SCHEMA,
  buildSuggestPrompt,
  parseSuggestion,
  suggestInputSchema,
} from "@/lib/reel-suggest";

describe("parseSuggestion", () => {
  it("accepts a valid suggestion with known category and region", () => {
    const raw = JSON.stringify({
      kategori: "Kuliner & Kafe",
      wilayah: "Garut",
      alasan: "Caption menyebut kafe dan menu makanan di Garut.",
    });
    expect(parseSuggestion(raw)).toEqual({
      kategori: "Kuliner & Kafe",
      wilayah: "Garut",
      alasan: "Caption menyebut kafe dan menu makanan di Garut.",
    });
  });

  it("rejects a category outside the known list", () => {
    const raw = JSON.stringify({ kategori: "Olahraga", wilayah: "Garut", alasan: "x" });
    expect(() => parseSuggestion(raw)).toThrow();
  });

  it("rejects a region outside the known list", () => {
    const raw = JSON.stringify({ kategori: "Lifestyle", wilayah: "Jakarta", alasan: "x" });
    expect(() => parseSuggestion(raw)).toThrow();
  });

  it("rejects text that is not JSON", () => {
    expect(() => parseSuggestion("Kategorinya kuliner kayaknya")).toThrow();
  });
});

describe("suggestInputSchema", () => {
  it("requires at least a caption or a transcript", () => {
    expect(() => suggestInputSchema.parse({ caption: "   ", transcript: "" })).toThrow();
  });

  it("accepts a caption without a transcript", () => {
    const parsed = suggestInputSchema.parse({ caption: "Ngopi di kafe favorit Garut", transcript: "" });
    expect(parsed.caption).toBe("Ngopi di kafe favorit Garut");
  });

  it("trims whitespace from both fields", () => {
    const parsed = suggestInputSchema.parse({ caption: "  halo  ", transcript: "  transkrip  " });
    expect(parsed.caption).toBe("halo");
    expect(parsed.transcript).toBe("transkrip");
  });
});

describe("buildSuggestPrompt", () => {
  it("includes the caption and the transcript", () => {
    const prompt = buildSuggestPrompt({ caption: "Makan di Sasakala", transcript: "Patin bambu juara" });
    expect(prompt).toContain("Makan di Sasakala");
    expect(prompt).toContain("Patin bambu juara");
  });

  it("skips an empty transcript section", () => {
    const prompt = buildSuggestPrompt({ caption: "Staycation di Nimo", transcript: "" });
    expect(prompt).toContain("Staycation di Nimo");
    expect(prompt).not.toContain("Transkrip");
  });
});

describe("SUGGESTION_JSON_SCHEMA", () => {
  it("is strict: all fields required, no extra properties", () => {
    expect(SUGGESTION_JSON_SCHEMA.required).toEqual(["kategori", "wilayah", "alasan"]);
    expect(SUGGESTION_JSON_SCHEMA.additionalProperties).toBe(false);
  });

  it("offers only the known categories and regions", () => {
    expect(SUGGESTION_JSON_SCHEMA.properties.kategori.enum).toEqual([...REEL_CATEGORY_OPTIONS]);
    expect(SUGGESTION_JSON_SCHEMA.properties.wilayah.enum).toEqual([...REEL_REGION_OPTIONS]);
  });
});
