import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XSocialIcon,
  YoutubeIcon,
} from "@/components/icons";

const footerColumns = [
  {
    title: "Platform",
    links: [
      { label: "Find Workers", href: "#find-workers" },
      { label: "Find Work", href: "#find-work" },
      { label: "Post a Job", href: "/post-job" },
      { label: "Categories", href: "#categories" },
      { label: "How It Works", href: "#how-it-works" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/faq" },
      { label: "Safety", href: "/safety" },
      { label: "Report a Problem", href: "/report" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Community Guidelines", href: "/guidelines" },
      { label: "Child Safety Standards", href: "/child-safety" },
    ],
  },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "X (Twitter)", href: "https://x.com", icon: XSocialIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedInIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A free local marketplace connecting people with skilled workers
              and local work opportunities.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LocalBhaiya on ${social.label}`}
                  className="grid size-10 place-items-center rounded-xl bg-white/5 text-slate-300 transition-colors hover:bg-brand-600 hover:text-white"
                >
                  <social.icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 transition-colors hover:text-brand-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 LocalBhaiya.in. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            LocalBhaiya.in — Connecting People with Local Skills.
          </p>
        </div>
      </div>
    </footer>
  );
}