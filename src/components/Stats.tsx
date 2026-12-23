"use client";
import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const CountUp = ({ end, duration = 2, suffix = "", decimals = 0 }: { end: number, duration?: number, suffix?: string, decimals?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const factor = Math.pow(10, decimals);
      const target = end * factor;
      const increment = target / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.round(start) / factor);
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration, decimals]);

  return <span ref={ref}>{decimals > 0 ? count.toFixed(decimals) : Math.round(count)}{suffix}</span>;
};

const Stats = () => {
  const stats = [
    { value: 99.9, decimals: 1, suffix: "%", label: "System Uptime Engineered" },
    { value: 40, decimals: 0, suffix: "%", label: "Faster MVP Delivery" },
    { value: 150, decimals: 0, suffix: "+", label: "Enterprise Nodes Deployed" },
    { value: 24, decimals: 0, suffix: "/7", label: "Proactive Telemetry & SLA" },
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {stats.map((stat, index) => (
            <div key={index} className="text-center px-4 pt-4 md:pt-0">
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-2 font-mono text-primary-600 tracking-tight">
                <CountUp end={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </div>
              <div className="text-slate-600 font-semibold text-sm md:text-base tracking-tight">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
