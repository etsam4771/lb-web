import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AppStoreIcon, BoltIcon, MapPinIcon, PlayStoreIcon, StarIcon } from "@/components/icons";

export function AppPromo() {
  return (
    <section aria-label="LocalBhaiya mobile app" className="overflow-hidden bg-brand-950 py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="max-w-xl">
          <SectionHeading
            align="left"
            eyebrow="Mobile app"
            title={
              <span className="text-white">LocalBhaiya in Your Pocket</span>
            }
            description={
              <span className="text-brand-100">
                Discover local workers, find nearby opportunities, manage jobs,
                and stay connected wherever you go.
              </span>
            }
          />

          <Reveal delay={120}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on Google Play"
                className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 font-semibold text-slate-900 shadow-lift transition-transform duration-200 hover:-translate-y-0.5"
              >
                <PlayStoreIcon width={26} height={26} />
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-medium text-slate-500">Download on</span>
                  <span className="font-display text-base font-bold">Google Play</span>
                </span>
              </a>
              <a
                href="#"
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-3 rounded-2xl border border-white/25 bg-white/5 px-6 py-3.5 font-semibold text-white/60"
              >
                <AppStoreIcon width={26} height={26} />
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-medium text-white/50">Coming soon on</span>
                  <span className="font-display text-base font-bold">App Store</span>
                </span>
              </a>
            </div>
            <p className="mt-4 text-xs text-brand-200/80">
              iOS version is planned — stay tuned.
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="flex justify-center lg:justify-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-full bg-brand-600/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="relative w-[250px] rounded-[2.6rem] border-[10px] border-slate-800 bg-slate-900 p-2 shadow-lift sm:w-[280px]"
            >
              <div className="relative overflow-hidden rounded-[2rem] bg-white">
                <div className="flex items-center justify-between bg-brand-600 px-5 py-4 text-white">
                  <div>
                    <p className="font-display text-sm font-extrabold">LocalBhaiya</p>
                    <p className="text-[10px] text-brand-100">Patna, Bihar</p>
                  </div>
                  <span className="grid size-8 place-items-center rounded-xl bg-white/15">
                    <MapPinIcon width={16} height={16} />
                  </span>
                </div>
                <div className="space-y-2.5 p-4">
                  <div className="rounded-xl border border-brand-100 bg-brand-50 p-3">
                    <div className="flex items-center justify-between">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <BoltIcon width={13} height={13} className="text-brand-600" />
                        Electrician
                      </p>
                      <span className="flex items-center gap-0.5 text-[10px] font-bold text-accent-600">
                        <StarIcon width={11} height={11} className="text-accent-500" />
                        4.8
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] text-slate-500">2.4 km away · Fan installation</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[9px] font-bold text-white">
                        View profile
                      </span>
                      <span className="rounded-full border border-brand-200 px-2.5 py-1 text-[9px] font-bold text-brand-700">
                        Contact
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-accent-200 bg-accent-50 p-3">
                    <p className="text-xs font-bold text-slate-800">Nearby jobs for you</p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Wiring check · Patna, Bihar · ₹500–₹900
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-accent-500 px-2.5 py-1 text-[9px] font-bold text-white">
                      Apply now
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-100 p-3">
                    <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                      <MapPinIcon width={14} height={14} />
                    </span>
                    <p className="text-[10px] font-medium text-slate-600">
                      Skilled workers near you
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-around border-t border-slate-100 bg-white px-4 py-2.5">
                  <span className="text-[9px] font-bold text-brand-600">Home</span>
                  <span className="text-[9px] font-semibold text-slate-400">Jobs</span>
                  <span className="text-[9px] font-semibold text-slate-400">Messages</span>
                  <span className="text-[9px] font-semibold text-slate-400">Profile</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}