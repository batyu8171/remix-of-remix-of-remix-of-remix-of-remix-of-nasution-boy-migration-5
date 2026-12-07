import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Flame, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import photoBoat from "@/assets/local/bukumenu/boat.webp";
import logoSushiNami from "@/assets/local/bukumenu/logo.webp";
import photoMatcha from "@/assets/local/bukumenu/matcha.webp";
import photoNigiri from "@/assets/local/bukumenu/nigiri.webp";
import photoRamen from "@/assets/local/bukumenu/ramen.webp";
import photoRoll from "@/assets/local/bukumenu/roll.webp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Made-up sample restaurant, so the menu book example differs from the link-bio sample. */
const SAMPLE_NAME = "Sushi Nami";
const TITLE = `Contoh buku menu digital ${SAMPLE_NAME} — Nasution Boy`;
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
    id: "sushi",
    tab: "Sushi",
    title: "Sushi favorit",
    subtitle: "Ikan segar, dibuat saat dipesan",
    dishes: [
      { name: "Salmon nigiri", note: "4 potong", price: "45k", photo: photoNigiri, hot: true },
      { name: "Dragon roll", note: "Alpukat, tobiko, 8 potong", price: "55k", photo: photoRoll },
    ],
    extras: [
      { name: "Tuna nigiri", price: "42k" },
      { name: "California roll", price: "38k" },
      { name: "Salmon mentai roll", price: "49k" },
      { name: "Ebi tempura roll", price: "45k" },
    ],
  },
  {
    id: "ramen",
    tab: "Ramen",
    title: "Ramen hangat",
    subtitle: "Kuah gurih dimasak 12 jam",
    dishes: [{ name: "Chicken ramen", note: "Telur ajitama, nori, daun bawang", price: "48k", photo: photoRamen, hot: true }],
    extras: [
      { name: "Spicy miso ramen", price: "50k" },
      { name: "Chicken katsu don", price: "42k" },
      { name: "Gyoza ayam (5 pcs)", price: "28k" },
    ],
  },
  {
    id: "minuman",
    tab: "Minuman",
    title: "Minuman segar",
    subtitle: "Teman makan sushi",
    dishes: [{ name: "Iced matcha latte", note: "Matcha asli, susu segar", price: "28k", photo: photoMatcha }],
    extras: [
      { name: "Ocha (free refill)", price: "12k" },
      { name: "Yuzu soda", price: "25k" },
      { name: "Lychee tea", price: "22k" },
      { name: "Air mineral", price: "8k" },
    ],
  },
  {
    id: "paket",
    tab: "Paket",
    title: "Sushi boat",
    subtitle: "Buat rame-rame, 3–4 orang",
    dishes: [{ name: "Sushi boat Nami", note: "Nigiri, maki, dan sashimi campur", price: "185k", photo: photoBoat, hot: true }],
    extras: [
      { name: "Paket berdua: 2 roll + 2 ocha", price: "99k" },
      { name: "Paket makan siang: ramen + ocha", price: "52k" },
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

  // The highlighted tab follows whichever page sits under the sticky tab bar while scrolling down.
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset["page"] ?? 0));
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    book.querySelectorAll("[data-page]").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const page = bookRef.current?.querySelector<HTMLElement>(`[data-page="${index}"]`);
    if (!page) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: page.getBoundingClientRect().top + window.scrollY - 72, behavior: smooth ? "smooth" : "instant" });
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
            src={logoSushiNami}
            alt={`Logo ${SAMPLE_NAME}`}
            width={320}
            height={320}
            fetchPriority="high"
            className="h-16 w-16 shrink-0 rounded-full border-4 border-menu-paper bg-menu-paper object-cover shadow-lg"
          />
          <div className="min-w-0">
            <p className="font-logo text-sm font-semibold opacity-90">Irasshaimase, selamat datang!</p>
            <h1 className="font-logo text-4xl font-extrabold leading-none">{SAMPLE_NAME}</h1>
          </div>
        </div>

        <nav aria-label="Bab menu" className="sticky top-0 z-20 mt-5 flex gap-2 overflow-x-auto bg-menu-blue-deep/90 px-4 py-2.5 shadow-lg backdrop-blur">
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
          className="mt-4 flex flex-col gap-6 px-4">
          {MENU_PAGES.map((page, i) => (
            <section
              key={page.id}
              data-page={i}
              aria-labelledby={`bab-${page.id}`}
              className="relative scroll-mt-20 overflow-hidden rounded-[1.75rem] border-4 border-menu-paper bg-menu-blue-deep p-5 shadow-2xl"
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
