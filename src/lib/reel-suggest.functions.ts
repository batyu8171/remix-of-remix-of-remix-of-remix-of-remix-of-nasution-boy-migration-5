import { createServerFn } from "@tanstack/react-start";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";

import {
  SUGGESTION_JSON_SCHEMA,
  buildSuggestPrompt,
  parseSuggestion,
  suggestInputSchema,
  type SuggestionResult,
} from "./reel-suggest";

const SYSTEM_PROMPT = [
  "Kamu asisten klasifikasi konten untuk akun Instagram @nasutionboy,",
  "reviewer kuliner, wisata, penginapan, dan UMKM se-Jawa Barat.",
  "Dari caption dan/atau transkrip Reel yang diberikan, saran satu kategori dan satu wilayah",
  "yang paling cocok, lalu jelaskan alasannya singkat dalam bahasa Indonesia.",
  "Kategori dan wilayah harus dipilih dari daftar yang tersedia di schema.",
  "Kalau lokasi tidak disebut jelas, pakai petunjuk kata kedaan (mis. Pangalengan = Bandung).",
].join(" ");

export const suggestReelCategory = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => suggestInputSchema.parse(data))
  .handler(async ({ data }): Promise<SuggestionResult> => {
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions: SYSTEM_PROMPT,
        input: buildSuggestPrompt(data),
        text: {
          format: {
            type: "json_schema",
            name: "reel_suggestion",
            schema: SUGGESTION_JSON_SCHEMA,
            strict: true,
          },
        },
      });

      let text = "";
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") {
          text += event.delta;
        } else if (event.type === "response.output_text.done") {
          text = event.text;
        }
      }

      return parseSuggestion(text);
    } catch (error) {
      if (error instanceof GatewayError) {
        throw new Error("Saran belum bisa diambil sekarang. Coba lagi sebentar ya.");
      }
      if (error instanceof Error && error.message) {
        throw new Error(error.message);
      }
      throw new Error("Saran belum bisa diambil sekarang. Coba lagi sebentar ya.");
    }
  });
