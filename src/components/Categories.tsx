import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  ApplianceIcon,
  ArrowRightIcon,
  BoltIcon,
  CameraIcon,
  CarIcon,
  DropletsIcon,
  GraduationCapIcon,
  GridIcon,
  HammerIcon,
  HardHatIcon,
  MonitorIcon,
  PaintbrushIcon,
  PenToolIcon,
  ScissorsIcon,
  SmartphoneIcon,
  SnowflakeIcon,
  SparklesIcon,
  WrenchIcon,
} from "@/components/icons";
import type { ComponentType, SVGProps } from "react";

type Category = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};

const categories: Category[] = [
  { label: "Electrician", icon: BoltIcon, href: "/search?service=electrician" },
  { label: "Plumber", icon: DropletsIcon, href: "/search?service=plumber" },
  { label: "Carpenter", icon: HammerIcon, href: "/search?service=carpenter" },
  { label: "Painter", icon: PaintbrushIcon, href: "/search?service=painter" },
  { label: "Mechanic", icon: WrenchIcon, href: "/search?service=mechanic" },
  { label: "AC Repair", icon: SnowflakeIcon, href: "/search?service=ac-repair" },
  { label: "Appliance Repair", icon: ApplianceIcon, href: "/search?service=appliance-repair" },
  { label: "Cleaning", icon: SparklesIcon, href: "/search?service=cleaning" },
  { label: "Home Tutor", icon: GraduationCapIcon, href: "/search?service=home-tutor" },
  { label: "Computer Technician", icon: MonitorIcon, href: "/search?service=computer-technician" },
  { label: "Mobile Repair", icon: SmartphoneIcon, href: "/search?service=mobile-repair" },
  { label: "Construction Worker", icon: HardHatIcon, href: "/search?service=construction-worker" },
  { label: "Driver", icon: CarIcon, href: "/search?service=driver" },
  { label: "Beautician", icon: ScissorsIcon, href: "/search?service=beautician" },
  { label: "Photographer", icon: CameraIcon, href: "/search?service=photographer" },
  { label: "Designer", icon: PenToolIcon, href: "/search?service=designer" },
  { label: "Other Services", icon: GridIcon, href: "/categories" },
];

export function Categories() {
  return (
    <section id="categories" aria-label="Service categories" className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse by service"
          title="Find Help for Almost Any Job"
          description="From home repairs to professional services — explore the categories available in your area."
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((category, i) => (
            <Reveal as="li" key={category.label} delay={(i % 6) * 60}>
              <Link
                href={category.href}
                className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <category.icon width={24} height={24} />
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {category.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 text-center">
          <Link
            href="/categories"
            className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50"
          >
            View All Categories
            <ArrowRightIcon
              width={18}
              height={18}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}