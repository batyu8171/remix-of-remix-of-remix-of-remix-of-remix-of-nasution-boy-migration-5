import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Flame, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logoKopiKarsa from "@/assets/local/linkbio/logo-kopi-karsa.webp";
import photoAmericano from "@/assets/local/linkbio/americano.webp";
import photoCover from "@/assets/local/linkbio/cover.webp";
import cupPoster from "@/assets/local/linkbio/cup-poster.webp";
import photoKentang from "@/assets/local/linkbio/kentang.webp";
import photoKopi from "@/assets/local/linkbio/kopi.webp";
import photoRoti from "@/assets/local/linkbio/roti.webp";
import { LINK_BIO_SAMPLE } from "@/components/link-bio-mock";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TITLE = `Contoh buku menu digital ${LINK_BIO_SAMPLE.name} — Nasution Boy`;
const DESCRIPTION =
  "Contoh buku menu digital bonus campaign Review bareng Tion: menu berfoto bergaya poster yang bisa dibalik per halaman langsung dari HP.";

export const Route = createFileRoute("/contoh-buku-menu")({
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
  component: MenuBookPage,
});

/** Made-up sample business: every name and price below is illustration only. */
type Dish = { name: string; note: string; price: string; photo?: string; hot?: true };
type MenuPage = { id: string; tab: string; title: string; subtitle: string; dishes: Dish[]; extras?: { name: string; price: string }[] };

const MENU_PAGES: MenuPage[] = [
  {
    id: "kopi",
    tab: "Kopi",
    title: "Kopi andalan",
    subtitle: "Diseduh dari biji sangrai sendiri",
    dishes: [
      { name: "Kopi susu Karsa", note: "Gula aren, es", price: "18k", photo: photoKopi, hot: true },
      { name: "Americano", note: "Panas atau es", price: "15k", photo: photoAmericano },
    ],
    extras: [
      { name: "Cappuccino", price: "22k" },
      { name: "Caffe latte", price: "22k" },
      { name: "Kopi tubruk", price: "12k" },
      { name: "V60 manual brew", price: "25k" },
    ],
  },
  {
    id: "camilan",
    tab: "Camilan",
    title: "Teman ngopi",
    subtitle: "Pas buat berdua",
    dishes: [
      { name: "Roti bakar cokelat keju", note: "Porsi berdua", price: "22k", photo: photoRoti, hot: true },
      { name: "Kentang goreng", note: "Sambal bawang", price: "17k", photo: photoKentang },
    ],
    extras: [
      { name: "Pisang goreng madu", price: "15k" },
      { name: "Cireng rujak", price: "14k" },
      { name: "Mendoan hangat", price: "14k" },
    ],
  },
  {
    id: "non-kopi",
    tab: "Non-kopi",
    title: "Bukan kopi",
    subtitle: "Segar buat yang tidak ngopi",
    dishes: [{ name: "Signature cup", note: "Cokelat susu karamel", price: "24k", photo: cupPoster }],
    extras: [
      { name: "Matcha latte", price: "24k" },
      { name: "Cokelat Karsa", price: "22k" },
      { name: "Teh tarik", price: "15k" },
      { name: "Es teh leci", price: "18k" },
      { name: "Lemon tea", price: "15k" },
    ],
  },
  {
    id: "paket",
    tab: "Paket",
    title: "Paket berdua",
    subtitle: "Hemat buat nongkrong",
    dishes: [{ name: "2 kopi susu + roti bakar", note: "Setiap hari, sepanjang jam buka", price: "50k", photo: photoCover, hot: true }],
    extras: [
      { name: "Paket kerja: americano + kentang", price: "30k" },
      { name: "Paket keluarga: 4 minuman + 2 camilan", price: "110k" },
    ],
  },
];

/** Slight tilts give the price stickers and labels their hand-placed, playful look. */
const TILTS = ["-rotate-3", "rotate-2", "-rotate-2", "rotate-3"] as const;

function MenuBookPage() {
  const bookRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  // This page sits outside SiteShell, so it resets the scroll position itself when opened from mid-page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // The highlighted tab follows whichever page is mostly in view, whether turned by swipe, tab or arrow.
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset["page"] ?? 0));
        }
      },
      { root: book, threshold: 0.6 },
    );
    book.querySelectorAll("[data-page]").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const book = bookRef.current;
    const page = book?.querySelector<HTMLElement>(`[data-page="${index}"]`);
    if (!book || !page) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    book.scrollTo({ left: page.offsetLeft - book.offsetLeft, behavior: smooth ? "smooth" : "instant" });
    setCurrent(index);
  };

  return (
    <div className="creator-menu-grid flex min-h-dvh flex-col text-menu-paper">
      <a href="#konten-utama" className="creator-skip-link">
        Lompat ke konten utama
      </a>
      <header className="bg-menu-blue-deep">
        <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Link to="/campaign" className="inline-flex min-h-9 items-center gap-1.5 font-semibold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali
          </Link>
          <p className="min-w-0 text-right opacity-80">Contoh buku menu digital</p>
        </div>
      </header>

      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-md flex-1 pb-10 pt-6">
        <div className="flex items-center gap-3 px-4">
          <img
            src={logoKopiKarsa}
            alt={`Logo ${LINK_BIO_SAMPLE.name}`}
            width={320}
            height={320}
            fetchPriority="high"
            className="h-16 w-16 shrink-0 rounded-full border-4 border-menu-paper bg-menu-paper object-cover shadow-lg"
          />
          <div className="min-w-0">
            <p className="font-logo text-sm font-semibold opacity-90">Halo, selamat datang!</p>
            <h1 className="font-logo text-4xl font-extrabold leading-none">{LINK_BIO_SAMPLE.name}</h1>
          </div>
        </div>

        <nav aria-label="Bab menu" className="mt-5 flex gap-2 overflow-x-auto px-4 pb-1">
          {MENU_PAGES.map((page, i) => (
            <button
              key={page.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={current === i ? "page" : undefined}
              className={cn(
                "min-h-9 shrink-0 rounded-full border-2 border-menu-paper px-4 font-logo text-sm font-bold transition-colors",
                current === i ? "bg-menu-paper text-menu-blue" : "bg-transparent text-menu-paper hover:bg-menu-paper/15",
              )}
            >
              {page.tab}
            </button>
          ))}
        </nav>

        <div
          ref={bookRef}
          className="creator-menu-book mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2"
          aria-label="Halaman buku menu, geser untuk membalik"
          role="region"
          tabIndex={0}
        >
          {MENU_PAGES.map((page, i) => (
            <section
              key={page.id}
              data-page={i}
              aria-labelledby={`bab-${page.id}`}
              className="relative w-[88%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border-4 border-menu-paper bg-menu-blue-deep p-5 shadow-2xl"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-menu-red/40 blur-2xl" aria-hidden="true" />
              <p className="relative text-[0.7rem] font-semibold uppercase tracking-wider opacity-80">
                Halaman {i + 1} dari {MENU_PAGES.length}
              </p>
              <h2
                id={`bab-${page.id}`}
                className={cn(
                  "relative mt-2 inline-block rounded-lg bg-menu-red px-4 py-1.5 font-logo text-3xl font-extrabold leading-tight shadow-lg",
                  TILTS[i % TILTS.length],
                )}
              >
                {page.title}
              </h2>
              <p className="relative mt-2 text-sm opacity-90">{page.subtitle}</p>

              <ul className={cn("relative mt-5 grid gap-4", page.dishes.length > 1 && "grid-cols-2")}>
                {page.dishes.map((dish, d) => (
                  <li key={dish.name} className="min-w-0">
                    <div className="relative">
                      {dish.photo && (
                        <img
                          src={dish.photo}
                          alt={dish.name}
                          width={640}
                          height={640}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className={cn(
                            "w-full rounded-2xl border-4 border-menu-paper object-cover",
                            page.dishes.length > 1 ? "aspect-square" : "aspect-[4/3]",
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          "absolute -bottom-3 -right-2 rounded-xl bg-menu-red px-2.5 py-1 font-logo text-xl font-extrabold shadow-lg",
                          TILTS[(d + i + 1) % TILTS.length],
                        )}
                      >
                        {dish.price}
                      </span>
                      {dish.hot && (
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-menu-paper px-2 py-0.5 text-[0.7rem] font-bold text-menu-red">
                          <Flame className="h-3 w-3" aria-hidden="true" /> Terlaris
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-logo text-lg font-bold leading-tight">{dish.name}</h3>
                    <p className="text-xs opacity-80">{dish.note}</p>
                  </li>
                ))}
              </ul>

              {page.extras && (
                <ul className="relative mt-5 space-y-2 rounded-2xl bg-menu-paper p-4 text-menu-blue-deep">
                  {page.extras.map((extra) => (
                    <li key={extra.name} className="flex items-baseline gap-2 text-sm font-semibold">
                      <span className="min-w-0">{extra.name}</span>
                      <span className="flex-1 border-b-2 border-dotted border-menu-blue/40" aria-hidden="true" />
                      <span className="font-logo text-base font-extrabold text-menu-red">{extra.price}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="relative mt-4 text-[0.7rem] opacity-70">Harga belum termasuk pajak · contoh ilustrasi</p>
            </section>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between px-4">
          <Button
            type="button"
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => goTo(Math.max(0, current - 1))}
            disabled={current === 0}
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft />
          </Button>
          <div className="flex gap-1.5" aria-hidden="true">
            {MENU_PAGES.map((page, i) => (
              <span
                key={page.id}
                className={cn("h-2 rounded-full bg-menu-paper transition-all", current === i ? "w-6" : "w-2 opacity-50")}
              />
            ))}
          </div>
          <Button
            type="button"
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => goTo(Math.min(MENU_PAGES.length - 1, current + 1))}
            disabled={current === MENU_PAGES.length - 1}
            aria-label="Halaman berikutnya"
          >
            <ChevronRight />
          </Button>
        </div>

        <div className="mx-4 mt-8 rounded-[1.75rem] border-4 border-menu-paper bg-menu-red p-5 shadow-2xl">
          <p className="inline-flex items-center gap-1.5 font-logo text-sm font-bold">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Bonus campaign
          </p>
          <p className="mt-1 font-logo text-2xl font-extrabold leading-tight">Mau buku menu digital seperti ini?</p>
          <p className="mt-1 text-sm">Warna, foto, dan menunya mengikuti usahamu.</p>
          <Button asChild size="lg" variant="secondary" className="mt-4 w-full rounded-full">
            <Link to="/kerja-sama" hash="formulir">
              Daftar campaign <ArrowRight />
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
