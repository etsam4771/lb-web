import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  ChatIcon,
  CheckIcon,
  MapPinIcon,
  SearchIcon,
} from "@/components/icons";

const steps = [
  {
    number: "01",
    title: "Post Your Requirement",
    description: "Tell the community what work you need — the more detail, the better.",
    icon: MapPinIcon,
  },
  {
    number: "02",
    title: "Connect With Workers",
    description: "Nearby skilled workers can discover and respond to your requirement.",
    icon: SearchIcon,
  },
  {
    number: "03",
    title: "Compare & Discuss",
    description: "Review worker profiles, offers, availability, and discuss the job.",
    icon: ChatIcon,
  },
  {
    number: "04",
    title: "Book & Get It Done",
    description: "Choose the worker you prefer and arrange the service.",
    icon: CheckIcon,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-label="How LocalBhaiya works" className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple process"
          title="How LocalBhaiya Works"
          description="A simple, transparent way to get work done or find your next local job."
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 110} className="h-full">
              <article className="relative flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="font-display text-5xl font-extrabold text-brand-100">
                  {step.number}
                </span>
                <span className="mt-2 grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <step.icon width={22} height={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 text-center">
          <Button href="/signup" size="lg" withArrow>
            Get Started Free
          </Button>
        </Reveal>
      </div>
    </section>
  );
}