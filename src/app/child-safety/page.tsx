import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import {
  BadgeCheckIcon,
  EyeIcon,
  FlagIcon,
  MailIcon,
  ShieldIcon,
  UsersIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Child Safety Standards",
  description:
    "LocalBhaiya.in publishes its safety standards against child sexual abuse and exploitation (CSAE), including prohibited conduct, reporting channels, and how reports are handled.",
  robots: { index: true, follow: true },
};

const commitments = [
  {
    title: "Zero tolerance",
    description:
      "Any content or behaviour involving child sexual abuse or exploitation is strictly prohibited on LocalBhaiya and is never tolerated.",
    icon: ShieldIcon,
  },
  {
    title: "Prompt removal",
    description:
      "Content that violates these standards is removed as quickly as possible once identified or reported.",
    icon: EyeIcon,
  },
  {
    title: "Law enforcement cooperation",
    description:
      "We cooperate fully with law enforcement and child protection authorities, including reporting suspected CSAE where required by law.",
    icon: BadgeCheckIcon,
  },
  {
    title: "Community responsibility",
    description:
      "Every customer and worker on LocalBhaiya shares the responsibility of keeping this marketplace safe.",
    icon: UsersIcon,
  },
];

const prohibited = [
  "Content that depicts, describes, or promotes child sexual abuse or exploitation in any form",
  "Sharing, requesting, or directing others to child sexual abuse material (CSAM)",
  "Sexual content or grooming behaviour targeting minors",
  "Soliciting sexual services involving minors",
  "Posts or profiles that seek to facilitate any of the above",
];

const responseSteps = [
  {
    step: "1",
    title: "Report received",
    description:
      "Reports can be submitted through in-app reporting or directly to our safety team. You can report anonymously if you prefer.",
  },
  {
    step: "2",
    title: "Reviewed by our team",
    description:
      "Every report is reviewed promptly by our safety team. Content is assessed against these standards and applicable law.",
  },
  {
    step: "3",
    title: "Action taken",
    description:
      "Confirmed violations lead to removal of content and removal of the responsible account from the platform.",
  },
  {
    step: "4",
    title: "Authorities notified",
    description:
      "Where we suspect child sexual abuse or exploitation, we report it to the relevant authorities, such as the National Center for Missing & Exploited Children (NCMEC) and local law enforcement, in accordance with the law.",
  },
];

export default function ChildSafetyPage() {
  return (
    <>
      <Navbar />
      <main>
      <section className="bg-brand-950 py-16 lg:py-24" aria-labelledby="page-title">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-700 bg-brand-900/60 px-4 py-1.5 text-sm font-semibold text-brand-200">
              <ShieldIcon width={16} height={16} />
              Published safety standards
            </p>
            <h1
              id="page-title"
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Child Safety Standards
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-100 sm:text-lg">
              LocalBhaiya.in is committed to providing a safe platform for
              everyone. These standards set out our position against child
              sexual abuse and exploitation (CSAE), what we prohibit, how to
              report concerns, and how reports are handled.
            </p>
            <p className="mt-6 text-sm text-brand-300">
              Last updated: 19 August 2026
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20" aria-label="Our commitment">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our Commitment
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              LocalBhaiya is a marketplace that connects people who need work
              with independent local workers. As with any platform where people
              communicate, we take the protection of children seriously. We
              have no tolerance for child sexual abuse or exploitation in any
              form on our platform, and we publish these standards so that
              users, parents, and authorities know exactly what we do and how
              to reach us.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {commitments.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 90} className="h-full">
                <article className="flex h-full items-start gap-4 rounded-3xl border border-slate-100 bg-slate-50/60 p-5 transition-all duration-300 hover:border-brand-200 hover:bg-white hover:shadow-soft">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
                    <item.icon width={22} height={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20" aria-label="Prohibited conduct">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Prohibited Conduct
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              The following is strictly prohibited on LocalBhaiya, whether in
              profile information, job postings, messages, or any other
              content:
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-6 space-y-3">
              {prohibited.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-sm leading-relaxed text-slate-700 shadow-soft"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-600">
                    <FlagIcon width={13} height={13} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 rounded-2xl border border-accent-200 bg-accent-50 p-5 text-sm leading-relaxed text-slate-700">
              <strong className="text-slate-900">Not sure?</strong> If you
              encounter anything that makes you uncomfortable or that you
              believe may involve a child, report it. You do not need to be
              certain — our team will review every report carefully.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20" aria-label="How to report">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              How to Report
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              If you see content or behaviour that may involve child sexual
              abuse or exploitation, please report it through any of these
              channels:
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-soft">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <FlagIcon width={22} height={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  Report on the platform
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  Use the in-app reporting feature on profiles, job postings,
                  and messages. Reports can be submitted anonymously.
                </p>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="flex h-full flex-col rounded-3xl border border-brand-200 bg-brand-50 p-6 shadow-soft">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-600 text-white">
                  <MailIcon width={22} height={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  Email our safety team
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  Write to us directly with links, usernames, or screenshots of
                  anything you want us to review:
                </p>
                <a
                  href="mailto:safety@localbhaiya.in"
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                >
                  <MailIcon width={16} height={16} />
                  safety@localbhaiya.in
                </a>
              </article>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50/60 p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                External reporting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                In addition to reporting to LocalBhaiya, you can report
                suspected child sexual abuse material directly to:
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a
                    href="https://report.cybertip.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition-colors hover:text-brand-800"
                  >
                    NCMEC CyberTipline (report.cybertip.org)
                  </a>
                  <span className="ml-2 text-slate-500">— for any country</span>
                </li>
                <li>
                  <span className="font-semibold text-slate-800">
                    Local police / Cyber Crime Cell
                  </span>
                  <span className="ml-2 text-slate-500">
                    — in India, you can also reach the National Cyber Crime
                    Reporting Portal (cybercrime.gov.in)
                  </span>
                </li>
                <li>
                  <span className="font-semibold text-slate-800">Childline India</span>
                  <span className="ml-2 text-slate-500">— 1098 (toll-free)</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20" aria-label="How reports are handled">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              What Happens After a Report
            </h2>
          </Reveal>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {responseSteps.map((item, i) => (
              <Reveal as="li" key={item.step} delay={(i % 2) * 90} className="h-full">
                <article className="flex h-full gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-soft">
                  <span className="font-display text-4xl font-extrabold text-brand-100">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20" aria-label="Contact information">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-8 text-white shadow-lift sm:p-10">
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Contact Information
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-brand-100">
                For questions about these standards or to report a concern,
                contact our safety team. We treat all reports seriously and
                review them promptly.
              </p>
              <ul className="mt-6 space-y-3 text-sm font-medium">
                <li className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-white/15">
                    <MailIcon width={18} height={18} />
                  </span>
                  <a
                    href="mailto:safety@localbhaiya.in"
                    className="underline decoration-brand-300 underline-offset-2 transition-colors hover:text-brand-100"
                  >
                    safety@localbhaiya.in
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-white/15">
                    <UsersIcon width={18} height={18} />
                  </span>
                  LocalBhaiya.in, Patna, Bihar, India
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-white/15">
                    <ShieldIcon width={18} height={18} />
                  </span>
                  Reporting is confidential. Where permitted, you can report
                  anonymously.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      </main>
      <Footer />
    </>
  );
}