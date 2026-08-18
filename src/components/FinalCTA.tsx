import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { MapPinIcon } from "@/components/icons";

export function FinalCTA() {
  return (
    <section aria-label="Get started with LocalBhaiya" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-16 text-center shadow-lift sm:px-12 lg:py-20">
            <div
              aria-hidden="true"
              className="absolute -left-20 -top-20 size-72 rounded-full bg-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-16 size-80 rounded-full bg-accent-400/20"
            />
            <div
              aria-hidden="true"
              className="absolute right-10 top-10 grid size-10 place-items-center rounded-full bg-white/10 text-white"
              style={{ animation: "pin-pulse 2.4s ease-in-out infinite" }}
            >
              <MapPinIcon width={20} height={20} />
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-12 left-8 grid size-8 place-items-center rounded-full bg-white/10 text-white"
              style={{ animation: "pin-pulse 2.4s ease-in-out 0.8s infinite" }}
            >
              <MapPinIcon width={16} height={16} />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your Local Connection Starts Here.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
                Whether you need a skilled worker or you&apos;re looking for your
                next local opportunity, LocalBhaiya helps you connect.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="#find-workers" variant="light" size="lg" withArrow>
                  Find a Worker
                </Button>
                <Button href="#find-work" variant="outlineLight" size="lg">
                  Find Work
                </Button>
              </div>
              <p className="mt-6 text-sm text-brand-100/90">
                Free to join. Free to connect.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}