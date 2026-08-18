import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://localbhaiya.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LocalBhaiya.in — Find Skilled Local Workers & Local Work",
    template: "%s | LocalBhaiya.in",
  },
  description:
    "LocalBhaiya.in connects people with skilled local workers and helps workers discover nearby job opportunities. Post a job, find workers, compare offers, and connect locally.",
  keywords: [
    "local workers",
    "skilled workers near me",
    "local service providers",
    "find workers near me",
    "local jobs",
    "local service marketplace",
    "hire local workers",
    "skilled workers in India",
    "local service providers in Bihar",
    "electrician near me",
    "plumber near me",
  ],
  authors: [{ name: "LocalBhaiya.in" }],
  creator: "LocalBhaiya.in",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "LocalBhaiya.in",
    title: "LocalBhaiya.in — Find Skilled Local Workers & Local Work",
    description:
      "Find local. Hire skilled. Get work done. LocalBhaiya.in connects people with skilled local workers and helps workers discover nearby opportunities.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "LocalBhaiya.in — Find Skilled Local Workers & Local Work",
    description:
      "Find local. Hire skilled. Get work done. A free local service marketplace connecting customers and workers near you.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "LocalBhaiya.in",
      url: siteUrl,
      description:
        "A free local marketplace connecting people with skilled workers and local work opportunities.",
    },
    {
      "@type": "WebSite",
      name: "LocalBhaiya.in",
      url: siteUrl,
      description:
        "Find skilled local workers and local work. Post a job, compare offers, and connect directly.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/search?service={search_term_string}&location=`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is LocalBhaiya free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Creating an account and connecting through the marketplace is free. Service pricing is decided directly between the customer and the worker.",
          },
        },
        {
          "@type": "Question",
          name: "Does LocalBhaiya provide the service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. LocalBhaiya is a platform that connects customers with independent local workers. It does not provide the services itself.",
          },
        },
        {
          "@type": "Question",
          name: "How do I find a worker?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Search by service and location, or post a job requirement and let nearby skilled workers respond.",
          },
        },
        {
          "@type": "Question",
          name: "Can workers apply for jobs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Workers can discover suitable opportunities and respond to job requirements posted by customers.",
          },
        },
        {
          "@type": "Question",
          name: "How is the price decided?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Customers and workers can discuss and agree on the price and service terms directly with each other.",
          },
        },
        {
          "@type": "Question",
          name: "Can I rate a worker?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, where the rating and review feature is available, you can rate and review a worker after a completed service.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}