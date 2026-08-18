"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  BadgeCheckIcon,
  BoltIcon,
  DropletsIcon,
  HammerIcon,
  MapPinIcon,
  MonitorIcon,
  PaintbrushIcon,
  SearchIcon,
  SparklesIcon,
  WrenchIcon,
} from "@/components/icons";

const heroWorkers = [
  { label: "Electrician", icon: BoltIcon, pos: "top-2 left-2", delay: "0s" },
  { label: "Plumber", icon: DropletsIcon, pos: "top-24 left-0 sm:left-4", delay: "0.8s" },
  { label: "Carpenter", icon: HammerIcon, pos: "top-2 right-2", delay: "1.2s" },
  { label: "Painter", icon: PaintbrushIcon, pos: "top-24 right-0 sm:right-4", delay: "1.6s" },
  { label: "Mechanic", icon: WrenchIcon, pos: "bottom-24 left-0 sm:left-6", delay: "0.4s" },
  { label: "Technician", icon: MonitorIcon, pos: "bottom-24 right-0 sm:right-6", delay: "2s" },
  { label: "Cleaner", icon: SparklesIcon, pos: "bottom-2 left-10", delay: "2.4s" },
];

export function Hero() {
  return (
    <section id="home" aria-label="Find skilled workers near you" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-10%] -z-10 size-[420px] rounded-full bg-brand-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-20%] left-[-10%] -z-10 size-[360px] rounded-full bg-accent-100/50 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="max-w-xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
              <MapPinIcon width={16} height={16} className="shrink-0" />
              A free local service marketplace
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
              Find Skilled Workers{" "}
              <span className="text-brand-600">Near You</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Connect with local workers and people looking for work in your
              area. Post a requirement, discover workers, compare offers, and
              connect directly.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <form
              className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-lift sm:grid-cols-[1fr_1fr_auto] sm:items-center"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Search for workers"
            >
              <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors focus-within:border-brand-500">
                <SearchIcon width={20} height={20} className="shrink-0 text-brand-600" />
                <span className="sr-only">What service do you need?</span>
                <input
                  type="text"
                  placeholder="Electrician, Plumber, Carpenter..."
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </label>
              <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors focus-within:border-brand-500">
                <MapPinIcon width={20} height={20} className="shrink-0 text-brand-600" />
                <span className="sr-only">Your location</span>
                <input
                  type="text"
                  placeholder="Patna, Bihar"
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </label>
              <Button size="lg" className="w-full sm:w-auto" type="submit">
                Search
              </Button>
            </form>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Button href="#find-workers" variant="primary" size="lg" withArrow>
                Find a Worker
              </Button>
              <Button href="#find-work" variant="outline" size="lg">
                Find Work
              </Button>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-slate-500">
              <BadgeCheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-brand-600" />
              <span>
                Connecting through the platform is <strong className="text-slate-700">free</strong>.
                Service charges are decided directly between customers and workers.
              </span>
            </p>
          </Reveal>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <Reveal delay={200} className="relative mx-auto hidden w-full max-w-lg sm:block">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-3xl border-2 border-dashed border-brand-200"
      />
      <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-lift sm:p-8">
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full opacity-[0.35]"
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="grid-dots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#a7f3d0" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#grid-dots)" />
          <path
            d="M200 120 C 120 150, 90 190, 120 260 M200 120 C 260 90, 310 110, 330 180 M200 120 C 190 190, 280 230, 300 300 M200 120 C 150 210, 90 250, 130 320 M200 120 C 250 210, 300 250, 270 330"
            stroke="#6ee7b7"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            fill="none"
          />
        </svg>

        <div className="relative">
          <div className="flex justify-center">
            <div className="flex items-center gap-3 rounded-2xl bg-brand-600 px-5 py-3 text-white shadow-lift">
              <span className="grid size-9 place-items-center rounded-xl bg-white/15">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="10" cy="8" r="4.5" />
                  <path d="M4.5 20a5.5 5.5 0 0 1 11 0" />
                  <path d="M19 7v6" />
                  <path d="M16 10h6" />
                </svg>
              </span>
              <span className="font-display text-sm font-bold">LocalBhaiya</span>
              <span className="hidden text-[11px] font-medium text-brand-100 sm:block">
                Connecting people with local skills
              </span>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="relative flex w-56 flex-col items-center gap-3 rounded-2xl border-2 border-brand-200 bg-white p-4 shadow-soft">
              <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-[11px] font-bold text-brand-800">
                <MapPinIcon width={13} height={13} />
                Patna, Bihar
              </div>
              <div className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-600">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.5" />
                  <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
                </svg>
              </div>
              <div className="text-center">
                <p className="font-display text-sm font-bold text-slate-900">Customer</p>
                <p className="text-xs text-slate-500">“I need a worker nearby”</p>
              </div>
              <div className="flex gap-1 text-accent-500">
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
              </div>
            </div>
          </div>

          {heroWorkers.map(({ label, icon: Icon, pos, delay }) => (
            <div
              key={label}
              className={`absolute flex items-center gap-2 rounded-full border border-slate-100 bg-white py-1.5 pl-2 pr-4 shadow-soft ${pos}`}
              style={{ animation: `float ${Number(delay.replace("s", "")) + 5}s ease-in-out ${delay} infinite` }}
            >
              <span className="grid size-8 place-items-center rounded-full bg-brand-50 text-brand-600">
                <Icon width={16} height={16} />
              </span>
              <span className="whitespace-nowrap text-xs font-semibold text-slate-700">
                {label}
              </span>
            </div>
          ))}

          <div
            className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-accent-500 text-white shadow-lift"
            style={{ animation: "pin-pulse 2.4s ease-in-out infinite" }}
          >
            <MapPinIcon width={18} height={18} />
          </div>

          <p className="mt-8 text-center text-xs font-medium text-slate-500">
            Customer ↔ LocalBhaiya ↔ Skilled Worker
          </p>
        </div>
      </div>
    </Reveal>
  );
}