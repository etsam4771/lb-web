import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  BadgeCheckIcon,
  BoltIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  RupeeIcon,
  StarIcon,
} from "@/components/icons";

type Offer = {
  worker: string;
  price: string;
  availability: string;
  rating: string;
  highlight?: boolean;
};

const offers: Offer[] = [
  { worker: "Worker A", price: "₹800", availability: "Available today", rating: "4.8" },
  { worker: "Worker B", price: "₹700", availability: "Available tomorrow", rating: "4.6" },
  { worker: "Worker C", price: "₹900", availability: "Available today", rating: "4.9", highlight: true },
];

export function JobMarketplace() {
  return (
    <section
      aria-label="Job marketplace with worker responses"
      className="bg-slate-50 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Job marketplace"
          title="Post a Job. Let Skilled Workers Respond."
          description="Describe the work you need and allow suitable workers to respond with their availability and offers. Review the responses and choose the worker that works best for you."
        />

        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
          <Reveal>
            <article className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-lift sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-14 size-44 rounded-full bg-brand-500/20"
              />
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-200">
                Sample Job Posting
              </p>
              <h3 className="mt-4 font-display text-2xl font-extrabold">
                Need an Electrician
              </h3>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Location</dt>
                  <MapPinIcon width={18} height={18} className="mt-0.5 shrink-0 text-brand-300" />
                  <dd className="text-slate-200">Patna, Bihar</dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Job</dt>
                  <BoltIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-400" />
                  <dd className="text-slate-200">
                    Ceiling fan installation and wiring check.
                  </dd>
                </div>
              </dl>
              <p className="mt-6 rounded-2xl bg-white/5 p-4 text-xs leading-relaxed text-slate-300">
                Worker responses below are examples. Actual pricing is agreed
                directly between customers and workers.
              </p>
            </article>
          </Reveal>

          <div className="flex flex-col gap-4">
            {offers.map((offer, i) => (
              <Reveal key={offer.worker} delay={i * 100}>
                <article
                  className={`flex flex-wrap items-center gap-4 rounded-3xl border bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:flex-nowrap sm:gap-6 ${
                    offer.highlight ? "border-brand-300 ring-2 ring-brand-100" : "border-slate-100"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 font-display text-lg font-extrabold text-brand-700">
                      {offer.worker.replace("Worker ", "W")}
                    </div>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 font-display text-base font-bold text-slate-900">
                        {offer.worker}
                        {offer.highlight && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                            <BadgeCheckIcon width={12} height={12} />
                            Popular
                          </span>
                        )}
                      </p>
                      <p className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                          <StarIcon width={13} height={13} className="text-accent-500" />
                          {offer.rating}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon width={13} height={13} />
                          {offer.availability}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="inline-flex items-center gap-1 font-display text-2xl font-extrabold text-brand-700">
                    <RupeeIcon width={20} height={20} />
                    {offer.price.replace("₹", "")}
                  </p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={320}>
              <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <CheckIcon width={18} height={18} />
                </span>
                <p className="font-display text-sm font-bold text-brand-900">
                  Choose the right worker for you.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}