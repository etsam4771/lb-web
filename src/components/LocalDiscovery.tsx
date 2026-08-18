import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  BadgeCheckIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/icons";

type WorkerCardProps = {
  name: string;
  role: string;
  rating: string;
  experience: string;
  distance: string;
};

const workers: WorkerCardProps[] = [
  { name: "Rahul Kumar", role: "Electrician", rating: "4.8", experience: "5+ years experience", distance: "2.4 km away" },
  { name: "Amit Kumar", role: "Plumber", rating: "4.7", experience: "8+ years experience", distance: "3.1 km away" },
];

export function LocalDiscovery() {
  return (
    <section
      aria-label="Skilled people right around you"
      className="overflow-hidden bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Local discovery"
          title="Skilled People. Right Around You."
          description="LocalBhaiya helps you discover service providers and work opportunities based on your local area."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl border border-slate-100 bg-brand-50/60 shadow-lift">
              <svg
                aria-hidden="true"
                className="absolute inset-0 size-full"
                viewBox="0 0 400 300"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M32 0H0V32" fill="none" stroke="#a7f3d0" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="400" height="300" fill="url(#map-grid)" />
                <path
                  d="M-10 240 C 80 190, 120 250, 200 210 S 340 160, 420 190 M-10 120 C 100 100, 160 160, 260 130 S 360 80, 420 100 M100 -10 C 120 80, 80 160, 120 310 M300 -10 C 280 90, 330 180, 290 310"
                  stroke="#d1fae5"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="70" cy="70" r="26" fill="#fef3c7" opacity="0.9" />
                <circle cx="330" cy="80" r="20" fill="#fef3c7" opacity="0.9" />
                <circle cx="340" cy="230" r="24" fill="#fef3c7" opacity="0.9" />
                <circle cx="100" cy="230" r="18" fill="#fef3c7" opacity="0.9" />
                <circle cx="215" cy="150" r="30" fill="#059669" opacity="0.95" />
              </svg>

              <div
                className="absolute left-1/2 top-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-600 text-white shadow-lift"
                style={{ animation: "pin-pulse 2.4s ease-in-out infinite" }}
              >
                <MapPinIcon width={26} height={26} />
              </div>

              <div className="absolute right-6 top-8 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-soft">
                <MapPinIcon width={14} height={14} className="text-brand-600" />
                Patna, Bihar
              </div>
              <div
                className="absolute left-8 top-24 grid size-9 place-items-center rounded-full bg-accent-500 text-white shadow-soft"
                style={{ animation: "pin-pulse 2.4s ease-in-out 0.6s infinite" }}
              >
                <MapPinIcon width={18} height={18} />
              </div>
              <div
                className="absolute bottom-16 right-10 grid size-8 place-items-center rounded-full bg-accent-500 text-white shadow-soft"
                style={{ animation: "pin-pulse 2.4s ease-in-out 1.2s infinite" }}
              >
                <MapPinIcon width={16} height={16} />
              </div>

              <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-soft">
                <span className="grid size-7 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <MapPinIcon width={14} height={14} />
                </span>
                <span className="text-xs font-bold text-slate-700">
                  Skilled people nearby
                </span>
              </div>
            </div>
          </Reveal>

          <div className="order-1 flex flex-col gap-5 lg:order-2">
            {workers.map((worker, i) => (
              <Reveal key={worker.name} delay={i * 120}>
                <article className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-5">
                  <div className="relative shrink-0">
                    <div className="grid size-16 place-items-center rounded-2xl bg-brand-100 font-display text-xl font-extrabold text-brand-700">
                      {worker.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </div>
                    <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-brand-600 text-white ring-2 ring-white">
                      <BadgeCheckIcon width={13} height={13} />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {worker.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-2 py-0.5 text-xs font-bold text-accent-700">
                        <StarIcon width={12} height={12} className="text-accent-500" />
                        {worker.rating}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-600">{worker.role}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
                      <span>{worker.experience}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
                        <MapPinIcon width={13} height={13} />
                        {worker.distance}
                      </span>
                    </p>
                  </div>
                  <Button href={`/worker/${worker.name.toLowerCase().replace(/\s+/g, "-")}`} variant="outline" size="sm" className="shrink-0">
                    View Profile
                  </Button>
                </article>
              </Reveal>
            ))}

            <Reveal delay={260}>
              <p className="text-sm leading-relaxed text-slate-500">
                Discover nearby workers based on your area — no more searching
                through long lists of providers from across the city.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}