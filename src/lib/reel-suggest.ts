import { z } from "zod";

export const REEL_CATEGORY_OPTIONS = [
  "Kuliner & Kafe",
  "Tempat Wisata",
  "Hotel & Penginapan",
  "Lifestyle",
  "Event & Komunitas",
  "Produk & UMKM",
] as const;

export const REEL_REGION_OPTIONS = [
  "Bandung",
  "Bogor",
  "Depok",
  "Bekasi",
  "Garut",
  "Sumedang",
  "Cianjur",
  "Sukabumi",
  "Tasikmalaya",
  "Cirebon",
  "Pangandaran",
  "Purwakarta",
] as const;

export const suggestInputSchema = z
  .object({
    caption: z.string().trim().max(2000, "Caption terlalu panjang."),
    transcript: z.string().trim().max(6000, "Transkrip terlalu panjang."),
  })
  .refine((value) => value.caption.length > 0 || value.transcript.length > 0, {
    message: "Isi caption atau transkrip dulu ya.",
  });

export type SuggestInput = z.infer<typeof suggestInputSchema>;

export const suggestionResultSchema = z
  .object({
    kategori: z.enum(REEL_CATEGORY_OPTIONS),
    wilayah: z.enum(REEL_REGION_OPTIONS),
    alasan: z.string().min(1).max(400),
  })
  .strict();

export type SuggestionResult = z.infer<typeof suggestionResultSchema>;

export const SUGGESTION_JSON_SCHEMA = {
  type: "object",
  properties: {
    kategori: { type: "string", enum: [...REEL_CATEGORY_OPTIONS] },
    wilayah: { type: "string", enum: [...REEL_REGION_OPTIONS] },
    alasan: { type: "string" },
  },
  required: ["kategori", "wilayah", "alasan"],
  additionalProperties: false,
} as const;

export function buildSuggestPrompt(values: SuggestInput): string {
  const parts = ["Kategorikan Reel berikut:"];
  if (values.caption.length > 0) parts.push(`Caption:\n${values.caption}`);
  if (values.transcript.length > 0) parts.push(`Transkrip:\n${values.transcript}`);
  return parts.join("\n\n");
}

export function parseSuggestion(raw: string): SuggestionResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("Model balasnya bukan JSON yang sah. Coba lagi ya.");
  }
  return suggestionResultSchema.parse(parsed);
}
