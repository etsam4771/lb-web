"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  { value: 10000, suffix: "+", label: "Local Workers" },
  { value: 25000, suffix: "+", label: "Jobs Posted" },
  { value: 100, suffix: "+", label: "Service Categories" },
  { value: 50, suffix: "+", label: "Cities" },
];

function formatNumber(n: number): string {
  return n.toLocaleString("en-IN");
}

function useCountUp(target: number, start: boolean, duration = 1600): string {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);

  return formatNumber(value);
}

function StatItem({ stat, start, delay }: { stat: Stat; start: boolean; delay: number }) {
  const value = useCountUp(stat.value, start);
  return (
    <Reveal delay={delay} className="text-center">
      <p className="font-display text-3xl font-extrabold tracking-tight text-brand-700 sm:text-4xl">
        {value}
        {stat.suffix}
      </p>
      <p className="mt-1.5 text-sm font-semibold text-slate-600">{stat.label}</p>
    </Reveal>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStart(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="LocalBhaiya in numbers" className="bg-white py-16 lg:py-20">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-10 sm:grid-cols-2 sm:p-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} start={start} delay={i * 100} />
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Placeholder figures — will be updated with real platform data.
        </p>
      </div>
    </section>
  );
}