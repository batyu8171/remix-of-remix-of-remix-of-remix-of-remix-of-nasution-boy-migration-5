import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Gift } from "lucide-react";

import { LinkBioMock } from "@/components/link-bio-mock";
import { Button } from "@/components/ui/button";

/** Campaign name and bonus as worded by the owner; keep both in one place so every page says the same thing. */
export const CAMPAIGN = {
  name: "Review bareng Tion",
  bonus: "bonus link bio keren untuk usaha kamu",
  steps: [
    "Usahamu direview langsung oleh Tion",
    "Videonya tayang di TikTok dan Instagram",
    "Bonus: link bio keren untuk usahamu",
  ],
} as const;

/** "Review bareng Tion" campaign card; `className` sets the band around it so it blends with the page it sits on. */
export function CampaignBanner({ className = "" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="campaign-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="creator-reveal relative isolate grid overflow-hidden rounded-3xl bg-ink text-ink-foreground md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div
            className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-bronze/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="min-w-0 p-6 sm:p-8 lg:p-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-bronze-soft px-3 py-1 text-xs font-bold uppercase text-ink">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Campaign
            </p>
            <h2 id="campaign-title" className="creator-section-heading mt-4 text-3xl leading-tight sm:text-4xl">
              {CAMPAIGN.name},
              <br />
              <span className="italic text-bronze-soft">{CAMPAIGN.bonus}.</span>
            </h2>
            <ul className="mt-5 grid gap-2.5 text-sm leading-6">
              {CAMPAIGN.steps.map((step) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bronze-soft text-ink" aria-hidden="true">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="opacity-90">{step}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="secondary" className="mt-6 w-full sm:w-auto">
              <Link to="/campaign">
                Ikut campaign <ArrowRight />
              </Link>
            </Button>
          </div>

          {/* The example peeks out of the card's bottom edge, so only its top half shows here. */}
          <div className="relative mx-auto h-56 w-full max-w-[17rem] overflow-hidden px-2 md:mx-0 md:mr-10 md:h-80 md:w-64 md:self-end md:px-0 lg:mr-14" aria-hidden="true">
            <LinkBioMock decorative />
          </div>
        </div>
      </div>
    </section>
  );
}
