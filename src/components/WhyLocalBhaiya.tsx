import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  ChatIcon,
  CompassIcon,
  EyeIcon,
  GiftIcon,
  HandshakeIcon,
  LayersIcon,
} from "@/components/icons";
import type { ComponentType, SVGProps } from "react";

type Feature = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const features: Feature[] = [
  {
    title: "Local First",
    description: "Discover people and opportunities around your area.",
    icon: CompassIcon,
  },
  {
    title: "More Choice",
    description: "Compare multiple workers and offers before deciding.",
    icon: LayersIcon,
  },
  {
    title: "Direct Connection",
    description: "Talk directly with the people involved in the job.",
    icon: ChatIcon,
  },
  {
    title: "Transparent Decisions",
    description: "Review profiles, ratings, availability, and offers.",
    icon: EyeIcon,
  },
  {
    title: "Built for Everyone",
    description: "Simple enough for everyday users and local professionals.",
    icon: HandshakeIcon,
  },
  {
    title: "Free to Connect",
    description: "LocalBhaiya provides the marketplace for free connections.",
    icon: GiftIcon,
  },
];

export function WhyLocalBhaiya() {
  return (
    <section id="about" aria-label="Why LocalBhaiya" className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The difference"
          title="Why LocalBhaiya?"
          description="A local marketplace that keeps things simple, transparent, and free to connect."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, i) => (
            <Reveal as="li" key={feature.title} delay={(i % 3) * 100} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <feature.icon width={24} height={24} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}