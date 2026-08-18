import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteIcon, StarIcon } from "@/components/icons";

const testimonials = [
  {
    quote:
      "Finding a local electrician became much easier. I could compare different options before choosing one.",
    name: "Customer",
    detail: "Posted a requirement in Patna",
    initials: "C",
  },
  {
    quote:
      "LocalBhaiya gives me another way to discover work opportunities near my area.",
    name: "Local Worker",
    detail: "Electrician from Bihar",
    initials: "W",
  },
  {
    quote:
      "I shared what I needed once, and a few nearby workers responded with their availability. Simple and quick.",
    name: "Customer",
    detail: "Home repair in Bihar",
    initials: "C",
  },
];

export function Testimonials() {
  return (
    <section aria-label="What our community says" className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Community voices"
          title="What Our Community Says"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.quote} delay={i * 100} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                <QuoteIcon width={32} height={32} className="text-brand-200" />
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-brand-100 font-display text-sm font-extrabold text-brand-700">
                    {t.initials}
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.detail}</p>
                  </div>
                  <span className="ml-auto flex items-center gap-0.5 text-accent-500">
                    <StarIcon width={14} height={14} />
                    <StarIcon width={14} height={14} />
                    <StarIcon width={14} height={14} />
                    <StarIcon width={14} height={14} />
                    <StarIcon width={14} height={14} />
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300} className="mt-8 text-center">
          <p className="inline-block rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-500">
            Sample testimonials — real community stories will appear here as the
            platform grows.
          </p>
        </Reveal>
      </div>
    </section>
  );
}