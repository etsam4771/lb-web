import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  BadgeCheckIcon,
  CheckIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
} from "@/components/icons";

const skills = ["Electrical Repair", "Fan Installation", "Wiring", "Switch & Socket Repair"];

export function WorkerProfile() {
  return (
    <section aria-label="Example worker profile" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <Reveal>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-600">
                Example profile
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Meet the People Behind the Work
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Every worker on LocalBhaiya builds a profile with their skills,
                experience, ratings, and location — so you can decide with
                confidence.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Skill-based profiles", "Ratings & reviews", "Location shown nearby", "Direct contact"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                        <CheckIcon width={13} height={13} />
                      </span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={150} className="order-1 lg:order-2">
            <article className="mx-auto max-w-md rounded-3xl border border-slate-100 bg-white p-6 shadow-lift sm:p-8">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="grid size-20 place-items-center rounded-3xl bg-brand-100 font-display text-2xl font-extrabold text-brand-700">
                    RK
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 grid size-7 place-items-center rounded-full bg-brand-600 text-white ring-2 ring-white">
                    <BadgeCheckIcon width={15} height={15} />
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-extrabold text-slate-900">
                    Rahul Kumar
                  </h3>
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                    <BadgeCheckIcon width={13} height={13} />
                    Verified Worker
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600">Electrician</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 text-center">
                <div>
                  <p className="flex items-center justify-center gap-1 font-display text-lg font-extrabold text-slate-900">
                    <StarIcon width={16} height={16} className="text-accent-500" />
                    4.9
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">Rating</p>
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-slate-900">127</p>
                  <p className="text-[11px] font-medium text-slate-500">Jobs done</p>
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-slate-900">6 yrs</p>
                  <p className="text-[11px] font-medium text-slate-500">Experience</p>
                </div>
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-600">
                <MapPinIcon width={17} height={17} className="text-brand-600" />
                Patna, Bihar
              </p>

              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                Skills
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href={`/worker/rahul-kumar`} variant="outline" className="flex-1">
                  View Profile
                </Button>
                <Button href={`/worker/rahul-kumar?contact=1`} className="flex-1">
                  <PhoneIcon width={17} height={17} />
                  Contact
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}