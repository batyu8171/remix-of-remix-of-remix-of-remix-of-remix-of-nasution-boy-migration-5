import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowUpRight, Loader2, MapPin, Tag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { suggestReelCategory } from "@/lib/reel-suggest.functions";
import type { SuggestionResult } from "@/lib/reel-suggest";

export function ReelSuggestForm() {
  const runSuggestion = useServerFn(suggestReelCategory);
  const [caption, setCaption] = useState("");
  const [transcript, setTranscript] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SuggestionResult | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!caption.trim() && !transcript.trim()) {
      setError("Masukkan caption atau transkrip Reel terlebih dahulu.");
      return;
    }
    setPending(true);
    setError("");
    setResult(null);
    try {
      const suggestion = await runSuggestion({ data: { caption, transcript } });
      setResult(suggestion);
    } catch {
      setError("Rekomendasi belum tersedia. Silakan coba kembali.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-w-0 space-y-5">
      <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)} noValidate aria-busy={pending}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="suggest-caption">
              Caption Reel
            </label>
            <Textarea
              id="suggest-caption"
              className="min-h-32 resize-y bg-background shadow-none"
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              placeholder="Caption Reel"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="suggest-transcript">
              Transkrip <span className="text-xs font-normal text-muted-foreground">(opsional)</span>
            </label>
            <Textarea
              id="suggest-transcript"
              className="min-h-32 resize-y bg-background shadow-none"
              value={transcript}
              onChange={(event) => setTranscript(event.target.value)}
              placeholder="Transkrip Reel"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
            {pending ? <Loader2 className="motion-safe:animate-spin" /> : <Tag />}
            {pending ? "Menyusun rekomendasi…" : "Dapatkan rekomendasi"}
            {!pending && <ArrowUpRight />}
          </Button>
        </div>
      </form>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      {result && (
        <div className="border-t border-border pt-5" role="status" aria-live="polite">
          <p className="text-xs font-semibold uppercase text-primary">Hasil rekomendasi</p>
          <dl className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><Tag className="h-3.5 w-3.5" aria-hidden="true" /> Kategori</dt>
              <dd className="mt-1 text-base font-semibold text-foreground">{result.kategori}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Wilayah</dt>
              <dd className="mt-1 text-base font-semibold text-foreground">{result.wilayah}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{result.alasan}</p>
        </div>
      )}
    </div>
  );
}
