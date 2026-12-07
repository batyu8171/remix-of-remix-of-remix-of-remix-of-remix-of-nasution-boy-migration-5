import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  CircleHelp,
  Clock,
  Eye,
  Gift,
  Images,
  MessageCircle,
  PlayCircle,
  TicketPercent,
  UtensilsCrossed,
} from "lucide-react";
import type { CSSProperties } from "react";

import { CAMPAIGN } from "@/components/campaign-banner";
import { LinkBioMock } from "@/components/link-bio-mock";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { LINK_BIO_TERMS } from "@/lib/link-bio-terms";

const TITLE = "Campaign Review bareng Tion — Nasution Boy";
const DESCRIPTION =
  "Ikut campaign Review bareng Tion: usahamu direview dan dapat bonus link bio keren. Lihat contoh link bio-nya di sini.";

export const Route = createFileRoute("/campaign")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CampaignPage,
});

const LINK_BIO_FEATURES = [
  {
    icon: UtensilsCrossed,
    title: "Menu berfoto dan harga",
    description: "Pelanggan melihat menu lengkap dengan foto, harga, dan tanda menu terlaris.",
  },
  {
    icon: MessageCircle,
    title: "Pesan dan reservasi",
    description: "Tombol WhatsApp, reservasi meja, dan pesan antar tinggal diketuk.",
  },
  {
    icon: TicketPercent,
    title: "Promo dan kode voucher",
    description: "Promo minggu ini tampil paling atas, kodenya bisa disalin sekali ketuk.",
  },
  {
    icon: Clock,
    title: "Jam buka otomatis",
    description: "Tanda buka atau tutup berubah sendiri, plus petunjuk arah ke lokasi.",
  },
  {
    icon: PlayCircle,
    title: "Video review ikut tampil",
    description: "Hasil review bareng Tion terpasang, jadi pengunjung langsung percaya.",
  },
  {
    icon: Images,
    title: "Galeri dan ulasan",
    description: "Foto tempat, foto menu, dan kata pelanggan dalam satu halaman.",
  },
  {
    icon: CircleHelp,
    title: "Tanya jawab",
    description: "Pertanyaan yang sering ditanya sudah terjawab tanpa perlu chat.",
  },
  {
    icon: BellRing,
    title: "Kumpulkan nomor pelanggan",
    description: "Pengunjung bisa minta dikabari promo, jadi mereka datang lagi.",
  },
];

const JOIN_STEPS = [
  { title: "Daftar", description: "Isi formulir kerja sama, lalu kirim lewat DM Instagram." },
  { title: "Review", description: "Tion datang, mencoba, dan menceritakan usahamu dalam video." },
  { title: "Terima bonus", description: "Link bio usahamu dibuatkan dan siap dipasang di profil." },
];

function CampaignPage() {
  return (
    <SiteShell>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground" aria-labelledby="campaign-page-title">
        <div
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-bronze/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12 lg:px-8 lg:py-16">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-bronze-soft px-3 py-1 text-xs font-bold uppercase text-ink">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Campaign
            </p>
            <h1 id="campaign-page-title" className="creator-section-heading mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              {CAMPAIGN.name},
              <br />
              <span className="italic text-bronze-soft">{CAMPAIGN.bonus}.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 opacity-80 sm:text-base">
              Usahamu saya datangi, saya coba, lalu saya ceritakan dalam video. Sebagai bonus, kamu dapat link bio
              seperti contoh ini untuk dipasang di profil Instagram dan TikTok usahamu.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link to="/kerja-sama" hash="formulir">
                  Daftar campaign <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-ink-foreground/40 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground sm:w-auto"
              >
                <Link to="/contoh-link-bio">
                  <Eye /> Lihat contoh link bio
                </Link>
              </Button>
            </div>
          </div>

          <div className="creator-reveal relative mx-auto w-full max-w-[17rem] md:mx-0">
            <LinkBioMock />
            {/* The phone is a picture, so the button sits on top of it rather than inside it. */}
            <div className="pointer-events-none absolute inset-x-2 bottom-2 flex justify-center rounded-b-[1.75rem] bg-linear-to-t from-ink via-ink/80 to-transparent px-3 pb-5 pt-16">
              <Button asChild variant="bronze" className="pointer-events-auto rounded-full shadow-lg">
                <Link to="/contoh-link-bio">
                  <Eye /> Lihat contohnya
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="linkbio-title">
        <p className="text-xs font-semibold uppercase text-primary">Bonus link bio</p>
        <h2 id="linkbio-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
          Bukan sekadar daftar tautan, <span className="italic text-primary">tapi etalase usahamu.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Fitur lengkap yang biasanya berbayar di layanan link bio, di sini jadi bonus campaign.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {LINK_BIO_FEATURES.map((item, i) => (
            <li
              key={item.title}
              style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
              className="creator-reveal rounded-2xl border border-border bg-card p-5"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary" aria-hidden="true">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-sans text-base font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-10 lg:px-8 lg:pb-14" aria-labelledby="terms-title">
        <div className="creator-reveal rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase text-primary">Ketentuan link bio</p>
          <h2 id="terms-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
            Yang kamu dapat, <span className="italic text-primary">jelas dari awal.</span>
          </h2>
          <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {LINK_BIO_TERMS.map((term) => (
              <li key={term.title} className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary" aria-hidden="true">
                  <term.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold">{term.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{term.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/60" aria-labelledby="join-title">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
          <p className="text-xs font-semibold uppercase text-primary">Cara ikut</p>
          <h2 id="join-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
            Tiga langkah, <span className="italic text-primary">langsung jalan.</span>
          </h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
            {JOIN_STEPS.map((step, i) => (
              <li
                key={step.title}
                style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
                className="creator-reveal flex items-start gap-4 rounded-2xl bg-card p-5"
              >
                <span className="font-display text-4xl leading-none text-primary" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <Button asChild size="lg" className="mt-6 w-full sm:w-auto">
            <Link to="/kerja-sama" hash="formulir">
              Daftar campaign <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}
