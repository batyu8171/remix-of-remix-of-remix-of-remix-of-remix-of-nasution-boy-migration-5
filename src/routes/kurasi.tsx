import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { ReelSuggestForm } from "@/components/reel-suggest-form";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/kurasi")({
  head: () => ({
    meta: [
      { title: "Kurasi Konten — Nasution Boy" },
      { name: "description", content: "Tentukan kategori dan wilayah yang tepat untuk setiap cerita Nasution Boy dari caption dan transkripnya." },
      { property: "og:title", content: "Kurasi Konten — Nasution Boy" },
      { property: "og:description", content: "Tentukan kategori dan wilayah yang tepat untuk setiap cerita Nasution Boy dari caption dan transkripnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KurasiPage,
});

function KurasiPage() {
  return (
    <SiteShell>
        <section
          id="saran-kategori"
          className="scroll-mt-6 border-y border-border bg-secondary"
          aria-labelledby="saran-title"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 lg:grid-cols-[1fr_1.5fr] lg:gap-12 lg:px-8 lg:py-16">
            <div>
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold uppercase text-primary">Kurasi konten</p>
              <h1 id="saran-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
                Kategori & wilayah
                <br />
                <span className="italic text-primary">yang tepat.</span>
              </h1>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                Setiap cerita memiliki tempat dan karakter tersendiri.
              </p>
            </div>
            <div className="creator-reveal min-w-0">
              <ReelSuggestForm />
            </div>
          </div>
        </section>
    </SiteShell>
  );
}
