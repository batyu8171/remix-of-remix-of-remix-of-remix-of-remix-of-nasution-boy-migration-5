import type { CSSProperties } from "react";
import { ArrowUpRight, Handshake, Megaphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAREER_START_YEAR, TEAM_SIZE, yearsOfExperience } from "@/lib/experience";

const EXPERTISE = [
  {
    icon: Sparkles,
    title: "Branding",
    description: "Membangun citra usaha yang jelas, konsisten, dan mudah diingat.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    description: "Menyusun cara promosi yang tepat sasaran, bukan sekadar ramai.",
  },
  {
    icon: Handshake,
    title: "Kerja sama",
    description: "Bersama tim, mendampingi usahamu dari ide awal sampai hasilnya terasa.",
  },
];

export function AboutSection({ contactUrl }: { contactUrl: string }) {
  const years = yearsOfExperience();

  return (
    <section id="tentang" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:px-8 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase text-bronze">Tentang saya</p>
          <h2 id="about-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-4xl">
            Lebih dari sekadar <span className="italic text-bronze">content creator.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 opacity-85 sm:text-base">
            Sejak {CAREER_START_YEAR}, saya tidak hanya membuat konten. Saya mendalami ilmu bisnis dan branding, dengan
            fokus khusus pada marketing, agar setiap karya bukan hanya enak ditonton, tetapi juga membawa hasil nyata
            bagi usaha.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 opacity-85 sm:text-base">
            Punya usaha yang ingin lebih dikenal? Mari bekerja sama. Saya tidak bekerja sendiri: ada lebih dari{" "}
            {TEAM_SIZE} anggota tim yang siap membantu usahamu tampil lebih baik dan lebih dipercaya.
          </p>
          <Button asChild variant="bronze" size="hero" className="mt-6">
            <a href={contactUrl} target="_blank" rel="noreferrer">
              Ngobrol soal usahamu <ArrowUpRight />
            </a>
          </Button>
        </div>

        <div className="creator-reveal rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 p-5 sm:p-7">
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dd className="font-display text-5xl leading-none text-bronze sm:text-6xl">{years}</dd>
              <dt className="mt-2 text-sm leading-5">
                <span className="block font-semibold">tahun pengalaman</span>
                <span className="block opacity-70">{CAREER_START_YEAR} – sekarang</span>
              </dt>
            </div>
            <div className="border-l border-ink-foreground/15 pl-4">
              <dd className="font-display text-5xl leading-none text-bronze sm:text-6xl">{TEAM_SIZE}+</dd>
              <dt className="mt-2 text-sm leading-5">
                <span className="block font-semibold">anggota tim</span>
                <span className="block opacity-70">siap bantu usahamu</span>
              </dt>
            </div>
          </dl>
          <ul className="mt-6 divide-y divide-ink-foreground/15 border-t border-ink-foreground/15">
            {EXPERTISE.map((item, i) => (
              <li
                key={item.title}
                style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
                className="creator-reveal flex items-start gap-3 py-4 last:pb-0"
              >
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold sm:text-base">{item.title}</h3>
                  <p className="mt-0.5 text-sm leading-6 opacity-75">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
