import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  BadgeCheckIcon,
  EyeIcon,
  FlagIcon,
  MessageIcon,
  ShieldIcon,
  UsersIcon,
} from "@/components/icons";
import type { ComponentType, SVGProps } from "react";

type Item = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const items: Item[] = [
  {
    title: "User profiles",
    description: "Workers build profiles with skills, experience, and location.",
    icon: UsersIcon,
  },
  {
    title: "Ratings and reviews",
    description: "Read what other customers have shared after completed jobs.",
    icon: BadgeCheckIcon,
  },
  {
    title: "Clear job information",
    description: "Post and review requirements with clear details about the work.",
    icon: EyeIcon,
  },
  {
    title: "Direct communication",
    description: "Discuss everything directly before you commit to a job.",
    icon: MessageIcon,
  },
  {
    title: "Report inappropriate activity",
    description: "Flag profiles, messages, or posts that don't belong here.",
    icon: FlagIcon,
  },
  {
    title: "Community-focused marketplace",
    description: "A platform built on trust, transparency, and local connections.",
    icon: ShieldIcon,
  },
];

export function TrustSafety() {
  return (
    <section aria-label="Trust and safety" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Trust & safety"
              title="Connect With Confidence"
              description="LocalBhaiya is a connection platform. Every interaction happens between real people in your community — here's what we encourage."
            />
            <Reveal delay={140}>
              <div className="mt-6 rounded-2xl border border-accent-200 bg-accent-50 p-5 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">A practical tip:</strong>{" "}
                Check worker profiles, ratings, reviews, and other available
                information before making your decision. Discuss the work,
                pricing, and expectations directly with the worker.
              </div>
            </Reveal>
            <Reveal delay={200}>
              <Link
                href="/child-safety"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-5 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100"
              >
                <ShieldIcon width={16} height={16} />
                Child Safety Standards
              </Link>
            </Reveal>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 90} className="h-full">
                <article className="flex h-full items-start gap-4 rounded-3xl border border-slate-100 bg-slate-50/60 p-5 transition-all duration-300 hover:border-brand-200 hover:bg-white hover:shadow-soft">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
                    <item.icon width={22} height={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}