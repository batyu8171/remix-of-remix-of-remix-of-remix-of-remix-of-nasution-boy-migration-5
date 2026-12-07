import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle, Play, UtensilsCrossed } from "lucide-react";
import { useEffect, useState } from "react";

import kulinerIllustration from "@/assets/local/illustration-kuliner.webp";
import { CAMPAIGN } from "@/components/campaign-banner";
import { LINK_BIO_SAMPLE } from "@/components/link-bio-mock";
import { InstagramIcon, TikTokIcon } from "@/components/social-icons";
import { REVIEW_REELS } from "@/data/review-reels";

const TITLE = `Contoh link bio ${LINK_BIO_SAMPLE.name} — Nasution Boy`;
const DESCRIPTION =
  "Contoh link bio yang jadi bonus campaign Review bareng Tion: tombol pesan, menu, petunjuk arah, dan video review dalam satu halaman.";

export const Route = createFileRoute("/contoh-link-bio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LinkBioSamplePage,
});

/** Sample menu for the made-up business; names and prices are illustration only. */
const SAMPLE_MENU = [
  { name: "Kopi susu Karsa", note: "Gula aren, es", price: "18k" },
  { name: "Americano", note: "Panas atau es", price: "15k" },
  { name: "Roti bakar cokelat keju", note: "Porsi berdua", price: "22k" },
  { name: "Kentang goreng", note: "Saus sambal bawang", price: "17k" },
];

/** What each sample button would do on a real business's page; shown instead of opening a made-up contact. */
const DEMO_NOTES = {
  whatsapp: "Di link bio usahamu, tombol ini langsung membuka WhatsApp usahamu.",
  maps: "Di link bio usahamu, tombol ini membuka lokasi usahamu di Google Maps.",
  instagram: "Di link bio usahamu, tombol ini membuka Instagram usahamu.",
  tiktok: "Di link bio usahamu, tombol ini membuka TikTok usahamu.",
} as const;

const SAMPLE_REEL = REVIEW_REELS.find((reel) => reel.category === "Kuliner & Kafe");

const ROW_BUTTON =
  "flex min-h-13 w-full items-center gap-3 rounded-full px-5 text-left text-sm font-semibold transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none";

function LinkBioSamplePage() {
  const [note, setNote] = useState("");

  // This page sits outside SiteShell, so it resets the scroll position itself when opened from mid-page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-secondary/70">
      <a href="#konten-utama" className="creator-skip-link">
        Lompat ke konten utama
      </a>
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Link to="/campaign" className="inline-flex min-h-9 items-center gap-1.5 font-semibold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali
          </Link>
          <p className="min-w-0 text-right opacity-80">Contoh link bio · nama usaha hanya ilustrasi</p>
        </div>
      </header>

      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-md flex-1 px-4 pb-10 pt-4">
        <div className="overflow-hidden rounded-[2rem] bg-background shadow-xl">
          <div className="h-28 bg-linear-to-br from-primary via-bronze to-primary" aria-hidden="true" />
          <div className="-mt-14 px-5 pb-7 text-center">
            <div className="mx-auto grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-background bg-secondary">
              <img src={kulinerIllustration} alt="" width={80} height={80} className="h-20 w-20 object-contain" />
            </div>
            <h1 className="mt-3 font-logo text-3xl font-bold leading-tight">{LINK_BIO_SAMPLE.name}</h1>
            <p className="text-sm font-semibold text-primary">{LINK_BIO_SAMPLE.handle}</p>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{LINK_BIO_SAMPLE.tagline}</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium">
              <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> {LINK_BIO_SAMPLE.hours}
            </p>

            <div className="mt-6 grid gap-3">
              <button
                type="button"
                onClick={() => setNote(DEMO_NOTES.whatsapp)}
                className={`${ROW_BUTTON} bg-primary text-primary-foreground shadow-md`}
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">Pesan lewat WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              </button>
              <a href="#menu" className={`${ROW_BUTTON} border border-border bg-card`}>
                <UtensilsCrossed className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 flex-1">Lihat menu &amp; harga</span>
              </a>
              <button
                type="button"
                onClick={() => setNote(DEMO_NOTES.maps)}
                className={`${ROW_BUTTON} border border-border bg-card`}
              >
                <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 flex-1">Petunjuk arah ke lokasi</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
              </button>
            </div>

            <p
              role="status"
              className={`mt-3 rounded-2xl bg-secondary px-4 py-3 text-left text-xs leading-5 ${note ? "" : "hidden"}`}
            >
              {note}
            </p>

            {SAMPLE_REEL && (
              <a
                href={SAMPLE_REEL.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center gap-4 rounded-3xl bg-ink p-3 text-left text-ink-foreground"
              >
                <span className="relative block h-28 w-20 shrink-0 overflow-hidden rounded-2xl bg-primary">
                  <img
                    src={SAMPLE_REEL.coverThumb}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-ink/30">
                    <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6875rem] font-bold uppercase text-bronze-soft">{CAMPAIGN.name}</span>
                  <span className="mt-1 block text-base font-semibold leading-snug">Tonton video review-nya</span>
                  <span className="mt-1 block text-xs leading-5 opacity-75">
                    Contoh: review Tion untuk {SAMPLE_REEL.title}.
                  </span>
                </span>
              </a>
            )}

            <section id="menu" className="mt-7 scroll-mt-4 text-left" aria-labelledby="menu-title">
              <h2 id="menu-title" className="font-sans text-xs font-bold uppercase text-primary">
                Menu favorit
              </h2>
              <ul className="mt-3 divide-y divide-border rounded-3xl border border-border bg-card px-4">
                {SAMPLE_MENU.map((item) => (
                  <li key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3.5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.note}</p>
                    </div>
                    <p className="font-display text-xl leading-none text-primary">{item.price}</p>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-7 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setNote(DEMO_NOTES.instagram)}
                aria-label="Instagram"
                className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary"
              >
                <InstagramIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setNote(DEMO_NOTES.tiktok)}
                aria-label="TikTok"
                className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary"
              >
                <TikTokIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-3xl bg-ink p-5 text-center text-ink-foreground">
          <p className="text-sm leading-6">Mau link bio seperti ini untuk usahamu?</p>
          <Link
            to="/kerja-sama"
            hash="formulir"
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-bronze-soft px-5 text-sm font-semibold text-ink"
          >
            Daftar campaign <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}
