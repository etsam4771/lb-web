import { Reveal } from "@/components/ui/Reveal";
import {
  ChatIcon,
  CompassIcon,
  GiftIcon,
  LayersIcon,
} from "@/components/icons";

const benefits = [
  {
    title: "Local Connections",
    description: "Find workers and opportunities in your area.",
    icon: CompassIcon,
  },
  {
    title: "Multiple Choices",
    description: "Compare suitable workers and offers.",
    icon: LayersIcon,
  },
  {
    title: "Direct Communication",
    description: "Discuss requirements directly with workers.",
    icon: ChatIcon,
  },
  {
    title: "Free Marketplace",
    description: "Joining and connecting through the platform is free.",
    icon: GiftIcon,
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Why use LocalBhaiya" className="border-y border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8 lg:py-14">
        {benefits.map((benefit, i) => (
          <Reveal key={benefit.title} delay={i * 90} className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <benefit.icon width={24} height={24} />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {benefit.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}