import { createFileRoute, Link } from "@tanstack/react-router";
import { type CSSProperties, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, AtSign, Handshake, Images } from "lucide-react";

import heroVideo from "@/assets/local/hero-mie-tumpah.mp4";
import heroPoster from "@/assets/local/hero-mie-tumpah-poster.webp";
import kulinerIllustration from "@/assets/local/illustration-kuliner.webp";
import penginapanIllustration from "@/assets/local/illustration-penginapan.webp";
import umkmIllustration from "@/assets/local/illustration-umkm.webp";
import wisataIllustration from "@/assets/local/illustration-wisata.webp";
import { AboutSection } from "@/components/about-section";
import { ReelCard } from "@/components/review-browser";
import { ReviewCategoryMarquee } from "@/components/review-category-marquee";
import { SiteHeader, SiteShell } from "@/components/site-shell";
import { InstagramIcon, TikTokIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { REVIEW_REELS } from "@/data/review-reels";
import { IG_CHANNEL_URL, IG_DM_URL, IG_PROFILE_URL, THREADS_URL, TIKTOK_URL } from "@/lib/site-links";

/** Places visitors are invited to follow; both cards share one layout so they stay the same size. */
const FOLLOW_LINKS = [
  {
    eyebrow: "Saluran Instagram",
    lead: "Gabung",
    name: "Tion Daily.",
    description: "Kabar dan cerita harian dari saya, langsung masuk ke Instagram kamu.",
    cta: "Gabung sekarang",
    url: IG_CHANNEL_URL,
    icon: InstagramIcon,
    tone: "bg-primary text-primary-foreground",
    iconTone: "bg-primary-foreground/15",
    buttonVariant: "secondary",
  },
  {
    eyebrow: "Threads",
    lead: "Ikuti",
    name: "@nasutionboy.",
    description: "Obrolan singkat dan pikiran sehari-hari saya di Threads.",
    cta: "Ikuti di Threads",
    url: THREADS_URL,
    icon: AtSign,
    tone: "border border-border bg-card text-card-foreground",
    iconTone: "bg-secondary text-primary",
    buttonVariant: "default",
  },
] as const;

const REVIEW_CATEGORIES = [
  {
    title: "Kuliner & Kafe",
    description: "Rasa lokal & tempat ngopi.",
    image: kulinerIllustration,
  },
  {
    title: "Tempat Wisata",
    description: "Alam & destinasi liburan.",
    image: wisataIllustration,
  },
  {
    title: "Hotel & Penginapan",
    description: "Hotel, villa & glamping.",
    image: penginapanIllustration,
  },
  {
    title: "Produk & UMKM",
    description: "Produk lokal & usaha pilihan.",
    image: umkmIllustration,
  },
];

// The home page only previews the newest reviews; the full list lives on /review.
const LATEST_REELS = REVIEW_REELS.slice(0, 8);

const SHORTCUTS = [
  {
    to: "/galeri",
    icon: Images,
    title: "Galeri foto",
    description: "Potret saya di berbagai tempat dan momen.",
  },
  {
    to: "/kerja-sama",
    icon: Handshake,
    title: "Kerja sama brand",
    description: "Format konten, keunggulan, dan formulir pengajuan.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        name: "description",
        content:
          "Jalan, cobain, terus ceritain apa adanya. Review kuliner, wisata, penginapan & UMKM se-Jawa Barat.",
      },
      { property: "og:title", content: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        property: "og:description",
        content:
          "Jalan, cobain, terus ceritain apa adanya. Review kuliner, wisata, penginapan & UMKM se-Jawa Barat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    // Autoplay is skipped for visitors who ask for reduced motion; the poster stays.
    const video = heroVideoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    if (!("IntersectionObserver" in window)) return;
    // Stop decoding the banner video once it is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <SiteShell overlayHeader>
      <section className="creator-hero relative isolate overflow-hidden bg-ink text-ink-foreground">
        <video
          ref={heroVideoRef}
          src={heroVideo}
          poster={heroPoster}
          width={1280}
          height={720}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video semangkuk mie kuning yang tumpah melayang keluar dari mangkuk"
          className="creator-hero-image absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="creator-hero-overlay absolute inset-0 -z-10" />
        <div className="creator-hero-light pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

        <SiteHeader overlay />

        <div
          id="konten-utama"
          tabIndex={-1}
          className="creator-hero-content mx-auto max-w-6xl px-6 pb-8 pt-8 min-[400px]:pb-16 min-[400px]:pt-14 sm:pb-24 sm:pt-24 lg:px-8"
        >
          <h1 className="whitespace-nowrap font-logo text-5xl font-bold leading-none min-[400px]:text-6xl sm:text-8xl">
            <span className="creator-wordmark">Nasution Boy</span><span className="text-bronze">.</span>
          </h1>
          <p className="mt-6 max-w-lg font-display text-3xl leading-tight sm:text-4xl">
            Jalan, cobain, terus ceritain
            <br className="hidden sm:block" /> apa adanya.
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed opacity-85">
            Review kuliner, wisata, penginapan &amp; UMKM se-Jawa Barat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="bronze" size="hero">
              <Link to="/kerja-sama">
                Ajak kerja sama <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="hero">
              <Link to="/review">
                Jelajahi review <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <div className="border-t border-ink-foreground/20 bg-ink/75">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
            <p className="text-xs opacity-75">Kuliner. Wisata. Penginapan. Produk lokal.</p>
            <div className="flex gap-5">
              <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <TikTokIcon className="h-4 w-4" /> TikTok <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a href={IG_PROFILE_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <InstagramIcon className="h-4 w-4" /> Instagram <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="review-title">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="review-title" className="creator-section-heading text-2xl leading-tight sm:text-3xl">
            Yang saya <span className="italic text-primary">review.</span>
          </h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Pilihan tempat dan produk di Jawa Barat, dicoba langsung dan diceritakan apa adanya.
          </p>
        </div>

        <ReviewCategoryMarquee categories={REVIEW_CATEGORIES} />

        <div className="mt-8 flex items-end justify-between gap-4 border-t border-border pt-6">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Review terbaru</p>
            <h3 className="creator-section-heading mt-2 text-xl leading-tight sm:text-2xl">
              Cerita terbaru, <span className="italic text-primary">langsung dari lokasi.</span>
            </h3>
          </div>
          <Link to="/review" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Lihat semua <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="creator-slider creator-review-slider mt-4"
          role="region"
          aria-label="Review terbaru, geser untuk melihat lebih banyak"
          tabIndex={0}
        >
          {LATEST_REELS.map((reel) => (
            <ReelCard
              key={reel.url}
              reel={reel}
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 32vw, 44vw"
              className="creator-slide basis-[44%] sm:basis-[32%] lg:basis-[23%]"
            />
          ))}
        </div>
      </section>

      <AboutSection contactUrl={IG_DM_URL} />

      <section className="mx-auto max-w-6xl px-6 pt-10 lg:px-8 lg:pt-14" aria-labelledby="follow-title">
        <h2 id="follow-title" className="sr-only">
          Ikuti Nasution Boy
        </h2>
        <ul className="grid gap-3 md:grid-cols-2 md:gap-4">
          {FOLLOW_LINKS.map((item, i) => (
            <li
              key={item.url}
              style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
              className={`creator-reveal flex flex-col gap-5 rounded-2xl p-6 sm:p-7 ${item.tone}`}
            >
              <div className="flex min-w-0 flex-1 items-start gap-4">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${item.iconTone}`} aria-hidden="true">
                  <item.icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase opacity-80">{item.eyebrow}</p>
                  <h3 className="creator-section-heading mt-1 text-2xl leading-tight sm:text-3xl">
                    {item.lead} <span className="italic">{item.name}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-6 opacity-90">{item.description}</p>
                </div>
              </div>
              <Button asChild size="lg" variant={item.buttonVariant} className="w-full">
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.cta} <ArrowUpRight />
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="shortcut-title">
        <h2 id="shortcut-title" className="creator-section-heading text-2xl leading-tight sm:text-3xl">
          Jelajahi <span className="italic text-primary">lebih jauh.</span>
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {SHORTCUTS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="creator-shortcut flex items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-base font-semibold">{item.title}</span>
                  <span className="mt-0.5 block text-sm leading-5 text-muted-foreground">{item.description}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
