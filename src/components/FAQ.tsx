"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ChevronDownIcon } from "@/components/icons";

const faqs = [
  {
    question: "Is LocalBhaiya free?",
    answer:
      "Yes. Creating an account and connecting through the marketplace is free. Service pricing is decided directly between the customer and the worker.",
  },
  {
    question: "Does LocalBhaiya provide the service?",
    answer:
      "No. LocalBhaiya is a platform that connects customers with independent local workers. It does not provide the services itself.",
  },
  {
    question: "How do I find a worker?",
    answer:
      "Search by service and location, or post a job requirement and let nearby skilled workers respond to it.",
  },
  {
    question: "Can workers apply for jobs?",
    answer:
      "Yes. Workers can discover suitable opportunities near their area and respond to job requirements posted by customers.",
  },
  {
    question: "How is the price decided?",
    answer:
      "Customers and workers can discuss and agree on the price and service terms directly with each other.",
  },
  {
    question: "Can I rate a worker?",
    answer:
      "Yes, where the rating and review feature is available, you can rate and review a worker after a completed service.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-label="Frequently asked questions" className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Questions"
          title="Frequently Asked Questions"
          description="Everything you need to know about how the marketplace works."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={faq.question} delay={i * 60}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                    open ? "border-brand-200 shadow-soft" : "border-slate-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="font-display text-base font-bold text-slate-900">
                      {faq.question}
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-200 ${
                        open ? "rotate-180 bg-brand-600 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <ChevronDownIcon width={18} height={18} />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className={`grid transition-all duration-200 ease-in-out ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}