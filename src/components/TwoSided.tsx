import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon } from "@/components/icons";

const customerFeatures = [
  "Post your requirement",
  "Find nearby workers",
  "Receive worker responses",
  "Compare options",
  "Communicate directly",
  "Book the worker you choose",
  "Rate your experience",
];

const workerFeatures = [
  "Create your worker profile",
  "Showcase your skills",
  "Discover nearby jobs",
  "Apply for suitable work",
  "Send your offer",
  "Connect with customers",
  "Build your reputation",
];

export function TwoSided() {
  return (
    <section
      aria-label="A marketplace for customers and workers"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-600">
            Two sides, one marketplace
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Built for Customers <span className="text-slate-400">&amp;</span> Workers
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal delay={0}>
            <article
              id="find-workers"
              className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white shadow-lift sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-56 rounded-full bg-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -left-10 size-48 rounded-full bg-white/5"
              />
              <p className="font-display text-sm font-bold uppercase tracking-widest text-brand-200">
                For Customers
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                Need Someone to Get the Job Done?
              </h3>
              <p className="mt-3 max-w-md text-brand-100">
                Describe what you need and let nearby skilled workers respond.
                Compare, discuss, and choose the person who fits best.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {customerFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm font-medium">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/20">
                      <CheckIcon width={12} height={12} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/search" variant="light" size="lg" withArrow>
                  Find a Worker
                </Button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article
              id="find-work"
              className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-accent-200 bg-gradient-to-br from-accent-50 to-amber-50 p-8 shadow-soft sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-56 rounded-full bg-accent-100/60"
              />
              <p className="font-display text-sm font-bold uppercase tracking-widest text-accent-600">
                For Workers
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
                Looking for Local Work?
              </h3>
              <p className="mt-3 max-w-md text-slate-600">
                Create a profile, showcase your skills, and discover nearby
                opportunities from local customers.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {workerFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-500 text-white">
                      <CheckIcon width={12} height={12} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/signup?role=worker" variant="primary" size="lg" withArrow>
                  Find Work
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}